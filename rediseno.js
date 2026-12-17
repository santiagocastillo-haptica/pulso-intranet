/* ═══════════════════════════════════════════════════════════
   PULSO · Dirección de arte (Design System Háptica)
   Compone la portada, la cabecera de cada momento con su propio
   arte de contacto, la trayectoria de los trámites, el progreso
   real de los formularios y la experiencia de Mi voz.
   Lee los mismos datos y flujos; no cambia reglas de negocio.
   Se carga al final (después de talento.js).
   ═══════════════════════════════════════════════════════════ */

const PX = { n: '#FA4616', n1: '#FFE4D9', v: '#003237', p: '#006663', m: '#00BCA0', w: '#FFFFFF' };
const PX_ROL = { admin_adm: 'Coordinación Administrativa', admin_gerente: 'Dirección Ejecutiva', admin_ops: 'Dirección de Operaciones' };

/* ── Vocabulario gráfico: vectores de contacto ─────────────── */
// Puntos a lo largo de una curva cuadrática, que aparecen en secuencia
function pxArco(x0, y0, cx, cy, x1, y1, n, r, color, delay0 = 0, paso = 45) {
  let s = '';
  for (let i = 1; i < n; i++) {
    const t = i / n, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
    const x = a * x0 + b * cx + c * x1, y = a * y0 + b * cy + c * y1;
    s += `<circle class="px-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" style="animation-delay:${delay0 + i * paso}ms"/>`;
  }
  return s;
}
function pxPad(cx, cy, rx, ry, color, delay) {
  return `<ellipse class="px-landing" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" style="animation-delay:${delay}ms"/>`;
}
// Bandas en proporción 70/15/15 (portada del manual)
function pxBandas(x, w, h, cols) {
  let acc = x;
  return cols.map(([f, c]) => { const r = `<rect x="${acc}" y="0" width="${w * f}" height="${h}" fill="${c}"/>`; acc += w * f; return r; }).join('');
}

const PX_ARTE = {
  // Certificados: se conserva la composición (bloques, disco y superficie de aterrizaje), sin puntos
  documento: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect class="px-float" x="190" y="0" width="170" height="200" fill="${PX.n1}"/>
      <rect class="px-float" x="314" y="0" width="46" height="200" fill="${PX.n}" style="animation-delay:80ms"/>
      <rect class="px-float" x="214" y="46" width="62" height="80" fill="none" stroke="${PX.n}" stroke-width="2.5" style="animation-delay:160ms"/>
      <path d="M228 70 H262 M228 84 H262 M228 98 H250" stroke="${PX.n}" stroke-width="2.5" stroke-linecap="round"/>
      <circle class="px-float" cx="120" cy="136" r="16" fill="${PX.v}" style="animation-delay:220ms"/>
      ${pxPad(245, 150, 40, 9, PX.v, 360)}
    </svg>`,
  // Materiales: cajas que se desplazan hacia su punto de entrega
  cajas: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect x="230" y="0" width="130" height="200" fill="${PX.n1}"/>
      ${[[150, 104, 0], [196, 78, 90], [248, 60, 180]].map(([x, y, d]) => `<g class="px-slide" style="animation-delay:${d}ms"><rect x="${x}" y="${y}" width="38" height="38" fill="none" stroke="${PX.n}" stroke-width="2.5"/><path d="M${x} ${y} l10 -10 h38 l-10 10 M${x + 38} ${y + 38} l10 -10 v-38" fill="none" stroke="${PX.n}" stroke-width="2.5" stroke-linejoin="round"/></g>`).join('')}
      <path d="M120 156 H330" stroke="${PX.v}" stroke-width="2.5" stroke-linecap="round"/>
      ${pxPad(290, 156, 34, 7, PX.n, 420)}
    </svg>`,
  // Viaje: una trayectoria continua que va de un punto de partida a un destino
  viaje: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect x="250" y="0" width="110" height="200" fill="${PX.n1}"/>
      <circle cx="120" cy="150" r="9" fill="${PX.v}"/>
      <path class="px-draw" style="--len:330" d="M120 150 C 170 30, 260 20, 300 110" fill="none" stroke="${PX.n}" stroke-width="2.5" stroke-linecap="round"/>
      <path class="px-float" style="animation-delay:700ms" d="M288 96 L300 124 L312 96 Z" fill="none" stroke="${PX.v}" stroke-width="2.5" stroke-linejoin="round"/>
      ${pxPad(300, 140, 30, 7, PX.v, 800)}
    </svg>`,
  // Ausencias: una semana de días y uno de ellos en pausa
  pausa: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      ${[0, 1, 2, 3, 4].map(i => `<rect class="px-float" style="animation-delay:${i * 50}ms" x="${120 + i * 46}" y="70" width="36" height="60" fill="${i === 3 ? PX.n : 'none'}" stroke="${i === 3 ? PX.n : PX.v}" stroke-width="2"/>`).join('')}
      <path d="M120 150 H346" stroke="${PX.v}" stroke-width="1" opacity=".4"/>
    </svg>`,
  // Caja menor: monedas apiladas (cilindros)
  monedas: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <rect x="260" y="0" width="100" height="200" fill="${PX.n1}"/>
      ${[0, 1, 2, 3].map(i => `<g class="px-float" style="animation-delay:${i * 70}ms"><path d="M226 ${150 - i * 22} v14 a40 10 0 0 0 80 0 v-14" fill="#fff" stroke="${PX.n}" stroke-width="2.5"/><ellipse cx="266" cy="${150 - i * 22}" rx="40" ry="10" fill="#fff" stroke="${PX.n}" stroke-width="2.5"/></g>`).join('')}
      <circle cx="150" cy="150" r="14" fill="none" stroke="${PX.v}" stroke-width="2.5"/>
    </svg>`,
  // Mi rol: identidad. Las iniciales de la persona
  identidad: (d) => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <text x="340" y="186" text-anchor="end" font-family="Gotham, Montserrat, sans-serif" font-weight="900" font-size="200" letter-spacing="-12" fill="#fff" opacity=".22">${d.iniciales}</text>
      <circle cx="70" cy="60" r="14" fill="${PX.v}"/>
    </svg>`,
  // Mi desarrollo: evolución. Círculos que crecen sobre una línea base
  evolucion: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      ${[0, 1, 2, 3, 4].map(i => `<circle class="px-float" cx="${110 + i * 50}" cy="${160 - (6 + i * 7)}" r="${6 + i * 7}" fill="${i === 4 ? PX.n : 'none'}" stroke="${PX.n}" stroke-width="2.5" style="animation-delay:${i * 80}ms"/>`).join('')}
      <path d="M90 160 H350" stroke="${PX.v}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  // Clima y cultura: conexión. Dos círculos que se tocan
  conexion: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle class="px-float" cx="150" cy="104" r="74" fill="${PX.n}" opacity=".85"/>
      <circle class="px-float" cx="246" cy="96" r="66" fill="${PX.m}" opacity=".7" style="animation-delay:120ms"/>
    </svg>`,
  // SST: cuidado. Arcos que protegen
  cuidado: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${[96, 72, 48].map((r, i) => `<path class="px-draw" style="--len:${Math.round(Math.PI * r)};animation-delay:${i * 120}ms" d="M ${180 - r} 166 A ${r} ${r} 0 0 1 ${180 + r} 166" fill="none" stroke="${i === 2 ? PX.n : PX.m}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
      <circle cx="180" cy="156" r="9" fill="${PX.n}"/>
    </svg>`,
  // Ciberseguridad: protección. Un candado geométrico
  candado: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="px-draw" style="--len:200" d="M150 92 V70 a30 30 0 0 1 60 0 V92" fill="none" stroke="${PX.m}" stroke-width="2.5" stroke-linecap="round"/>
      <rect class="px-float" x="132" y="92" width="96" height="72" fill="none" stroke="${PX.m}" stroke-width="2.5" style="animation-delay:200ms"/>
      <circle cx="180" cy="122" r="9" fill="${PX.n}"/><path d="M180 130 V146" stroke="${PX.n}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  // PQR: comunicación. Ida y vuelta entre dos discos
  dialogo: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <circle cx="140" cy="130" r="18" fill="${PX.v}"/>
      <circle cx="300" cy="90" r="18" fill="none" stroke="${PX.p}" stroke-width="2.5"/>
      <path class="px-draw" style="--len:220" d="M156 118 C 200 40, 250 40, 284 78" fill="none" stroke="${PX.p}" stroke-width="2.5" stroke-linecap="round"/>
      <path class="px-draw" style="--len:220;animation-delay:400ms" d="M290 106 C 260 170, 200 170, 158 140" fill="none" stroke="${PX.m}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  // Equipo y roles: un nodo por colaborador activo, conectado al centro
  personas: (d) => {
    const n = Math.max(1, d.personas), cx = 230, cy = 100;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 74, y = cy + Math.sin(a) * 74;
      s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${PX.m}" stroke-width="1"/>`;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${PX.v}"/>`;
    }
    return `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${s}<circle cx="${cx}" cy="${cy}" r="14" fill="${PX.p}"/></svg>`;
  },
  // Info corporativa: editorial. Bandas en proporción 70/15/15
  editorial: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <g class="px-float">${pxBandas(150, 210, 200, [[.7, PX.n1], [.15, PX.p], [.15, PX.m]])}</g>
      <path d="M176 60 H290 M176 80 H290 M176 100 H250" stroke="${PX.v}" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  // Aprobaciones: documentos apilados, uno ya resuelto
  revision: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      ${[0, 1, 2].map(i => `<rect class="px-float" style="animation-delay:${i * 80}ms" x="${130 + i * 26}" y="${40 + i * 18}" width="70" height="90" fill="${i === 2 ? PX.n : PX.v}" stroke="${PX.m}" stroke-width="2"/>`).join('')}
      <path d="M200 108 l12 12 l22 -26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  // Administración: bandas de gestión
  gestion: () => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g class="px-float">${pxBandas(120, 240, 200, [[.6, PX.p], [.25, PX.m], [.15, PX.n]])}</g>
    </svg>`
};

/* Cada momento: frente, fondo, arte y, si es un trámite, su recorrido */
function pxPasos(aprueba, tiempo, despues) {
  return [['Completas la solicitud', 'Solo lo que pide el formulario.'], [(PX_ROL[aprueba] || 'El equipo administrativo') + ' la revisa', tiempo], ['Recibes la respuesta', despues]];
}
// El color es acento: la cabecera es blanca y solo el panel del vector lleva color
const PX_TEMA = {
  claro: { panel: '#fff', lbl: PX.n },
  naranja: { panel: PX.n, lbl: PX.n, color: true },
  verde: { panel: PX.v, lbl: PX.v, color: true }
};
const PX_MOMENTOS = {
  certificados: { n: '', f: 'principal', lab: 'Trámites', tema: 'claro', arte: 'documento',
    pasos: () => pxPasos(getApproveRole('certificado'), '1 a 3 días hábiles.', 'Lo descargas aquí cuando esté aprobado.'), mios: u => Certificates.forUser(u.id) },
  solicitudes_materiales: { n: '', f: 'principal', lab: 'Trámites', tema: 'claro', arte: 'cajas',
    pasos: () => pxPasos(getApproveRole('solicitud', 'materiales'), '1 a 3 días hábiles.', 'Ves el estado en tu historial.'), mios: u => Requests.forUser(u.id).filter(r => r.type === 'materiales') },
  solicitudes_viaje: { n: '', f: 'principal', lab: 'Trámites', tema: 'claro', arte: 'viaje',
    pasos: () => pxPasos(getApproveRole('solicitud', 'viaje'), '1 a 3 días hábiles.', 'Ves el estado en tu historial.'), mios: u => Requests.forUser(u.id).filter(r => r.type === 'viaje') },
  ausencias: { n: '', f: 'principal', lab: 'Trámites', tema: 'claro', arte: 'pausa',
    pasos: () => pxPasos(getApproveRole('ausencia', 'vacaciones'), '1 a 3 días hábiles.', 'Tu ausencia queda en el calendario del equipo.'), mios: u => Absences.forUser(u.id) },
  caja_menor: { n: '', f: 'principal', lab: 'Trámites', tema: 'claro', arte: 'monedas',
    pasos: () => [['Registras el gasto', 'Con su soporte o factura.'], ['Coordinación Administrativa lo revisa', 'Es un trámite financiero: se valida contra los soportes.'], ['Queda legalizado', 'Ves el estado y el comprobante aquí.']], mios: u => CajaMenor.forUser(u.id) },
  talento_rol: { n: '01', f: 'talento', lab: 'Talento', tema: 'naranja', arte: 'identidad' },
  talento_desarrollo: { n: '01', f: 'talento', lab: 'Talento', tema: 'claro', arte: 'evolucion' },
  talento_clima: { n: '01', f: 'talento', lab: 'Talento', tema: 'verde', arte: 'conexion' },
  sst: { n: '02', f: 'sgi', lab: 'SGI-Formación', tema: 'verde', arte: 'cuidado' },
  ciberseguridad: { n: '02', f: 'sgi', lab: 'SGI-Formación', tema: 'verde', arte: 'candado' },
  pqr: { n: '03', f: 'empresa', lab: 'Empresa', tema: 'claro', arte: 'dialogo',
    pasos: () => [['Escribes tu PQR', 'Puedes enviarla de forma anónima.'], ['El equipo administrativo la revisa', 'La respuesta llega a este mismo espacio.'], ['Ves la respuesta', 'Y el estado en tu historial.']], mios: u => PQR.forUser(u.id) },
  equipo_roles: { n: '03', f: 'empresa', lab: 'Empresa', tema: 'claro', arte: 'personas' },
  informacion: { n: '03', f: 'empresa', lab: 'Empresa', tema: 'claro', arte: 'editorial' },
  perfil: { n: '03', f: 'empresa', lab: 'Empresa', sinCabecera: true },
  aprobaciones: { n: '04', f: 'admin', lab: 'Administración', tema: 'verde', arte: 'revision', sinArte: true },
  admin: { n: '04', f: 'admin', lab: 'Administración', tema: 'verde', arte: 'gestion', sinArte: true }
};

function pxDatos() {
  const u = currentUser || {};
  return { iniciales: initials(u.name || ''), personas: Users.all().filter(x => x.active).length };
}

function pxRecorrido(pasos) {
  return `<div class="px-route" aria-label="Cómo funciona">
    ${pasos.map(([t, d], i) => `<div class="px-step"><em>0${i + 1}</em><div><strong>${t}</strong><small>${d}</small></div></div>`).join('')}
  </div>`;
}
function pxSeguimiento(lista) {
  if (!lista || !lista.length) return '';
  const n = s => lista.filter(x => x.status === s).length;
  const it = [['pending', 'En revisión', PX.n], ['approved', 'Aprobadas', PX.p], ['rejected', 'Rechazadas', PX.v]].filter(([s]) => n(s));
  return it.length ? `<div class="px-track" aria-label="Estado de mis gestiones">${it.map(([s, t, c]) => `<span style="--dot:${c}"><em>${n(s)}</em>${t}</span>`).join('')}</div>` : '';
}

function pxCabecera(view, titulo, sub) {
  const m = PX_MOMENTOS[view];
  const t = PX_TEMA[m.tema];
  const sec = document.createElement('section');
  sec.className = 'px-hero' + (t.color ? ' has-panel' : '');
  sec.style.setProperty('--panel', t.panel);
  const lbl = `<span class="px-label" style="--lbl:${t.lbl}">${m.n ? `<b>${m.n}.</b>` : ''}<span>${m.lab}</span></span>`;
  if (m.sinArte) sec.classList.add('solo');
  if (t.oscuro) sec.classList.add('oscuro');
  sec.innerHTML = `
    <div class="px-hero-txt">${lbl}<h1>${titulo}</h1>${sub ? `<p>${sub}</p>` : ''}</div>
    ${m.sinArte ? '' : `<div class="px-hero-art${t.color ? ' px-grain' : ''}">${PX_ARTE[m.arte](pxDatos())}</div>`}`;
  return sec;
}

function pxDecorar(view) {
  const content = document.getElementById('content');
  if (!content) return;
  const m = PX_MOMENTOS[view];
  if (m && !m.sinCabecera && !content.querySelector('.px-hero')) {
    const tEl = content.querySelector('.page-title');
    if (tEl) {
      const sub = tEl.nextElementSibling && tEl.nextElementSibling.classList.contains('page-subtitle') ? tEl.nextElementSibling : null;
      const fila = tEl.parentElement && tEl.parentElement.parentElement && tEl.parentElement.parentElement.classList.contains('tl-row') ? tEl.parentElement.parentElement : null;
      const hero = pxCabecera(view, tEl.innerHTML, sub ? sub.innerHTML : '');
      tEl.replaceWith(hero);
      if (sub) sub.remove();
      if (fila) {
        const acciones = [...fila.children].filter(el => !el.contains(hero));
        if (acciones.length) { const caja = document.createElement('div'); caja.className = 'px-hero-actions'; acciones.forEach(a => caja.appendChild(a)); hero.querySelector('.px-hero-txt').appendChild(caja); }
        fila.replaceWith(hero);
      }
      let extra = '';
      try {
        if (m.mios) extra += pxSeguimiento(m.mios(currentUser));
        if (m.pasos) extra += pxRecorrido(m.pasos());
      } catch (e) { /* sin datos, la cabecera se muestra sola */ }
      if (extra) hero.insertAdjacentHTML('afterend', extra);
    }
  }
  pxFormularios(content);
  pxFichas(content);
  pxGlifo(content, view);
}

/* ── Formularios: pasos numerados y progreso real ──────────── */
function pxCampos(form) {
  // Solo los obligatorios que están a la vista: los grupos ocultos no cuentan
  return [...form.querySelectorAll('.form-group')].filter(g => {
    if (g.offsetParent === null) return false;
    const lab = g.querySelector('label');
    const ctrl = g.querySelector('input, select, textarea');
    if (lab && g.dataset.pxOk !== undefined) return true;
    return ctrl && lab && (lab.textContent.includes('*') || ctrl.required);
  });
}
function pxLleno(g) {
  if (g.dataset.pxOk !== undefined) return g.dataset.pxOk === '1';
  const radios = g.querySelectorAll('input[type=radio]');
  if (radios.length) return [...radios].some(r => r.checked);
  const c = g.querySelector('input:not([type=hidden]), select, textarea');
  if (!c) return false;
  if (c.type === 'file') return c.files && c.files.length > 0;
  return String(c.value || '').trim() !== '' && !(c.type === 'number' && Number(c.value) === 0);
}
function pxFormularios(root) {
  root.querySelectorAll('.card-body').forEach(body => {
    if (body.dataset.pxForm) return;
    if (!body.querySelector('.btn-primary') || !body.querySelector('.form-group') || body.closest('.tl-hero, .mv')) return;
    body.dataset.pxForm = '1';
    body.classList.add('px-form');
    const bar = document.createElement('div');
    bar.className = 'px-progress';
    body.insertBefore(bar, body.firstChild);
    const actualizar = () => {
      body.querySelectorAll('.px-ok').forEach(g => g.classList.remove('px-ok'));
      const campos = pxCampos(body);
      const n = campos.length;
      if (!n) { bar.style.display = 'none'; return; }
      bar.style.display = '';
      let listos = 0;
      const estado = campos.map(g => { const ok = pxLleno(g); g.classList.toggle('px-ok', ok); if (ok) listos++; return ok; });
      const dots = estado.map((ok, i) => `<circle class="p-dot${ok ? ' on' : ''}" cx="${12 + i * (196 / Math.max(1, n))}" cy="${16 - Math.sin(((i + 1) / (n + 1)) * Math.PI) * 10}" r="4"/>`).join('');
      bar.classList.toggle('done', listos === n);
      bar.innerHTML = `<svg viewBox="0 0 240 22" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${dots}<ellipse class="p-pad" cx="226" cy="18" rx="11" ry="3.2"/></svg><span class="px-progress-txt" aria-live="polite">${listos === n ? `<em>${n}/${n}</em> Lista para enviar` : `<em>${listos}/${n}</em> Datos obligatorios`}</span>`;
    };
    body.addEventListener('input', actualizar);
    body.addEventListener('change', actualizar);
    actualizar();
  });
}

/* ── Navegación con cabecera y transición ──────────────────── */
/* ── Navegación: cada frente es un espacio ────────────────── */
const PX_FRENTE_NOMBRE = { principal: ['00', 'Trámites'], talento: ['01', 'Talento'], sgi: ['02', 'SGI-Formación'], empresa: ['03', 'Empresa'], admin: ['04', 'Administración'] };
function pxFrenteDe(view) {
  if (view === 'home') return 'inicio';
  return (PX_MOMENTOS[view] && PX_MOMENTOS[view].f) || 'principal';
}
const _pxNavigate = navigate;
navigate = function (view) {
  const antes = document.body.dataset.front;
  _pxNavigate(view);
  const ahora = pxFrenteDe(currentView);
  document.body.dataset.front = ahora;
  pxDecorar(currentView);
  pxUbicacion(currentView, ahora);
  const c = document.getElementById('content');
  if (c && antes && antes !== ahora) {           // al cambiar de frente, la entrada se marca
    c.classList.remove('px-cambio'); void c.offsetWidth; c.classList.add('px-cambio');
  }
  if (c && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
};
// Migas: número y nombre del frente + momento actual
function pxUbicacion(view, frente) {
  const b = document.getElementById('breadcrumb');
  if (!b || frente === 'inicio') return;
  const f = PX_FRENTE_NOMBRE[frente];
  const txt = b.textContent.split('·').pop().trim();
  b.innerHTML = `<span class="px-bc-f">${f[0]}</span><span class="px-bc-n">${f[1]}</span><span class="px-bc-s" aria-hidden="true"></span><span>${esc(txt)}</span>`;
}

/* ── Formularios: selección visual de opciones ─────────────── */
// Los <select> de pocas opciones se presentan como fichas. El select
// sigue siendo el campo real: la ficha cambia su valor y dispara
// su mismo evento, así la lógica de cada formulario no cambia.
function pxFichas(root) {
  root.querySelectorAll('.px-form select').forEach(sel => {
    if (sel.dataset.pxFichas || sel.closest('.mat-panel')) return;
    const ops = [...sel.options].filter(o => o.value !== '');
    if (ops.length < 2 || ops.length > 6) return;
    sel.dataset.pxFichas = '1';
    const caja = document.createElement('div');
    caja.className = 'px-fichas';
    caja.setAttribute('role', 'radiogroup');
    const pintar = () => caja.querySelectorAll('button').forEach(b => { const on = b.dataset.v === sel.value; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    ops.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.v = o.value; b.textContent = o.textContent;
      b.onclick = () => { sel.value = o.value; sel.dispatchEvent(new Event('change', { bubbles: true })); pintar(); };
      caja.appendChild(b);
    });
    sel.classList.add('px-sr');
    sel.setAttribute('tabindex', '-1');
    sel.after(caja);
    sel.addEventListener('change', pintar);
    pintar();
  });
}

/* Cada trámite con su glifo en el formulario */
const PX_GLIFO = {
  certificados: '<rect x="5" y="3" width="14" height="18"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  solicitudes_materiales: '<rect x="3" y="10" width="8" height="8"/><rect x="13" y="6" width="8" height="12"/>',
  solicitudes_viaje: '<circle cx="5" cy="18" r="2"/><path d="M6 16C9 4 17 4 19 14"/><path d="M16 12l3 3 3-3"/>',
  ausencias: '<rect x="2" y="6" width="5" height="12"/><rect x="9.5" y="6" width="5" height="12" fill="currentColor"/><rect x="17" y="6" width="5" height="12"/>',
  caja_menor: '<ellipse cx="12" cy="7" rx="8" ry="3"/><path d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  pqr: '<circle cx="6" cy="16" r="3"/><circle cx="18" cy="8" r="3"/><path d="M8 13C10 7 13 6 15 7"/>'
};
function pxGlifo(root, view) {
  const g = PX_GLIFO[view];
  if (!g) return;
  root.querySelectorAll('.px-form').forEach(body => {
    const h = body.closest('.card') && body.closest('.card').querySelector('.card-header h2');
    if (!h || h.querySelector('.px-glifo')) return;
    h.insertAdjacentHTML('afterbegin', `<svg class="px-glifo" viewBox="0 0 24 24" aria-hidden="true">${g}</svg>`);
    body.closest('.card').classList.add('px-tramite', 't-' + view);
  });
}

/* ── Confirmación al enviar una solicitud ──────────────────── */
// Solo aparece cuando PULSO confirma de verdad el envío (su propio aviso de éxito)
const PX_TRAMITES = ['certificados', 'solicitudes_materiales', 'solicitudes_viaje', 'ausencias', 'caja_menor', 'pqr'];
const _pxToast = showToast;
showToast = function (msg, type) {
  const vista = currentView;
  _pxToast(msg, type);
  if (type === 'success' && PX_TRAMITES.includes(vista) && /enviad|solicitad|registrad|recibid/i.test(msg)) {
    setTimeout(() => pxConfirmar(msg), 0);
  }
};
function pxConfirmar(msg) {
  document.querySelectorAll('.px-confirm').forEach(e => e.remove());
  const d = document.createElement('div');
  d.className = 'px-confirm';
  d.setAttribute('role', 'status');
  d.innerHTML = `
    <div class="px-confirm-card">
      <svg viewBox="0 0 120 80" aria-hidden="true">
        <ellipse class="px-landing" cx="60" cy="66" rx="30" ry="6" fill="${PX.n1}"/>
        <circle class="cf-ball" cx="60" cy="44" r="18" fill="${PX.n}"/>
        <path class="cf-check" d="M51 44l6 6 12-13" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <b>Solicitud enviada</b>
      <p>${esc(msg)}</p>
      <span>El estado aparece en tu historial, aquí mismo.</span>
      <button type="button" class="btn btn-primary btn-sm">Entendido</button>
    </div>`;
  const cerrar = () => { d.classList.add('out'); setTimeout(() => d.remove(), 220); };
  d.addEventListener('click', e => { if (e.target === d || e.target.tagName === 'BUTTON') cerrar(); });
  document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { cerrar(); document.removeEventListener('keydown', k); } });
  document.body.appendChild(d);
  setTimeout(() => d.querySelector('button').focus(), 50);
  const t = document.getElementById('toast'); if (t) t.classList.add('hidden');
}

/* ── Panel Admin: centro de control ────────────────────────── */
function pxSacarDiv(html, inicio) {
  let depth = 0; const re = /<div\b|<\/div>/g; re.lastIndex = inicio; let m;
  while ((m = re.exec(html))) { depth += m[0] === '</div>' ? -1 : 1; if (depth === 0) return re.lastIndex; }
  return -1;
}
const _pxAdmin = renderAdmin;
renderAdmin = function () {
  let html = _pxAdmin();
  if (!isAdmin(currentUser.role)) return html;
  const i = html.indexOf('<div class="grid-4 mb-4">');
  const fin = i > -1 ? pxSacarDiv(html, i) : -1;
  if (fin < 0) return html;
  const mias = getPendingForApproval().map(x => Semaforo.evaluar(x).nivel);
  const rojas = mias.filter(n => n === 'rojo').length;
  const pqr = PQR.all().filter(p => p.status === 'pendiente').length;
  const caja = ['admin_adm', 'admin_gerente'].includes(currentUser.role) ? CajaMenor.pending().length : null;
  const activos = Users.all().filter(u => u.active);
  const t = T.get();
  const sinDatos = activos.filter(u => !t.datos[u.id]).length;
  const hoy = new Date();
  const cumples = activos.filter(u => u.birthday && new Date(u.birthday + 'T12:00:00').getMonth() === hoy.getMonth()).length;
  const ind = (n, titulo, sub, accion, alerta) => `
    <button type="button" class="px-kpi${alerta ? ' alerta' : ''}${n === 0 ? ' cero' : ''}" onclick="${accion}">
      <b>${String(n).padStart(2, '0')}</b><span>${titulo}</span><small>${sub}</small>
    </button>`;
  const control = `
    <section class="px-control" aria-label="Centro de control">
      <div class="px-control-main">
        ${ind(mias.length, 'Por decidir', rojas ? `${rojas} en rojo · abre el semáforo` : 'Abre el semáforo', `_semFiltro='${rojas ? 'rojo' : 'todas'}';navigate('aprobaciones')`, rojas > 0)}
        ${ind(pqr, 'PQR sin revisar', 'Ver PQR', "pxAdmIr('pqr')", false)}
        ${caja !== null ? ind(caja, 'Caja menor por revisar', 'Ver gastos', "pxAdmIr('cajamenor')", false) : ''}
      </div>
      <div class="px-control-side">
        ${ind(sinDatos, 'Datos por actualizar', `de ${activos.length} colaboradores activos`, "pxAdmIr('talento')", false)}
        ${ind(activos.length, 'Colaboradores activos', 'Gestionar usuarios', "pxAdmIr('usuarios')", false)}
        ${ind(cumples, 'Cumpleaños del mes', 'Ver lista', "pxAdmIr('cumples')", false)}
      </div>
    </section>`;
  return html.slice(0, i) + control + html.slice(fin);
};
function pxAdmIr(tab) {
  const el = document.querySelector(`.admin-tabs .tab[onclick*="'${tab}'"]`);
  if (!el) return;
  el.click();
  el.closest('.tabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ── Inicio: bienvenida compacta y aviso de datos anclado ──── */
const _pxHome = renderHome;
renderHome = function () {
  let out = _pxHome();
  const u = currentUser;
  const ahora = new Date();
  const saludo = ahora.getHours() < 12 ? 'Buenos días' : ahora.getHours() < 18 ? 'Buenas tardes' : 'Buenas noches';
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  // El aviso de actualización de datos (talento.js) se saca de su lugar y se ancla a la bienvenida.
  // Sigue la misma lógica: solo existe mientras la actualización está pendiente.
  let aviso = '';
  const k = out.indexOf('<div class="tl-banner tl-banner-datos');
  if (k > -1) {
    let depth = 0; const re = /<div\b|<\/div>/g; re.lastIndex = k; let mm;
    while ((mm = re.exec(out))) { depth += mm[0] === '</div>' ? -1 : 1; if (depth === 0) break; }
    aviso = out.slice(k, re.lastIndex).replace('tl-banner tl-banner-datos mb-4', 'px-aviso');
    out = out.slice(0, k) + out.slice(re.lastIndex);
  }
  const portada = `
    <section class="px-portada" aria-label="Bienvenida">
      <div class="px-portada-txt">
        <span class="px-fecha">${dias[ahora.getDay()]} ${ahora.getDate()} de ${meses[ahora.getMonth()]}</span>
        <h1><span>${saludo},</span> ${esc(u.name.split(' ')[0])}.</h1>
        <p class="px-meta">${esc(u.cargo || '')}</p>
      </div>
      <div class="px-portada-art" aria-hidden="true">
        <svg viewBox="0 0 220 150" preserveAspectRatio="xMaxYMid slice">
          <circle class="px-float" cx="120" cy="70" r="52" fill="#fff" opacity=".18"/>
          <circle class="px-float" cx="168" cy="96" r="22" fill="#fff" opacity=".9" style="animation-delay:120ms"/>
        </svg>
      </div>
    </section>
    ${aviso}`;
  const iBanner = out.indexOf('<div class="welcome-banner">');
  if (iBanner > -1) {
    const fin = out.indexOf('</div>', out.indexOf('welcome-date', iBanner)) + 6;
    out = out.slice(0, iBanner) + portada + out.slice(fin);
  } else out = portada + out;
  return out;
};

/* ── Mi voz: elegir es hacer contacto ──────────────────────── */
const MV_FORMAS = {
  dia_para_mi: `<circle class="v" cx="26" cy="20" r="13"/><circle class="f" cx="26" cy="20" r="4"/>`,
  manana_foco: `<path class="v" d="M8 34 L26 4 L44 34 Z"/><ellipse class="d" cx="26" cy="36" rx="16" ry="3"/>`,
  exploracion: `<g class="v"><path d="M26 4 V36"/><path d="M8 20 H44"/><path d="M13 7 L39 33"/><path d="M39 7 L13 33"/></g>`,
  cafe_direccion: `<ellipse class="v" cx="26" cy="10" rx="14" ry="5"/><path class="v" d="M12 10 V30 A14 5 0 0 0 40 30 V10"/>`,
  otra_linea: `<circle class="f" cx="8" cy="32" r="5"/><path class="v" d="M12 28 C 20 6, 36 6, 44 26"/><path class="v" d="M38 24 L44 30 L48 22"/>`,
  otro_lugar: `<rect class="v" x="10" y="8" width="24" height="24"/><ellipse class="f" cx="40" cy="34" rx="10" ry="3"/>`,
  tarde_libre: `<ellipse class="v" cx="26" cy="20" rx="20" ry="10"/><ellipse class="v" cx="26" cy="20" rx="8" ry="3.5"/>`
};
renderMiVoz = function () {
  const u = currentUser;
  const ym = mesActual();
  const reg = MiVoz.vigente(u.id, ym);
  const mesN = nombreMes(ym).split(' ')[0];
  if (reg) {
    const op = MI_VOZ_OPCIONES.find(o => o.id === reg.opcion) || {};
    return `
      <section class="mv-done" aria-live="polite">
        <div class="mv-done-txt">
          <span class="px-label" style="--lbl:${PX.v};align-self:flex-start;margin-bottom:auto"><b>01.</b><span>Mi voz · ${mesN}</span></span>
          <h2 style="margin-top:18px">Tu voz cuenta.<span>Hemos registrado tu elección de este mes.</span></h2>
          <p>Elegiste <b>${op.n || reg.opcionNombre}</b>. Es una preferencia: nos ayuda a decidir qué beneficios priorizar, no es una aprobación del beneficio. El ${diaApertura()} se abre la elección de ${nombreMes(mesSiguiente(ym)).split(' ')[0]}.</p>
        </div>
        <svg viewBox="0 0 260 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <g transform="translate(104 70) scale(1.6)" class="px-float" style="animation-delay:600ms"><g style="fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round">${(MV_FORMAS[op.id] || '').replace(/class="f"/g, 'fill="#fff"').replace(/class="d"/g, 'fill="rgba(255,255,255,.5)"').replace(/class="v"/g, '')}</g></g>
          ${pxPad(146, 150, 46, 9, PX.v, 520)}
        </svg>
      </section>`;
  }
  const sel = MI_VOZ_OPCIONES.find(o => o.id === _miVozSel);
  return `
    <section class="mv" aria-label="Mi voz">
      <div class="mv-head">
        <div>
          <span class="px-label" style="--lbl:${PX.n}"><b>01.</b><span>Mi voz</span></span>
          <h2 style="margin-top:14px">Este mes, ¿qué te haría sentir más reconocido por tu trabajo?</h2>
          <p>Elige una opción. Puedes repetirla los meses que quieras.</p>
        </div>
        <div class="mv-month"><b>${mesN.slice(0, 3)}</b><span>${ym.slice(0, 4)}</span></div>
      </div>
      <div class="mv-stage" role="radiogroup" aria-label="Opciones de Mi voz">
        ${MI_VOZ_OPCIONES.map((o, i) => `
          <button type="button" role="radio" aria-checked="${_miVozSel === o.id}" class="mv-op ${_miVozSel === o.id ? 'on' : ''}" data-op="${o.id}" onclick="elegirMiVoz('${o.id}')">
            <span class="mv-k">0${i + 1}</span>
            <svg viewBox="0 0 52 40" aria-hidden="true">${MV_FORMAS[o.id]}</svg>
            <span class="mv-n">${o.n}</span>
            <span class="mv-d">${o.d}</span>
          </button>`).join('')}
      </div>
      <div class="mv-foot">
        <span>${sel ? `Elegiste <b>${sel.n}</b> para ${mesN}.` : 'Toca una opción para elegirla.'}</span>
        <button class="btn btn-primary" ${sel ? '' : 'disabled'} onclick="confirmarMiVoz()">Registrar mi elección</button>
      </div>
    </section>`;
};
/* Encuesta de clima: anuncio editorial (mismas reglas) */
renderEncuestaClima = function () {
  const u = currentUser;
  if (T.get().clima[u.id]) return '';
  const abierta = today() >= TALENTO_CONFIG.climaAbre;
  const url = TALENTO_CONFIG.climaUrl;
  const [y, mm] = TALENTO_CONFIG.climaAbre.split('-');
  const mes = nombreMes(y + '-' + mm).split(' ')[0];
  let accion = `<span class="badge badge-gray">Próximamente</span>`;
  if (abierta && url) accion = `<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-primary btn-sm" href="${url}" target="_blank" rel="noopener">Responder</a><button class="btn btn-outline btn-sm" onclick="marcarClimaRespondida()">Ya la respondí</button></div>`;
  else if (abierta) accion = `<span class="badge badge-pending">Enlace por configurar</span>`;
  return `<div class="mv-survey"><div class="mv-date">${mes.slice(0, 3)}<small>${y}</small></div>
    <div><h3>Encuesta de clima${abierta ? '' : ' · próximamente'}</h3><p>Anónima. Fecha prevista: ${mes} de ${y}. Cuando esté disponible, la respondes desde aquí.</p></div>${accion}</div>`;
};

/* ── Menú: marca cada ítem con su frente ───────────────────── */
(function pxMenu() {
  const nav = document.querySelector('.sidebar-nav');
  if (!nav) return;
  const mapa = { 'PRINCIPAL': 'principal', 'TALENTO': 'talento', 'SGI-FORMACIÓN': 'sgi', 'EMPRESA': 'empresa', 'ADMINISTRACIÓN': 'admin' };
  let actual = null;
  nav.querySelectorAll('.nav-section-label, .nav-item').forEach(el => {
    if (el.classList.contains('nav-section-label')) { actual = mapa[el.textContent.trim()] || null; if (actual) el.dataset.front = actual; }
    else if (actual) el.dataset.front = actual;
  });
})();

/* ── Ingreso: portada de marca ─────────────────────────────── */
(function pxIngreso() {
  const bg = document.querySelector('.login-bg');
  if (!bg || bg.querySelector('.px-login-word')) return;
  bg.innerHTML = `
    <svg class="px-login-art" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="600" cy="220" r="260" fill="#fff" opacity=".14"/>
      <circle cx="380" cy="430" r="170" fill="${PX.v}" opacity=".2"/>
      <rect x="700" y="0" width="100" height="800" fill="${PX.v}"/>
      <rect x="700" y="560" width="100" height="240" fill="${PX.m}"/>
      <circle cx="560" cy="330" r="22" fill="${PX.v}"/>
      ${pxPad(560, 360, 60, 12, PX.v, 300)}
    </svg>
    <div class="px-login-word">PULSO</div>
    <div class="px-login-tag"><b>Historias</b> <span>con</span> <b>tacto</b></div>`;
})();

/* ── Menú: frentes plegables ────────────────────────────────── */
// Cada frente se puede plegar y desplegar; el frente donde está el
// colaborador siempre queda abierto. La preferencia se recuerda en
// este navegador (si el navegador no permite guardarla, no pasa nada).
const PX_PLIEGUE_KEY = 'pulso_menu_plegado';
function pxPlegados() { try { return JSON.parse(localStorage.getItem(PX_PLIEGUE_KEY)) || {}; } catch (e) { return {}; } }
function pxGuardarPlegados(p) { try { localStorage.setItem(PX_PLIEGUE_KEY, JSON.stringify(p)); } catch (e) { /* sin almacenamiento */ } }
function pxHermanos(label) {
  const out = []; let el = label.nextElementSibling;
  while (el && !el.classList.contains('nav-section-label')) { out.push(el); el = el.nextElementSibling; }
  return out;
}
function pxAplicarPliegue(label, plegado) {
  label.classList.toggle('px-plegado', plegado);
  label.setAttribute('aria-expanded', String(!plegado));
  pxHermanos(label).forEach(el => el.classList.toggle('px-oculto', plegado));
}
(function pxMenuPlegable() {
  const labels = document.querySelectorAll('.sidebar-nav .nav-section-label[data-front]');
  const p = pxPlegados();
  labels.forEach(l => {
    l.setAttribute('role', 'button');
    l.setAttribute('tabindex', '0');
    l.insertAdjacentHTML('beforeend', '<span class="px-chev" aria-hidden="true"></span>');
    pxAplicarPliegue(l, !!p[l.dataset.front]);
    const alternar = () => {
      const ahora = !l.classList.contains('px-plegado');
      if (ahora && document.body.dataset.front === l.dataset.front) return; // el frente actual no se pliega
      pxAplicarPliegue(l, ahora);
      const q = pxPlegados(); q[l.dataset.front] = ahora; pxGuardarPlegados(q);
    };
    l.addEventListener('click', alternar);
    l.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
  });
})();
// Al llegar a un frente plegado, se abre solo
const _pxNavPliegue = navigate;
navigate = function (view) {
  _pxNavPliegue(view);
  const l = document.querySelector(`.sidebar-nav .nav-section-label[data-front="${document.body.dataset.front}"]`);
  if (l && l.classList.contains('px-plegado')) pxAplicarPliegue(l, false);
  pxGuia(document.getElementById('content'));
};

/* ── Formularios guiados: paso activo y validación inmediata ── */
// El paso en el que está el colaborador se destaca; al salir de un
// campo obligatorio vacío se avisa en el mismo campo, y al intentar
// enviar se marcan todos los que faltan. No cambia ninguna validación
// del formulario: solo la hace visible donde está el problema.
function pxMensajeCampo(g, mostrar) {
  let m = g.querySelector(':scope > .px-msg');
  if (!mostrar) { g.classList.remove('px-err'); if (m) m.remove(); return; }
  g.classList.add('px-err');
  if (!m) { m = document.createElement('div'); m.className = 'px-msg'; m.setAttribute('role', 'alert'); g.appendChild(m); }
  const lab = g.querySelector('label');
  const nombre = lab ? lab.textContent.replace('*', '').replace(/^\s*\d+\s*/, '').trim().toLowerCase() : 'este dato';
  m.textContent = g.dataset.pxOk !== undefined ? `Falta completar: ${nombre}.` : `Completa ${nombre} para continuar.`;
}
function pxGuia(root) {
  if (!root) return;
  root.querySelectorAll('.px-form').forEach(body => {
    if (body.dataset.pxGuia) return;
    body.dataset.pxGuia = '1';
    body.addEventListener('focusin', e => {
      const g = e.target.closest('.form-group');
      body.querySelectorAll('.px-activo').forEach(x => x !== g && x.classList.remove('px-activo'));
      if (g) { g.classList.add('px-activo'); body.classList.add('px-enfoque'); }
    });
    body.addEventListener('focusout', e => {
      const g = e.target.closest('.form-group');
      setTimeout(() => {
        if (!body.contains(document.activeElement)) { body.classList.remove('px-enfoque'); body.querySelectorAll('.px-activo').forEach(x => x.classList.remove('px-activo')); }
        if (g && !g.contains(document.activeElement) && pxCampos(body).includes(g) && g.dataset.pxOk === undefined && !pxLleno(g)) pxMensajeCampo(g, true);
      }, 0);
    });
    const limpiar = e => { const g = e.target.closest('.form-group'); if (g && g.classList.contains('px-err') && pxLleno(g)) pxMensajeCampo(g, false); };
    body.addEventListener('input', limpiar);
    body.addEventListener('change', e => { limpiar(e); body.querySelectorAll('.form-group.px-err').forEach(g => pxLleno(g) && pxMensajeCampo(g, false)); });
    const enviar = [...body.querySelectorAll('.btn-primary')].pop();
    // Si el formulario deshabilita su botón hasta estar completo, se dice qué falta
    const pista = () => {
      if (!enviar) return;
      let h = body.querySelector('.px-faltan');
      if (!enviar.disabled) { if (h) h.remove(); return; }
      const nombres = pxCampos(body).filter(g => !pxLleno(g)).map(g => { const l = g.querySelector('label'); return l ? l.textContent.replace('*', '').replace(/^\s*\d+\s*/, '').trim().toLowerCase() : ''; }).filter(Boolean);
      if (!h) { h = document.createElement('div'); h.className = 'px-faltan'; h.setAttribute('aria-live', 'polite'); enviar.after(h); }
      h.textContent = nombres.length ? `Para enviar falta: ${nombres.join(', ')}.` : 'Revisa los datos del formulario para poder enviar.';
    };
    body.addEventListener('input', () => setTimeout(pista, 0));
    body.addEventListener('change', () => setTimeout(pista, 0));
    setTimeout(pista, 0);
    if (enviar) enviar.addEventListener('click', () => {
      if (!body.isConnected) return; // el envío fue exitoso y la pantalla ya cambió
      const faltan = pxCampos(body).filter(g => !pxLleno(g));
      faltan.forEach(g => pxMensajeCampo(g, true));
      if (faltan[0]) { faltan[0].scrollIntoView({ behavior: 'smooth', block: 'center' }); const c = faltan[0].querySelector('input:not([type=hidden]):not(.px-sr), textarea, .px-fichas button, select:not(.px-sr)'); if (c) c.focus({ preventScroll: true }); }
    });
  });
}
pxGuia(document.getElementById('content'));
