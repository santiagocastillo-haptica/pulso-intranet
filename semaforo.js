/* ═══════════════════════════════════════════════════════════
   PULSO · Semáforo de aprobaciones
   Centro de aprobaciones con prioridad ROJA / AMARILLA / VERDE.
   - Fuente: las mismas solicitudes pendientes que ya usa PULSO
     (getPendingForApproval / getPendingForInfo). No crea datos.
   - Prioridad ≠ estado: una solicitud pendiente puede ser roja,
     amarilla o verde.
   - Prioridad automática por días que faltan para la fecha límite:
       · Fecha límite = fecha requerida de la solicitud si existe
         (recogida de materiales, salida del viaje, inicio de la ausencia);
         si no existe, plazo de respuesta de 3 días hábiles desde la
         recepción (el que PULSO comunica a los colaboradores).
       · ≤ 1 día o vencida → Rojo · 2 a 4 días → Amarillo · ≥ 5 días → Verde.
   - Asignación manual: el administrador puede fijar la prioridad;
     se guarda en el mismo almacenamiento de PULSO ('prioridades').
     Si no hay datos para calcularla, la solicitud queda «Sin
     clasificar» hasta que se le asigne una.
   - Aprobar y rechazar usan las acciones existentes (aprovAction).
   Se carga después de app.js y talento.js, antes de rediseno.js.
   ═══════════════════════════════════════════════════════════ */

const SEM_NIVELES = {
  rojo:     { nombre: 'Rojo',     titulo: 'Atención inmediata',   regla: 'Vence hoy, mañana o ya venció' },
  amarillo: { nombre: 'Amarillo', titulo: 'Próximas por atender', regla: 'Vence en 2 a 4 días' },
  verde:    { nombre: 'Verde',    titulo: 'Programables',         regla: 'Vence en 5 días o más' }
};
const SEM_ORDEN = { rojo: 0, sin: 1, amarillo: 2, verde: 3 };
let _semFiltro = 'todas';
let _semAbierta = null;

const Semaforo = {
  clave: i => `${i.category}:${i.id}`,
  manuales() { return DB.get('prioridades') || {}; },
  fijar(clave, nivel, quien) {
    const m = Semaforo.manuales();
    if (nivel === 'auto') delete m[clave];
    else m[clave] = { nivel, por: quien, fecha: today() };
    DB.set('prioridades', m);
  },
  fechaRequerida(i) {
    if (i.category === 'solicitud') return i.type === 'materiales' ? (i.pickupDate || null) : (i.startDate || null);
    if (i.category === 'ausencia') return i.startDate || null;
    return null;
  },
  sumarHabiles(fecha, n) {
    const d = new Date(fecha + 'T12:00:00');
    let k = 0;
    while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) k++; }
    return d.toISOString().slice(0, 10);
  },
  limite(i) {
    const req = Semaforo.fechaRequerida(i);
    if (req) return { fecha: req, fuente: 'Fecha requerida' };
    if (i.date) return { fecha: Semaforo.sumarHabiles(i.date, 3), fuente: 'Plazo de respuesta (3 días hábiles)' };
    return null;
  },
  dias(desde, hasta) {
    return Math.round((new Date(hasta + 'T12:00:00') - new Date(desde + 'T12:00:00')) / 86400000);
  },
  auto(i) {
    const lim = Semaforo.limite(i);
    if (!lim) return null;
    const d = Semaforo.dias(today(), lim.fecha);
    return d <= 1 ? 'rojo' : d <= 4 ? 'amarillo' : 'verde';
  },
  evaluar(i) {
    const man = Semaforo.manuales()[Semaforo.clave(i)];
    const auto = Semaforo.auto(i);
    const lim = Semaforo.limite(i);
    return {
      nivel: man ? man.nivel : (auto || 'sin'),
      manual: man || null,
      auto,
      limite: lim,
      faltan: lim ? Semaforo.dias(today(), lim.fecha) : null,
      transcurrido: i.date ? Semaforo.dias(i.date, today()) : null
    };
  }
};

function semTipo(i) {
  if (i.category === 'certificado') return 'Certificado';
  if (i.category === 'ausencia') return 'Ausencia';
  return i.type === 'materiales' ? 'Materiales' : 'Viaje';
}
function semDetalle(i) {
  if (i.category === 'certificado') return certTypeName(i.type)
    + (i.cesantiasMotivo ? ` · ${cesantiasMotivoName(i.cesantiasMotivo)}` : '')
    + (i.dirigida ? ` · ${certDirigidaLabel(i.dirigida, i.dirigidaNombre)}` : '');
  if (i.category === 'ausencia') return `${absTypeName(i.type)} · ${fmtDateShort(i.startDate)} → ${fmtDateShort(i.endDate)} · ${i.days} día(s)`;
  if (i.type === 'materiales') return i.lista && i.lista.length ? i.lista.map(m => `${esc(m.material)} ×${m.cantidad}`).join(', ') : esc(i.items || i.description || '');
  return `${esc(i.codigoProyecto || '')} · ${esc(i.destination || '')} · ${fmtDate(i.startDate)} → ${fmtDate(i.endDate)}`;
}
function semCampos(i, ev) {
  const f = [];
  const add = (k, v) => { if (v) f.push([k, v]); };
  if (i.category === 'certificado') {
    add('Tipo', certTypeName(i.type));
    add('Dirigido a', i.dirigida ? certDirigidaLabel(i.dirigida, i.dirigidaNombre) : '');
    add('Motivo de retiro', i.cesantiasMotivo ? cesantiasMotivoName(i.cesantiasMotivo) : '');
    add('Observaciones', esc(i.obs || ''));
  } else if (i.category === 'ausencia') {
    add('Tipo', absTypeName(i.type));
    add('Desde', fmtDate(i.startDate)); add('Hasta', fmtDate(i.endDate)); add('Días', i.days);
    add('Observaciones', esc(i.obs || ''));
  } else if (i.type === 'materiales') {
    add('Materiales', semDetalle(i)); add('Cantidad total', i.qty);
    add('Entrega en oficina', i.pickupDate ? fmtDate(i.pickupDate) : '');
    add('Regreso a la oficina', i.returnDate ? fmtDate(i.returnDate) : '');
  } else {
    add('Código de proyecto', esc(i.codigoProyecto || '')); add('Destino', esc(i.destination || ''));
    add('Salida', i.startDate ? fmtDate(i.startDate) + (i.horarioSalida ? ' · ' + i.horarioSalida : '') : '');
    add('Regreso', i.endDate ? fmtDate(i.endDate) + (i.horarioRegreso ? ' · ' + i.horarioRegreso : '') : '');
    add('N.º de viajeros', i.travelers || '');
    add('Hotel', esc([i.hotel, i.zonaHotel].filter(Boolean).join(' · ')));
    add('Asume el costo', esc(i.costOwner || ''));
    add('Observaciones', esc(i.obs || ''));
  }
  add('Documento de respaldo', i.docRespaldo ? esc(i.docRespaldo) : '');
  add('Fecha límite', ev.limite ? `${fmtDate(ev.limite.fecha)} · ${ev.limite.fuente}` : 'Sin datos para calcularla');
  return f;
}
function semFaltan(ev) {
  if (ev.faltan === null) return 'Sin fecha límite';
  if (ev.faltan < 0) return `Vencida hace ${-ev.faltan} d`;
  if (ev.faltan === 0) return 'Vence hoy';
  if (ev.faltan === 1) return 'Vence mañana';
  return `Faltan ${ev.faltan} d`;
}
function semHace(n) {
  if (n === null) return '—';
  if (n <= 0) return 'hoy';
  if (n === 1) return 'hace 1 día';
  return `hace ${n} días`;
}

// Porcentaje del plazo consumido, de la recepción a la fecha límite (100 % si ya venció)
function semConsumo(ev) {
  if (ev.transcurrido === null || ev.faltan === null) return 0;
  const total = ev.transcurrido + Math.max(ev.faltan, 0);
  if (ev.faltan < 0 || total <= 0) return 100;
  return Math.max(4, Math.min(100, Math.round(ev.transcurrido / total * 100)));
}
function semFila(i, puedeAprobar) {
  const ev = i._ev;
  const u = Users.find(i.userId);
  const clave = Semaforo.clave(i);
  const abierta = _semAbierta === clave;
  const nivelTxt = ev.nivel === 'sin' ? 'Sin clasificar' : SEM_NIVELES[ev.nivel].nombre;
  return `
    <article class="sem-row nivel-${ev.nivel}${abierta ? ' open' : ''}" data-clave="${clave}">
      <button type="button" class="sem-row-main" aria-expanded="${abierta}" onclick="semAbrir('${clave}')">
        <span class="sem-dot" aria-hidden="true"></span>
        <span class="sem-who"><b>${u ? esc(u.name) : '—'}</b><small>${semTipo(i)} · ${semDetalle(i)}</small></span>
        <span class="sem-when"><small>Recibida</small>${fmtDateShort(i.date)}<em>${semHace(ev.transcurrido)}</em></span>
        <span class="sem-when"><small>Requerida</small>${Semaforo.fechaRequerida(i) ? fmtDateShort(Semaforo.fechaRequerida(i)) : '—'}<em>${semFaltan(ev)}</em></span>
        <span class="sem-state">${statusBadge(i.status)}</span>
        <span class="sem-tiempo" aria-hidden="true"><i style="--t:${semConsumo(ev)}%"></i></span>
        <span class="sem-prio"><i>${nivelTxt}</i>${ev.manual ? '<small>Manual</small>' : '<small>Automática</small>'}</span>
        <span class="sem-open" aria-hidden="true"></span>
      </button>
      <div class="sem-detail"${abierta ? '' : ' hidden'}>
        <dl>${semCampos(i, ev).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="sem-tools">
          <div class="sem-assign" role="group" aria-label="Prioridad de esta solicitud">
            <span>Prioridad</span>
            ${['rojo', 'amarillo', 'verde'].map(n => `<button type="button" class="sem-pick p-${n}${ev.nivel === n ? ' on' : ''}" aria-pressed="${ev.nivel === n}" onclick="semPrioridad('${clave}','${n}')">${SEM_NIVELES[n].nombre}</button>`).join('')}
            ${ev.manual && ev.auto ? `<button type="button" class="sem-pick p-auto" onclick="semPrioridad('${clave}','auto')">Volver a automática (${SEM_NIVELES[ev.auto].nombre})</button>` : ''}
          </div>
          ${puedeAprobar ? `<div class="sem-actions">
              <button class="btn btn-primary btn-sm" onclick="aprovAction('${i.category}',${i.id},'approved')">Aprobar</button>
              <button class="btn btn-outline btn-sm" onclick="aprovAction('${i.category}',${i.id},'rejected')">Rechazar</button>
            </div>` : '<span class="badge badge-gray">Solo informativo</span>'}
        </div>
      </div>
    </article>`;
}

function semLuz(nivel, n, total) {
  const N = SEM_NIVELES[nivel];
  const on = _semFiltro === nivel;
  return `
    <button type="button" role="tab" aria-selected="${on}" class="sem-zone z-${nivel}${on ? ' on' : ''}${n ? '' : ' empty'}" onclick="semFiltrar('${nivel}')">
      <svg class="sem-light" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" class="halo"/>
        <circle cx="32" cy="32" r="18" class="core"/>
        <circle cx="32" cy="32" r="18" class="ring" style="--p:${total ? n / total : 0}"/>
      </svg>
      <span class="sem-zone-txt">
        <span class="sem-zone-name">${N.nombre}</span>
        <span class="sem-zone-title">${N.titulo}</span>
        <span class="sem-zone-rule">${N.regla}</span>
      </span>
      <span class="sem-zone-count"><b>${String(n).padStart(2, '0')}</b>${n === 1 ? 'solicitud' : 'solicitudes'}</span>
    </button>`;
}

renderAprobaciones = function () {
  if (!isAdmin(currentUser.role)) return '<div class="empty-state"><p>Sin acceso.</p></div>';
  const evaluar = l => l.map(i => ({ ...i, _ev: Semaforo.evaluar(i) }))
    .sort((a, b) => (SEM_ORDEN[a._ev.nivel] - SEM_ORDEN[b._ev.nivel]) || ((a._ev.faltan ?? 999) - (b._ev.faltan ?? 999)));
  const aprobar = evaluar(getPendingForApproval());
  const info = evaluar(getPendingForInfo());
  const cuenta = n => aprobar.filter(i => i._ev.nivel === n).length;
  const sin = cuenta('sin');
  if (_semFiltro === 'sin' && !sin) _semFiltro = 'todas';
  const lista = _semFiltro === 'todas' ? aprobar : aprobar.filter(i => i._ev.nivel === _semFiltro);
  const etiqueta = _semFiltro === 'todas' ? 'Todas las solicitudes' : _semFiltro === 'sin' ? 'Sin clasificar' : `Prioridad ${SEM_NIVELES[_semFiltro].nombre.toLowerCase()} · ${SEM_NIVELES[_semFiltro].titulo.toLowerCase()}`;

  return `
    <div class="page-title">Aprobaciones</div>
    <div class="page-subtitle">Centro de aprobaciones: prioriza lo que vence primero y decide desde aquí.</div>

    <section class="sem" aria-label="Semáforo de prioridad">
      <div class="sem-zones" role="tablist">
        ${semLuz('rojo', cuenta('rojo'), aprobar.length)}
        ${semLuz('amarillo', cuenta('amarillo'), aprobar.length)}
        ${semLuz('verde', cuenta('verde'), aprobar.length)}
      </div>
      ${aprobar.length ? `<div class="sem-dist" role="group" aria-label="Distribución por prioridad">
        ${['rojo', 'amarillo', 'verde', 'sin'].map(n => { const c = n === 'sin' ? sin : cuenta(n); return c ? `<button type="button" class="d-${n}${_semFiltro === n ? ' on' : ''}" style="flex:${c}" onclick="semFiltrar('${n}')" title="${n === 'sin' ? 'Sin clasificar' : SEM_NIVELES[n].nombre}: ${c}"><span>${Math.round(c / aprobar.length * 100)}%</span></button>` : ''; }).join('')}
      </div>` : ''}
      <div class="sem-bar">
        <button type="button" class="sem-all${_semFiltro === 'todas' ? ' on' : ''}" onclick="semFiltrar('todas')">Ver todas <b>${aprobar.length}</b></button>
        ${sin ? `<button type="button" class="sem-all sin${_semFiltro === 'sin' ? ' on' : ''}" onclick="semFiltrar('sin')">Sin clasificar <b>${sin}</b></button>` : ''}
        <span class="sem-note">La prioridad no es el estado: todas estas solicitudes siguen pendientes de decisión.</span>
      </div>
    </section>

    <section class="sem-list" aria-live="polite">
      <header class="sem-list-head"><h2>${etiqueta}</h2><span>${lista.length} ${lista.length === 1 ? 'solicitud' : 'solicitudes'}</span></header>
      ${lista.length ? lista.map(i => semFila(i, true)).join('') : `
        <div class="sem-empty">
          <svg viewBox="0 0 120 60" aria-hidden="true"><circle cx="24" cy="30" r="12"/><circle cx="60" cy="30" r="12"/><circle cx="96" cy="30" r="12"/></svg>
          <b>${aprobar.length ? 'Nada en este grupo.' : 'Todo al día.'}</b>
          <span>${aprobar.length ? 'Elige otro color del semáforo o ver todas.' : 'No hay solicitudes pendientes de tu aprobación. Cuando llegue una, aparecerá aquí con su prioridad.'}</span>
        </div>`}
    </section>

    <details class="sem-info"${info.length ? '' : ' disabled'}>
      <summary><span>Para tu información</span><b>${info.length}</b><small>Solicitudes que otro rol aprueba y que debes conocer.</small></summary>
      <div>${info.length ? info.map(i => semFila(i, false)).join('') : '<div class="sem-empty small"><span>Sin solicitudes informativas pendientes.</span></div>'}</div>
    </details>`;
};

function semFiltrar(nivel) {
  _semFiltro = _semFiltro === nivel && nivel !== 'todas' ? 'todas' : nivel;
  _semAbierta = null;
  semRepintar();
}
function semAbrir(clave) {
  _semAbierta = _semAbierta === clave ? null : clave;
  const fila = document.querySelector(`.sem-row[data-clave="${clave}"]`);
  document.querySelectorAll('.sem-row.open').forEach(r => {
    if (r !== fila) { r.classList.remove('open'); r.querySelector('.sem-detail').hidden = true; r.querySelector('.sem-row-main').setAttribute('aria-expanded', 'false'); }
  });
  if (!fila) return;
  const abre = _semAbierta === clave;
  fila.classList.toggle('open', abre);
  fila.querySelector('.sem-detail').hidden = !abre;
  fila.querySelector('.sem-row-main').setAttribute('aria-expanded', String(abre));
}
function semPrioridad(clave, nivel) {
  Semaforo.fijar(clave, nivel, currentUser.name);
  _semAbierta = clave;
  showToast(nivel === 'auto' ? 'Prioridad automática restablecida' : `Prioridad cambiada a ${SEM_NIVELES[nivel].nombre.toLowerCase()}`, 'success');
  semRepintar();
}
function semRepintar() {
  const y = window.scrollY;
  navigate('aprobaciones');
  window.scrollTo(0, y);
}
