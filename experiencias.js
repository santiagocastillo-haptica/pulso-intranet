/* ═══════════════════════════════════════════════════════════
   PULSO · Experiencias por momento
   Rediseño de Mi rol, Equipo y roles, SST, PQR, Información
   corporativa, Mi perfil y Torneos y retos.
   Reglas: mismos datos, mismos campos, mismas funciones
   (toggleTorneo, completeModule, submitPQR, editPersonalData,
   uploadProfileDoc, downloadDoc, confirmarAcuse, abrirAjuste,
   descargarTarjeta). Nada se inventa ni se simula: lo que no existe
   en PULSO no se muestra.
   Se carga después de rediseno.js.
   ═══════════════════════════════════════════════════════════ */

/* ── Vectores según las referencias aprobadas ──────────────── */
// Ciberseguridad: retícula de nodos y una ruta protegida que llega a un bloque
PX_ARTE.red = () => {
  const cols = 9, filas = 6, x0 = 40, y0 = 28, dx = 40, dy = 30;
  const ruta = [[0, 4], [1, 4], [2, 4], [3, 4], [3, 3], [3, 2], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1]];
  const enRuta = (c, f) => ruta.some(([a, b]) => a === c && b === f);
  let s = '';
  for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
    if (enRuta(c, f)) continue;
    s += `<circle class="px-dot" cx="${x0 + c * dx}" cy="${y0 + f * dy}" r="3" fill="${PX.m}" style="animation-delay:${(c + f) * 18}ms"/>`;
  }
  const pts = ruta.map(([c, f]) => `${x0 + c * dx},${y0 + f * dy}`).join(' ');
  const nodos = ruta.slice(0, -1).map(([c, f], i) => `<circle class="px-dot" cx="${x0 + c * dx}" cy="${y0 + f * dy}" r="5.5" fill="${PX.n}" style="animation-delay:${300 + i * 50}ms"/>`).join('');
  const [ec, ef] = ruta[ruta.length - 1];
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">${s}
    <polyline class="px-draw" style="--len:420;animation-delay:250ms" points="${pts}" fill="none" stroke="${PX.n}" stroke-width="2.5" stroke-linejoin="round"/>
    ${nodos}<rect class="px-float" style="animation-delay:850ms" x="${x0 + ec * dx - 12}" y="${y0 + ef * dy - 12}" width="24" height="24" fill="${PX.n}"/></svg>`;
};
// Mi desarrollo: círculos que crecen en una curva ascendente y terminan en un disco lleno
PX_ARTE.evolucion = () => {
  const c = [[40, 150, 5], [92, 128, 8.5], [150, 102, 12], [208, 74, 15], [262, 52, 18], [318, 32, 21]];
  const trail = [[52, 156], [70, 160], [88, 161], [106, 160], [124, 156], [142, 150], [160, 142], [178, 132], [196, 120], [214, 106], [232, 92], [250, 78], [270, 64], [290, 50]];
  return `<svg viewBox="0 0 360 190" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    ${trail.map(([x, y], i) => `<circle class="px-dot" cx="${x}" cy="${y}" r="2.6" fill="${PX.n1}" style="animation-delay:${i * 30}ms"/>`).join('')}
    ${c.map(([x, y, r], i) => `<circle class="px-float" cx="${x}" cy="${y}" r="${r}" fill="${i === c.length - 1 ? PX.n : '#fff'}" stroke="${PX.n}" stroke-width="2.5" style="animation-delay:${120 + i * 90}ms"/>`).join('')}
    <rect class="px-float" x="0" y="178" width="360" height="12" fill="${PX.m}" style="animation-delay:200ms"/>
  </svg>`;
};
// Clima y cultura: dos círculos que se tocan, sobre blanco (sin bloque de color)
PX_ARTE.conexion = () => `<svg viewBox="0 0 360 190" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <circle class="px-float" cx="220" cy="98" r="62" fill="${PX.n}" opacity=".9"/>
    <circle class="px-float" cx="296" cy="88" r="52" fill="${PX.m}" opacity=".75" style="animation-delay:120ms"/>
  </svg>`;
// Nada de pantallas partidas en dos colores: todas las cabeceras son claras,
// salvo Ciberseguridad, que usa su banda oscura completa como en la referencia.
PX_TEMA.oscuro = { panel: 'transparent', lbl: PX.n, oscuro: true };
Object.assign(PX_MOMENTOS.talento_rol, { sinArte: true, tema: 'claro' });
Object.assign(PX_MOMENTOS.talento_clima, { tema: 'claro' });
Object.assign(PX_MOMENTOS.sst, { sinArte: true, tema: 'claro' });
Object.assign(PX_MOMENTOS.ciberseguridad, { tema: 'oscuro', arte: 'red' });
Object.assign(PX_MOMENTOS.equipo_roles, { sinArte: true });
Object.assign(PX_MOMENTOS.informacion, { sinArte: true });
Object.assign(PX_MOMENTOS.pqr, { sinArte: true });
PX_MOMENTOS.perfil = { n: '03', f: 'empresa', lab: 'Empresa', tema: 'claro', sinArte: true };

/* ── Utilidades ────────────────────────────────────────────── */
const XP_NIVELES = ['Conciencia', 'Operativo', 'Avanzado', 'Experto'];
function xpMedidor(level) {
  const i = XP_NIVELES.indexOf(level);
  return `<span class="xp-meter" aria-label="Nivel ${level}">${XP_NIVELES.map((n, k) => `<i class="${k <= i ? 'on' : ''}" title="${n}"></i>`).join('')}</span>`;
}
function xpTabs(grupo, items, activo) {
  return `<div class="xp-tabs" role="tablist">${items.map(([k, t, extra]) => `
    <button type="button" role="tab" aria-selected="${k === activo}" class="xp-tab${k === activo ? ' on' : ''}" data-k="${k}" onclick="xpIrTab('${grupo}','${k}')">${t}${extra !== undefined ? `<b>${extra}</b>` : ''}</button>`).join('')}</div>`;
}
function xpIrTab(grupo, k) {
  document.querySelectorAll(`[data-xp-grupo="${grupo}"]`).forEach(p => { p.hidden = p.dataset.k !== k; });
  document.querySelectorAll(`.xp-tabs .xp-tab`).forEach(b => {
    if (!b.closest(`[data-xp-tabs="${grupo}"]`)) return;
    const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
  });
}

/* ═══════════ MI ROL: identidad y pertenencia ═══════════ */
let _rolFiltro = 'todas';
renderMiRol = function () {
  const u = currentUser;
  const t = T.get();
  const c = cargoDe(u.id);
  const roles = t.roles[u.id] || [];
  const acuse = t.acuse[u.id];
  const misAjustes = t.ajustes.filter(a => a.userId === u.id);
  const hab = c ? c.habilidades : [];
  const cuenta = n => hab.filter(s => s.level === n).length;

  const identidad = c ? `
    <section class="rol-id">
      <div class="rol-avatar" aria-hidden="true">${initials(u.name)}</div>
      <div class="rol-main">
        <span class="rol-kicker">Mi cargo${c.confirmado ? '' : ' · <em>por confirmar con Talento</em>'}</span>
        <h2>${c.cargo}</h2>
        <div class="rol-chips"><span>${c.office}</span><span>${c.nivel}</span><span>${c.area}</span>${c.requisito ? `<span>Requisito legal: ${c.requisito}</span>` : ''}</div>
        <div class="rol-acts">
          <button class="btn btn-outline btn-sm" onclick="descargarTarjeta()">Descargar tarjeta</button>
          <button class="btn btn-outline btn-sm" onclick="abrirAjuste()">Proponer un ajuste</button>
        </div>
      </div>
      <div class="rol-linea" aria-label="Línea de reporte">
        <div class="rol-n"><i></i><span><small>Escala a</small>${c.escala}</span></div>
        <div class="rol-n"><i></i><span><small>Jefe inmediato</small>${c.jefe}${c.jefePorConfirmar ? ' <em>(por confirmar)</em>' : ''}</span></div>
        <div class="rol-n yo"><i></i><span><small>Tú</small>${esc(u.name.split(' ')[0])}</span></div>
      </div>
    </section>` : `
    <section class="rol-id vacio">
      <div class="rol-avatar" aria-hidden="true">${initials(u.name)}</div>
      <div class="rol-main"><span class="rol-kicker">Mi cargo</span><h2>Tu tarjeta de rol se está terminando con Talento</h2>
        <p>Mientras tanto puedes proponer lo que debería incluir.</p>
        <div class="rol-acts"><button class="btn btn-outline btn-sm" onclick="abrirAjuste()">Proponer un ajuste</button></div></div>
    </section>`;

  const habilidades = c ? `
    <div class="rol-filtros" role="group" aria-label="Filtrar por nivel">
      ${[['todas', 'Todas', hab.length], ...XP_NIVELES.slice().reverse().map(n => [n, n, cuenta(n)])].filter(x => x[2]).map(([k, n, k2]) =>
        `<button type="button" class="${_rolFiltro === k ? 'on' : ''}" onclick="rolFiltrar('${k}')">${n} <b>${k2}</b></button>`).join('')}
      <span class="rol-escala">Escala: ${XP_NIVELES.join(' → ')}</span>
    </div>
    <div class="rol-skills">
      ${hab.map(s => `
        <div class="rol-skill${_rolFiltro === 'todas' || _rolFiltro === s.level ? '' : ' fuera'}" data-level="${s.level}">
          <span class="rol-skill-n">${s.name}${s.esp ? '<em>Específica del cargo</em>' : ''}</span>
          ${xpMedidor(s.level)}<span class="rol-skill-l">${s.level}</span>
        </div>`).join('')}
    </div>` : '<p class="xp-vacio">Las habilidades aparecerán cuando tu tarjeta de rol esté lista.</p>';

  const rolesHtml = `
    <div class="rol-slots" aria-label="${roles.length} de ${TALENTO_CONFIG.maxRoles} roles">
      ${Array.from({ length: TALENTO_CONFIG.maxRoles }, (_, i) => `<i class="${i < roles.length ? 'on' : ''}"></i>`).join('')}
      <span>${roles.length} de ${TALENTO_CONFIG.maxRoles} roles asignados</span>
    </div>
    ${roles.length ? `<div class="rol-roles">${roles.map(r => { const tr = TIPOS_ROL.find(x => x.t === r); return `
      <div class="rol-role"><b>${esc(r)}</b>${tr ? `<p>${tr.d}</p><small>Se formaliza en: ${tr.f}</small>` : '<small>Designación escrita</small>'}</div>`; }).join('')}</div>`
      : '<p class="xp-vacio">Aún no tienes roles adicionales asignados por escrito.</p>'}
    <p class="rol-nota">El cargo es estable; el rol se asigna por escrito, tiene inicio y fin, y se evalúa.</p>`;

  const acuseHtml = `
    <div class="rol-acuse ${acuse ? 'ok' : ''}">
      ${acuse ? `<div class="rol-acuse-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.2 3.2L17 9"/></svg><span>Confirmaste la lectura de tu rol el <b>${fmtDate(acuse)}</b>.</span></div>`
        : `<p>Leí y entiendo mi rol. El acuse queda con fecha como evidencia del SGI.</p><button class="btn btn-primary btn-sm" onclick="confirmarAcuse()">Confirmar lectura</button>`}
    </div>
    ${misAjustes.length ? `<div class="rol-ajustes"><h3>Mis ajustes propuestos</h3>${misAjustes.map(a => `
      <div class="rol-ajuste"><span class="rol-dot ${a.status === 'revisado' ? 'ok' : ''}"></span><div><p>${esc(a.text)}</p><small>${fmtDate(a.date)} · ${a.status === 'revisado' ? 'Revisado por Talento' : 'Enviado a Talento'}</small></div></div>`).join('')}</div>` : ''}`;

  return `
    <div class="page-title">Mi rol</div>
    <div class="page-subtitle">Qué se espera de mi cargo, qué habilidades necesito y qué roles asumo.</div>
    ${identidad}
    <div data-xp-tabs="rol">${xpTabs('rol', [['hab', 'Habilidades', hab.length], ['roles', 'Mis roles', `${roles.length}/${TALENTO_CONFIG.maxRoles}`], ['acuse', 'Acuse y ajustes', acuse ? '✓' : '1']], 'hab')}</div>
    <section class="xp-panel" data-xp-grupo="rol" data-k="hab">${habilidades}</section>
    <section class="xp-panel" data-xp-grupo="rol" data-k="roles" hidden>${rolesHtml}</section>
    <section class="xp-panel" data-xp-grupo="rol" data-k="acuse" hidden>${acuseHtml}</section>`;
};
function rolFiltrar(k) {
  _rolFiltro = k;
  document.querySelectorAll('.rol-skill').forEach(s => s.classList.toggle('fuera', !(k === 'todas' || s.dataset.level === k)));
  document.querySelectorAll('.rol-filtros button').forEach(b => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`)));
}

/* ═══════════ EQUIPO Y ROLES: personas y conexiones ═══════════ */
let _eqSel = null, _eqOffice = 'todos';
renderEquipo = function () {
  const activos = Users.all().filter(u => u.active);
  const t = T.get();
  const officeDe = u => { const c = cargoDe(u.id); return c ? (c.office.startsWith('Front') ? 'front' : 'back') : 'sin'; };
  const n = activos.length, cx = 210, cy = 200, R = 150;
  const nodos = activos.map((u, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { u, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, of: officeDe(u) };
  });
  const svg = `
    <svg class="eq-mapa" viewBox="0 0 420 400" role="group" aria-label="Mapa del equipo: ${n} colaboradores activos">
      ${nodos.map(p => `<line class="eq-l of-${p.of}" x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}"/>`).join('')}
      <circle cx="${cx}" cy="${cy}" r="34" class="eq-centro"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" class="eq-centro-t">${n}</text>
      ${nodos.map(p => `
        <g class="eq-nodo of-${p.of}${_eqSel === p.u.id ? ' sel' : ''}" tabindex="0" role="button" aria-label="${esc(p.u.name)}" data-id="${p.u.id}"
           onclick="eqElegir(${p.u.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();eqElegir(${p.u.id})}">
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="13"/>
          <text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle">${initials(p.u.name)}</text>
        </g>`).join('')}
    </svg>`;
  const ficha = _eqSel ? eqFicha(Users.find(_eqSel), t) : eqFichaVacia(nodos.some(p => p.of === 'sin'));
  const porCargo = {};
  activos.forEach(u => { const c = cargoDe(u.id); const k = c ? c.key : '_sin'; (porCargo[k] = porCargo[k] || []).push(u); });
  const grupo = office => Object.entries(CARGOS).filter(([, c]) => c.office.startsWith(office)).map(([k, c]) => `
    <details class="eq-cargo">
      <summary><span>${c.cargo}</span><em>${c.nivel}</em><b>${(porCargo[k] || []).length}</b></summary>
      <div class="eq-personas">${(porCargo[k] || []).map(p => `<button type="button" onclick="eqElegir(${p.id})">${initials(p.name)}<span>${esc(p.name)}</span></button>`).join('') || '<small>Sin personas asignadas hoy</small>'}</div>
    </details>`).join('');

  return `
    <div class="page-title">Equipo y roles</div>
    <div class="page-subtitle">Quién es quién, qué rol asume cada persona y a quién acudir.</div>
    <section class="eq-explorar">
      <div class="eq-filtros" role="group" aria-label="Resaltar">
        ${[['todos', 'Todo el equipo'], ['front', 'Front office'], ['back', 'Back office']].map(([k, l]) => `<button type="button" class="${_eqOffice === k ? 'on' : ''}" onclick="eqOffice('${k}')">${l}</button>`).join('')}
      </div>
      <div class="eq-grid">
        <div class="eq-mapa-wrap" data-office="${_eqOffice}">${svg}</div>
        <div id="eq-ficha">${ficha}</div>
      </div>
    </section>
    <div data-xp-tabs="eq">${xpTabs('eq', [['cargos', 'Cargos y personas'], ['roles', 'Roles que se asumen', TIPOS_ROL.length], ['acudo', '¿A quién acudo?', A_QUIEN_ACUDO.length]], 'cargos')}</div>
    <section class="xp-panel" data-xp-grupo="eq" data-k="cargos">
      <div class="eq-cols">
        <div><h3 class="xp-h3">Front office</h3>${grupo('Front')}</div>
        <div><h3 class="xp-h3">Back office</h3>${grupo('Back')}
          ${porCargo._sin ? `<details class="eq-cargo"><summary><span>Perfil en construcción</span><em></em><b>${porCargo._sin.length}</b></summary><div class="eq-personas">${porCargo._sin.map(p => `<button type="button" onclick="eqElegir(${p.id})">${initials(p.name)}<span>${esc(p.name)}</span></button>`).join('')}</div></details>` : ''}
        </div>
      </div>
    </section>
    <section class="xp-panel" data-xp-grupo="eq" data-k="roles" hidden>
      <div class="eq-roles">${TIPOS_ROL.map((r, i) => `
        <details class="eq-rol"><summary><em>${String(i + 1).padStart(2, '0')}</em><span>${r.t}</span></summary><p>${r.d}</p><small>Se formaliza en: ${r.f}</small></details>`).join('')}</div>
    </section>
    <section class="xp-panel" data-xp-grupo="eq" data-k="acudo" hidden>
      <div class="eq-acudo">${A_QUIEN_ACUDO.map(a => `
        <div class="eq-acudo-r"><span class="eq-q">${a.t}</span><span class="eq-a"><small>Responde</small>${a.r}</span><span class="eq-tt"><small>Tiempo</small>${a.tr}</span></div>`).join('')}</div>
    </section>`;
};
function eqFichaVacia(conSin) {
  return `
    <div class="eq-ficha vacia">
      <h3>Explora el equipo</h3>
      <p>Cada punto es una persona del equipo activo. Toca uno para ver su cargo, sus roles y cómo contactarla.</p>
      <ul class="eq-ley"><li><i class="of-front"></i>Front office</li><li><i class="of-back"></i>Back office</li>${conSin ? '<li><i class="of-sin"></i>Perfil en construcción</li>' : ''}</ul>
    </div>`;
}
function eqFicha(u, t) {
  if (!u) return '';
  const c = cargoDe(u.id);
  const roles = t.roles[u.id] || [];
  return `
    <div class="eq-ficha">
      <div class="eq-ficha-top"><span class="eq-av">${initials(u.name)}</span><div><h3>${esc(u.name)}</h3><p>${c ? c.cargo : esc(u.cargo || 'Perfil en construcción')}</p></div></div>
      <dl>
        ${c ? `<div><dt>Office</dt><dd>${c.office}</dd></div><div><dt>Nivel</dt><dd>${c.nivel}</dd></div><div><dt>Área</dt><dd>${c.area}</dd></div>` : ''}
        <div><dt>Roles asignados</dt><dd>${roles.length ? roles.map(r => esc(r)).join(' · ') : 'Sin roles adicionales por escrito'}</dd></div>
        <div><dt>Correo</dt><dd><a href="mailto:${esc(u.email)}">${esc(u.email)}</a></dd></div>
      </dl>
      <button type="button" class="eq-cerrar" onclick="eqElegir(null)">Ver todo el equipo</button>
    </div>`;
}
function eqElegir(id) {
  _eqSel = id;
  document.querySelectorAll('.eq-nodo').forEach(g => g.classList.toggle('sel', +g.dataset.id === id));
  const box = document.getElementById('eq-ficha');
  if (!box) return;
  box.innerHTML = id ? eqFicha(Users.find(id), T.get()) : eqFichaVacia(!!document.querySelector('.eq-nodo.of-sin'));
  const f = box.firstElementChild; if (f) { f.classList.remove('xp-in'); void f.offsetWidth; f.classList.add('xp-in'); }
  if (id && window.innerWidth < 900) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function eqOffice(k) {
  _eqOffice = k;
  const w = document.querySelector('.eq-mapa-wrap'); if (w) w.dataset.office = k;
  document.querySelectorAll('.eq-filtros button').forEach(b => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`)));
}

/* ═══════════ SST: módulos como espacios para explorar ═══════════ */
const XP_GLIFOS = [
  '<circle cx="24" cy="24" r="14"/><circle cx="24" cy="24" r="5" class="f"/>',
  '<path d="M10 38 L24 10 L38 38 Z"/>',
  '<path d="M24 8v32M8 24h32M13 13l22 22M35 13L13 35"/>',
  '<ellipse cx="24" cy="12" rx="12" ry="4"/><path d="M12 12v22a12 4 0 0 0 24 0V12"/>',
  '<rect x="10" y="10" width="20" height="20"/><rect x="18" y="18" width="20" height="20"/>',
  '<ellipse cx="24" cy="24" rx="16" ry="8"/><ellipse cx="24" cy="24" rx="6" ry="3"/>',
  '<circle cx="12" cy="36" r="4" class="f"/><path d="M15 33C20 14 32 10 38 12"/>',
  '<path d="M8 30a16 16 0 0 1 32 0"/><path d="M16 30a8 8 0 0 1 16 0"/>'
];
let _sstAbierto = null, _sstPaso = 0;
renderSST = function () {
  const modules = DB.get('sst').modules;
  const prog = Progress.get(currentUser.id);
  const hecho = m => (prog.sst || {})[m.id] === 100;
  const total = modules.length, listos = modules.filter(hecho).length;
  const pct = Progress.pct(currentUser.id, 'sst', modules);
  const siguiente = modules.find(m => !hecho(m));
  if (_sstAbierto) { const m = modules.find(x => x.id === _sstAbierto); if (m) return sstGuia(m, hecho(m), modules); }
  const C = 2 * Math.PI * 34;
  return `
    <div class="page-title">Seguridad y Salud en el Trabajo</div>
    <div class="page-subtitle">Completa todos los módulos de capacitación SST. Es obligatorio para todos los colaboradores.</div>
    <section class="sst-top">
      <div class="sst-ring" aria-label="${pct}% completado">
        <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - pct / 100)}"/></svg>
        <b>${pct}<small>%</small></b>
      </div>
      <div class="sst-top-t">
        <span class="xp-kicker">Tu recorrido</span>
        <h2>${listos === total ? 'Completaste todos los módulos.' : `${listos} de ${total} módulos completados`}</h2>
        <p>${listos === total ? 'Puedes repasar cualquier módulo cuando quieras.' : 'Pasa el cursor por un módulo para ver qué aprenderás. Cada uno es un recorrido corto, paso a paso.'}</p>
      </div>
      ${siguiente ? `<button class="btn btn-primary" onclick="sstAbrir(${siguiente.id})">${listos ? 'Continúa aprendiendo' : 'Empieza por aquí'}: ${siguiente.title}</button>` : ''}
    </section>
    <section class="sst-mapa">
      ${modules.map((m, i) => {
        const ok = hecho(m);
        return `
        <button type="button" class="sst-mod${ok ? ' ok' : ''}" onclick="sstAbrir(${m.id})" aria-label="${m.title}. ${ok ? 'Completado' : 'Por iniciar'}. ${m.duration}">
          <span class="sst-n">${String(i + 1).padStart(2, '0')}</span>
          <svg class="sst-g" viewBox="0 0 48 48" aria-hidden="true">${XP_GLIFOS[i % XP_GLIFOS.length]}</svg>
          <span class="sst-t">${m.title}</span>
          <span class="sst-meta"><span>${m.duration}</span><span class="sst-st">${ok ? 'Completado' : 'Por iniciar'}</span></span>
          <span class="sst-rev">
            <small>Aprenderás</small>
            <span>${m.desc}</span>
            <small>Contenido</small>
            <span>${m.tips.length} buenas prácticas · ${m.duration}</span>
            <em>${ok ? 'Repasa este módulo' : 'Inicia tu módulo'} →</em>
          </span>
          ${docDe('sst', m.id) ? '<span class="doc-tag">📄 Documento</span>' : ''}
        </button>`;
      }).join('')}
    </section>`;
};
function sstGuia(m, ok, modules, kind = 'sst') {
  const pasos = [['intro', 'Introducción'], ...m.tips.map((t, i) => ['tip', `Práctica ${i + 1}`, t]), ['cierre', 'Cierre']];
  const p = Math.min(_sstPaso, pasos.length - 1);
  const [tipo, , texto] = pasos[p];
  const idx = modules.findIndex(x => x.id === m.id);
  let cuerpo = '';
  if (tipo === 'intro') cuerpo = `<span class="xp-kicker">Qué aprenderás</span><h3>${m.desc}</h3><p>Duración estimada: <b>${m.duration}</b>. Recorrerás ${m.tips.length} buenas prácticas, una por paso.</p>${docBloque(kind, m)}`;
  if (tipo === 'tip') cuerpo = `<span class="xp-kicker">Buena práctica ${p} de ${m.tips.length}</span><h3>${texto}</h3>`;
  if (tipo === 'cierre') cuerpo = ok
    ? `<span class="xp-kicker">Módulo completado</span><h3>Ya completaste este módulo.</h3><p>Puedes repasarlo cuando quieras.</p>`
    : `<span class="xp-kicker">Último paso</span><h3>Marca el módulo como completado para registrar tu avance.</h3><p>Quedarás registrado como participante en el programa de Seguridad y Salud en el Trabajo.</p>`;
  return `
    <div class="page-title">${m.title}</div>
    <div class="page-subtitle">Módulo ${String(idx + 1).padStart(2, '0')} de ${modules.length} · Seguridad y Salud en el Trabajo</div>
    <section class="sst-guia">
      <div class="sst-guia-top"><button type="button" class="xp-volver" onclick="sstCerrar()">← Volver a los módulos</button>${docBoton(kind, m)}</div>
      <ol class="sst-pasos" aria-label="Pasos del módulo">
        ${pasos.map(([, n], i) => `<li class="${i < p ? 'hecho' : i === p ? 'aqui' : ''}"><button type="button" onclick="sstIr(${i})" ${i === p ? 'aria-current="step"' : ''}><i></i><span>${n}</span></button></li>`).join('')}
      </ol>
      <div class="sst-paso">
        <svg class="sst-g grande" viewBox="0 0 48 48" aria-hidden="true">${XP_GLIFOS[idx % XP_GLIFOS.length]}</svg>
        <div class="sst-paso-t">${cuerpo}</div>
      </div>
      <div class="sst-nav">
        ${p > 0 ? `<button class="btn btn-outline" onclick="sstIr(${p - 1})">Anterior</button>` : '<span></span>'}
        <span class="sst-cuenta">Paso ${p + 1} de ${pasos.length}</span>
        ${p < pasos.length - 1 ? `<button class="btn btn-primary" onclick="sstIr(${p + 1})">Continuar</button>`
          : ok ? `<button class="btn btn-primary" onclick="sstCerrar()">Volver a los módulos</button>`
          : `<button class="btn btn-primary" onclick="sstCompletar(${m.id})">Marcar como completado</button>`}
      </div>
    </section>`;
}
function sstAbrir(id) { _sstAbierto = id; _sstPaso = 0; navigate('sst'); }
function sstIr(i) { _sstPaso = i; navigate('sst'); }
function sstCerrar() { _sstAbierto = null; _sstPaso = 0; navigate('sst'); }
function sstCompletar(id) { _sstAbierto = null; _sstPaso = 0; completeModule('sst', id); }
// Al salir de SST por el menú, el módulo abierto se cierra
const _xpNav = navigate;
navigate = function (view) {
  if (view !== 'sst') { _sstAbierto = null; _sstPaso = 0; }
  _xpNav(view);
};

/* ═══════════ PQR: comunicación y respuesta ═══════════ */
const PQR_TIPOS = [
  ['peticion', 'Petición', 'Pides información, un documento o algo que necesitas.', '<path d="M8 36V12h26v18H16z"/><path d="M15 19h12M15 24h8"/>'],
  ['queja', 'Queja', 'Expresas una inconformidad con el trato o la conducta de alguien.', '<circle cx="24" cy="24" r="14"/><path d="M18 30c3-3 9-3 12 0"/>'],
  ['reclamo', 'Reclamo', 'Señalas que un servicio o proceso no se prestó como debía.', '<path d="M24 8L40 36H8z"/><path d="M24 20v7"/><circle cx="24" cy="31" r="1.4" class="f"/>'],
  ['sugerencia', 'Sugerencia', 'Propones una idea para mejorar algo en Háptica.', '<circle cx="24" cy="20" r="10"/><path d="M20 34h8M21 38h6"/>']
];
let _pqrPaso = 0;
renderPQR = function () {
  const mis = PQR.forUser(currentUser.id).slice().sort((a, b) => b.date.localeCompare(a.date));
  _pqrPaso = 0;
  return `
    <div class="page-title">PQR</div>
    <div class="page-subtitle">Peticiones, quejas, reclamos y sugerencias. Puedes enviarla de forma anónima si lo prefieres.</div>
    <div class="pqr-grid">
      <section class="pqr-flow" aria-label="Nueva PQR">
        <ol class="pqr-pasos">${['Qué quieres reportar', 'Cuéntanos', 'Envía'].map((n, i) => `<li data-i="${i}" class="${i === 0 ? 'aqui' : ''}"><i>${i + 1}</i><span>${n}</span></li>`).join('')}</ol>
        <div class="pqr-paso" data-i="0">
          <div class="pqr-tipos" role="radiogroup" aria-label="Tipo de PQR">
            ${PQR_TIPOS.map(([k, n, d, g], i) => `
              <button type="button" role="radio" aria-checked="${i === 0}" class="pqr-tipo${i === 0 ? ' on' : ''}" data-k="${k}" onclick="pqrTipo('${k}')">
                <svg viewBox="0 0 48 48" aria-hidden="true">${g}</svg><b>${n}</b><span>${d}</span>
              </button>`).join('')}
          </div>
          <select id="pqr-type" class="px-sr" tabindex="-1" aria-hidden="true">${PQR_TIPOS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select>
          <div class="pqr-nav"><span></span><button class="btn btn-primary" onclick="pqrIr(1)">Continuar</button></div>
        </div>
        <div class="pqr-paso" data-i="1" hidden>
          <div class="form-group"><label for="pqr-subject">Asunto *</label><input type="text" id="pqr-subject" placeholder="En pocas palabras, ¿de qué se trata?" maxlength="120"></div>
          <div class="form-group"><label for="pqr-body">Descripción *</label><textarea id="pqr-body" placeholder="Describe tu petición, queja, reclamo o sugerencia con el mayor detalle posible..."></textarea></div>
          <div class="pqr-nav"><button class="btn btn-outline" onclick="pqrIr(0)">Regresar</button><button class="btn btn-primary" onclick="pqrIr(2)">Continuar</button></div>
        </div>
        <div class="pqr-paso" data-i="2" hidden>
          <div id="anon-toggle" class="anonymous-toggle" onclick="if(event.target.id!=='pqr-anon'){const c=document.getElementById('pqr-anon');c.checked=!c.checked;} toggleAnon(); pqrResumen()">
            <div class="checkbox-label">
              <input type="checkbox" id="pqr-anon" onclick="event.stopPropagation(); toggleAnon(); pqrResumen()">
              <div><div class="font-semibold">Enviar de forma anónima</div><div class="text-sm text-muted">Tu identidad no será revelada al equipo administrativo. Las PQR anónimas no aparecen en tu historial.</div></div>
            </div>
          </div>
          <div id="pqr-resumen" class="pqr-resumen"></div>
          <div class="pqr-nav"><button class="btn btn-outline" onclick="pqrIr(1)">Regresar</button><button class="btn btn-primary" onclick="submitPQR()">Enviar PQR</button></div>
        </div>
      </section>
      <aside class="pqr-mias" aria-label="Mis PQR">
        <h3 class="xp-h3">Mis PQR <b>${mis.length}</b></h3>
        ${mis.length ? `<ol class="pqr-linea">${mis.map(p => `
          <li class="st-${p.status}"><i></i><div><span class="pqr-tag">${pqrTypeName(p.type)}</span><b>${esc(p.subject)}</b><small>${fmtDate(p.date)}</small></div>${statusBadge(p.status)}</li>`).join('')}</ol>`
          : '<div class="xp-vacio">Aún no tienes PQR con tu nombre. Las anónimas no aparecen aquí.</div>'}
      </aside>
    </div>`;
};
function pqrTipo(k) {
  document.getElementById('pqr-type').value = k;
  document.querySelectorAll('.pqr-tipo').forEach(b => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
}
function pqrIr(i) {
  if (i === 2) {
    const s = document.getElementById('pqr-subject'), b = document.getElementById('pqr-body');
    const falta = [!s.value.trim() && s, !b.value.trim() && b].filter(Boolean);
    document.querySelectorAll('.pqr-paso .px-msg').forEach(x => x.remove());
    document.querySelectorAll('.pqr-paso .form-group').forEach(g => g.classList.remove('px-err'));
    if (falta.length) {
      falta.forEach(f => { const g = f.closest('.form-group'); g.classList.add('px-err'); g.insertAdjacentHTML('beforeend', `<div class="px-msg" role="alert">Completa ${f.id === 'pqr-subject' ? 'el asunto' : 'la descripción'} para continuar.</div>`); });
      falta[0].focus();
      return;
    }
    pqrResumen();
  }
  _pqrPaso = i;
  document.querySelectorAll('.pqr-paso').forEach(p => { p.hidden = +p.dataset.i !== i; });
  document.querySelectorAll('.pqr-pasos li').forEach(l => { const k = +l.dataset.i; l.classList.toggle('aqui', k === i); l.classList.toggle('hecho', k < i); });
  const f = document.querySelector(`.pqr-paso[data-i="${i}"] input:not([type=checkbox]), .pqr-paso[data-i="${i}"] textarea, .pqr-paso[data-i="${i}"] .pqr-tipo.on`);
  if (f) f.focus();
}
function pqrResumen() {
  const r = document.getElementById('pqr-resumen'); if (!r) return;
  const k = document.getElementById('pqr-type').value;
  const anon = document.getElementById('pqr-anon').checked;
  r.innerHTML = `<small>Vas a enviar</small><b>${PQR_TIPOS.find(x => x[0] === k)[1]} · ${esc(document.getElementById('pqr-subject').value.trim())}</b><span>${anon ? 'De forma anónima' : `Con tu nombre: ${esc(currentUser.name)}`}</span>`;
}

/* ═══════════ INFORMACIÓN CORPORATIVA: conocimiento institucional ═══════════ */
// Agrupación de los documentos que ya existen en PULSO, por tipo de contenido
const INFO_CATS = [
  ['todo', 'Todo', null],
  ['legal', 'Legal y tributario', ['RUT Empresarial', 'Cámara de Comercio']],
  ['normas', 'Normas internas', ['Reglamento Interno', 'Manual de Convivencia']],
  ['politicas', 'Políticas', ['Política de Privacidad', 'Política SST']],
  ['estrategia', 'Estrategia y estructura', ['Organigrama 2026', 'Plan Estratégico']]
];
const INFO_GLIFO = {
  legal: '<rect x="12" y="8" width="24" height="32"/><path d="M17 16h14M17 22h14M17 28h8"/><circle cx="31" cy="33" r="4" class="f"/>',
  normas: '<path d="M10 12h12v26H10zM26 12h12v26H26z"/><rect x="26" y="12" width="12" height="7" class="f"/>',
  politicas: '<path d="M24 8l14 6v10c0 9-6 14-14 16-8-2-14-7-14-16V14z"/><path d="M18 24l4 4 8-8" class="c"/>',
  estrategia: '<circle cx="24" cy="12" r="5" class="f"/><circle cx="12" cy="36" r="5"/><circle cx="36" cy="36" r="5"/><path d="M24 17v8M24 25L12 31M24 25l12 6"/>',
  otros: '<rect x="12" y="10" width="24" height="28"/>'
};
let _infoCat = 'todo';
function infoCatDe(nombre) { const c = INFO_CATS.find(([k, , l]) => l && l.includes(nombre)); return c ? c[0] : 'otros'; }
renderInformacion = function () {
  const docs = DB.get('documents');
  const cats = INFO_CATS.filter(([k, , l]) => k === 'todo' || docs.some(d => l.includes(d.name)));
  const otros = docs.filter(d => infoCatDe(d.name) === 'otros');
  if (otros.length) cats.push(['otros', 'Otros documentos', otros.map(d => d.name)]);
  const n = k => k === 'todo' ? docs.length : docs.filter(d => infoCatDe(d.name) === k).length;
  return `
    <div class="page-title">Información corporativa</div>
    <div class="page-subtitle">Documentos oficiales de la empresa disponibles para todos los colaboradores.</div>
    <section class="info-wrap">
      <nav class="info-cats" aria-label="Categorías">
        ${cats.map(([k, l]) => `<button type="button" data-cat="${k}" class="${_infoCat === k ? 'on' : ''}" onclick="infoCat('${k}')">
          ${k === 'todo' ? '' : `<svg viewBox="0 0 48 48" aria-hidden="true">${INFO_GLIFO[k]}</svg>`}<span>${l}</span><b>${n(k)}</b></button>`).join('')}
      </nav>
      <div class="info-docs">
        ${docs.map(d => { const k = infoCatDe(d.name); return `
          <button type="button" class="info-doc${_infoCat === 'todo' || _infoCat === k ? '' : ' fuera'}" data-cat="${k}" onclick="downloadDoc('${d.name.replace(/'/g, "\\'")}')">
            <svg viewBox="0 0 48 48" aria-hidden="true">${INFO_GLIFO[k]}</svg>
            <span class="info-doc-cat">${(cats.find(c => c[0] === k) || [, 'Documento'])[1]}</span>
            <b>${d.name}</b>
            <span class="info-doc-rev">${d.desc}</span>
            <span class="info-doc-cta">Consultar · ${d.type}</span>
          </button>`; }).join('')}
      </div>
    </section>`;
};
function infoCat(k) {
  _infoCat = k;
  document.querySelectorAll('.info-cats button').forEach(b => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${k}'`)));
  document.querySelectorAll('.info-doc').forEach(d => d.classList.toggle('fuera', !(k === 'todo' || d.dataset.cat === k)));
}

/* ═══════════ MI PERFIL: autogestión personal ═══════════ */
renderPerfil = function () {
  const u = currentUser;
  const allReqs = [
    ...Certificates.forUser(u.id).map(c => ({ type: 'Certificado', desc: certTypeName(c.type), date: c.date, status: c.status })),
    ...Requests.forUser(u.id).map(r => ({ type: reqTypeName(r.type), desc: r.description || r.destination, date: r.date, status: r.status })),
    ...Absences.forUser(u.id).map(a => ({ type: 'Ausencia', desc: absTypeName(a.type), date: a.date, status: a.status })),
    ...CajaMenor.forUser(u.id).map(x => ({ type: 'Caja Menor', desc: `${x.codigoProyecto} · ${fmtCOP(x.total)}`, date: x.date, status: x.status }))
  ].sort((a, b) => b.date.localeCompare(a.date));
  const bloques = [
    ['Información personal', [['Nombre completo', u.name], ['Cédula', u.cedula], ['Pasaporte', u.pasaporte], ['Correo corporativo', u.email], ['Correo personal', u.correoPersonal], ['Cargo', u.cargo], ['Fecha de nacimiento', u.birthday ? fmtDate(u.birthday) : ''], ['Celular', u.phone], ['Dirección', u.direccion]]],
    ['Seguridad social', [['EPS', u.eps], ['Fondo de pensiones', u.fondoPensiones], ['Cesantías', u.fondoCesantias]]],
    ['Contacto de emergencia', [['Nombre de contacto', u.nombreContacto], ['Número de contacto', u.numeroContacto]]]
  ];
  const campos = bloques.flatMap(b => b[1]);
  const llenos = campos.filter(([, v]) => v).length;
  const pct = Math.round(llenos / campos.length * 100);
  const profileDocs = [
    { key: 'doc_cedula', label: 'Cédula de Ciudadanía', g: '<rect x="8" y="12" width="32" height="24"/><circle cx="18" cy="24" r="4"/><path d="M26 21h8M26 27h6"/>' },
    { key: 'doc_pasaporte', label: 'Pasaporte', g: '<rect x="12" y="8" width="24" height="32"/><circle cx="24" cy="22" r="6"/>' },
    { key: 'doc_hoja_vida', label: 'Hoja de Vida', g: '<rect x="12" y="8" width="24" height="32"/><path d="M17 16h14M17 22h14M17 28h8"/>' }
  ];
  const docsListos = profileDocs.filter(d => u[d.key]).length;
  const C = 2 * Math.PI * 26;
  const sst = Progress.pct(u.id, 'sst', DB.get('sst').modules), cyb = Progress.pct(u.id, 'cyber', DB.get('cyber').modules);
  return `
    <div class="page-title">Mi perfil</div>
    <div class="page-subtitle">Tu información en Háptica: consúltala y mantenla al día.</div>
    <section class="pf-top">
      <span class="pf-av">${initials(u.name)}</span>
      <div class="pf-id"><h2>${esc(u.name)}</h2><p>${esc(u.cargo || '')}</p><span class="role-badge role-${u.role}">${roleLabel(u.role)}</span></div>
      <div class="pf-estado">
        <div class="pf-ring"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" class="bg"/><circle cx="30" cy="30" r="26" class="fg" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - pct / 100)}"/></svg><b>${pct}%</b></div>
        <div><b>${llenos} de ${campos.length} datos completos</b><span>${docsListos} de ${profileDocs.length} documentos adjuntos</span></div>
        <button class="btn btn-primary btn-sm" onclick="editPersonalData()">Actualizar mis datos</button>
      </div>
    </section>
    <div class="pf-cuerpo">
      <nav class="tabs pf-nav" id="profile-tabs" aria-label="Secciones del perfil">
        <div class="tab active" onclick="switchTab('profile','datos',this)">Datos personales<b>${llenos}/${campos.length}</b></div>
        <div class="tab" onclick="switchTab('profile','documentos',this)">Documentos<b>${docsListos}/${profileDocs.length}</b></div>
        <div class="tab" onclick="switchTab('profile','formacion',this)">SGI-Formación<b>${Math.round((sst + cyb) / 2)}%</b></div>
        <div class="tab" onclick="switchTab('profile','historial',this)">Historial<b>${allReqs.length}</b></div>
      </nav>
      <div class="pf-paneles">
        <div id="profile-tab-datos" class="pf-panel">
          ${bloques.map(([t, fs]) => `
            <section class="pf-bloque">
              <header><h3>${t}</h3><span>${fs.filter(([, v]) => v).length}/${fs.length}</span><button class="pf-edit" onclick="editPersonalData()">Editar</button></header>
              <dl>${fs.map(([k, v]) => `<div class="${v ? '' : 'falta'}"><dt>${k}</dt><dd>${v ? esc(String(v)) : 'Por completar'}</dd></div>`).join('')}</dl>
            </section>`).join('')}
        </div>
        <div id="profile-tab-documentos" class="pf-panel hidden">
          <div class="pf-docs">${profileDocs.map(d => { const s = u[d.key] || null; return `
            <div class="pf-doc ${s ? 'ok' : ''}">
              <svg viewBox="0 0 48 48" aria-hidden="true">${d.g}</svg>
              <b>${d.label}</b>
              <span>${s ? esc(s) : 'Sin adjuntar'}</span>
              <button class="btn ${s ? 'btn-outline' : 'btn-primary'} btn-sm btn-full" onclick="uploadProfileDoc('${d.key}')">${s ? 'Reemplazar' : 'Adjuntar'}</button>
              <input type="file" id="doc-input-${d.key}" class="hidden" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onchange="onProfileDocAttached(this,'${d.key}')">
            </div>`; }).join('')}</div>
        </div>
        <div id="profile-tab-formacion" class="pf-panel hidden">
          ${[['SST', sst, 'sst'], ['Ciberseguridad', cyb, 'ciberseguridad']].map(([n, v, ruta]) => `
            <button type="button" class="pf-form" onclick="navigate('${ruta}')"><span>${n}</span><span class="pf-barra"><i style="width:${v}%"></i></span><b>${v}%</b><em>Ir a ${n} →</em></button>`).join('')}
        </div>
        <div id="profile-tab-historial" class="pf-panel hidden">
          ${allReqs.length ? `<ol class="pf-hist">${allReqs.map(r => `<li><span class="pf-hist-t">${r.type}</span><span>${esc(r.desc || '—')}</span><small>${fmtDate(r.date)}</small>${statusBadge(r.status)}</li>`).join('')}</ol>`
            : '<div class="xp-vacio">Aún no tienes solicitudes en tu historial.</div>'}
        </div>
      </div>
    </div>`;
};

/* ═══════════ CLIMA Y CULTURA: torneos con identidad propia ═══════════ */
const TORNEO_ICONO = {
  'Torneo de fútbol': '⚽', 'Torneo de ping-pong': '🏓', 'Trivia Háptica': '🧠',
  'Torneo de videojuegos': '🎮', 'Reto de movimiento': '🏃', 'Reto de ideas': '💡'
};
let _torneoSel = null;
function xpTorneos() {
  const t = T.get();
  const u = currentUser;
  const mios = Object.entries(t.torneos).filter(([, ids]) => ids.includes(u.id)).map(([k]) => k);
  const sel = TORNEOS.find(x => x[1] === _torneoSel) || null;
  const ficha = sel ? (() => {
    const [k, n, d] = sel; const on = mios.includes(n); const cuantos = (t.torneos[n] || []).length;
    return `<div class="tor-ficha xp-in">
      <span class="tor-emoji grande" aria-hidden="true">${TORNEO_ICONO[n] || '•'}</span>
      <span class="xp-kicker">${k.toLowerCase()}</span><h3>${n}</h3><p>${d}</p>
      <dl><div><dt>Inscritos</dt><dd>${cuantos} ${cuantos === 1 ? 'persona' : 'personas'}</dd></div><div><dt>Fechas</dt><dd>Por definir</dd></div></dl>
      <button class="btn ${on ? 'btn-outline' : 'btn-primary'}" onclick="toggleTorneo('${n}')">${on ? 'Cancelar mi inscripción' : 'Inscribirme'}</button>
      ${on ? '<span class="tor-ok">Estás inscrito ✓</span>' : ''}
    </div>`; })() : `<div class="tor-ficha vacia"><h3>Elige una actividad</h3><p>Toca un torneo o reto para ver de qué se trata e inscribirte. Fechas por definir.</p>
      <span class="tor-mios">${mios.length ? `Estás en ${mios.length}: ${mios.map(m => `${TORNEO_ICONO[m] || ''} ${m}`).join(' · ')}` : 'Aún no te has inscrito en ninguna.'}</span></div>`;
  return `
    <section class="tor">
      <div class="tor-lista" role="list">
        ${TORNEOS.map(([k, n]) => { const on = mios.includes(n); return `
          <button type="button" role="listitem" class="tor-item${on ? ' on' : ''}${_torneoSel === n ? ' sel' : ''}" onclick="torneoVer('${n}')">
            <span class="tor-emoji" aria-hidden="true">${TORNEO_ICONO[n] || '•'}</span>
            <span class="tor-n"><b>${n}</b><small>${k.toLowerCase()}</small></span>
            ${on ? '<span class="tor-check" aria-label="Inscrito">✓</span>' : ''}
          </button>`; }).join('')}
      </div>
      <div id="tor-ficha">${ficha}</div>
    </section>`;
}
function torneoVer(n) { _torneoSel = n; navigate('talento_clima'); }
const _xpClima = renderClima;
renderClima = function () {
  let html = _xpClima();
  if ((typeof _climaTab === 'undefined' || _climaTab === 'torneos' || !['responder', 'mural', 'recon'].includes(_climaTab))) {
    const i = html.indexOf('<div class="tl-hero">');
    const fin = i > -1 ? pxSacarDiv(html, i) : -1;
    if (fin > -1) html = html.slice(0, i) + xpTorneos() + html.slice(fin);
  }
  return html;
};
// Inscribirse o cancelar conserva la actividad abierta
const _xpToggleTorneo = toggleTorneo;
toggleTorneo = function (n) { _torneoSel = n; _xpToggleTorneo(n); };

/* ═══════════ AUSENCIAS: vector de calendario ═══════════ */
PX_ARTE.pausa = () => {
  const x0 = 170, y0 = 46, cw = 24, ch = 20;
  let dias = '';
  for (let f = 0; f < 5; f++) for (let c = 0; c < 7; c++) {
    const n = f * 7 + c;
    const rango = n >= 16 && n <= 19;               // unos días seguidos: la ausencia
    dias += `<rect class="px-float" style="animation-delay:${n * 8}ms" x="${x0 + c * cw + 3}" y="${y0 + 26 + f * ch + 3}" width="${cw - 6}" height="${ch - 6}" fill="${rango ? PX.n : 'none'}" stroke="${rango ? PX.n : PX.v}" stroke-width="${rango ? 0 : 1.2}" opacity="${rango ? 1 : .45}"/>`;
  }
  return `<svg viewBox="0 0 360 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <rect x="${x0}" y="${y0}" width="${cw * 7}" height="${26 + ch * 5 + 6}" fill="#fff" stroke="${PX.v}" stroke-width="2.5"/>
    <rect x="${x0}" y="${y0}" width="${cw * 7}" height="22" fill="${PX.n}"/>
    <path d="M${x0 + 34} ${y0 - 10}v18M${x0 + cw * 7 - 34} ${y0 - 10}v18" stroke="${PX.v}" stroke-width="3" stroke-linecap="round"/>
    ${dias}
  </svg>`;
};

/* ═══════════ MI VOZ: opciones con emoji, como los retos ═══════════ */
const MV_EMOJI = { dia_para_mi: '🌿', manana_foco: '🎯', exploracion: '🔭', cafe_direccion: '☕', otra_linea: '🧭', otro_lugar: '✈️', tarde_libre: '🎉' };
renderMiVoz = function () {
  const u = currentUser;
  const ym = mesActual();
  const reg = MiVoz.vigente(u.id, ym);
  const mesN = nombreMes(ym).split(' ')[0];
  if (reg) {
    const op = MI_VOZ_OPCIONES.find(o => o.id === reg.opcion) || {};
    return `
      <section class="mv2-done" aria-live="polite">
        <span class="mv2-done-emoji" aria-hidden="true">${MV_EMOJI[op.id] || '💬'}</span>
        <div>
          <span class="xp-kicker">Mi voz · ${mesN}</span>
          <h2>Tu voz cuenta. <span>Hemos registrado tu elección de este mes.</span></h2>
          <p>Elegiste <b>${op.n || reg.opcionNombre}</b>. Es una preferencia: nos ayuda a decidir qué beneficios priorizar, no es una aprobación del beneficio. El ${diaApertura()} se abre la elección de ${nombreMes(mesSiguiente(ym)).split(' ')[0]}.</p>
        </div>
      </section>`;
  }
  const sel = MI_VOZ_OPCIONES.find(o => o.id === _miVozSel);
  return `
    <section class="mv2" aria-label="Mi voz">
      <header class="mv2-head">
        <div class="mv2-escucha" aria-hidden="true"><i></i><i></i><i></i><span>💬</span></div>
        <div>
          <span class="xp-kicker">Mi voz · ${mesN} ${ym.slice(0, 4)}</span>
          <h2>Este mes, ¿qué te haría sentir más reconocido por tu trabajo?</h2>
          <p>Elige una opción. Puedes repetirla los meses que quieras.</p>
        </div>
      </header>
      <div class="mv2-ops" role="radiogroup" aria-label="Opciones de Mi voz">
        ${MI_VOZ_OPCIONES.map((o, i) => `
          <button type="button" role="radio" aria-checked="${_miVozSel === o.id}" class="mv-op mv2-op ${_miVozSel === o.id ? 'on' : ''}" data-op="${o.id}" onclick="elegirMiVoz('${o.id}')" style="animation-delay:${i * 45}ms">
            <span class="mv2-emoji" aria-hidden="true">${MV_EMOJI[o.id] || '•'}</span>
            <span class="mv-n">${o.n}</span>
            <span class="mv-d">${o.d}</span>
            ${_miVozSel === o.id ? '<span class="mv2-check" aria-hidden="true">✓</span>' : ''}
          </button>`).join('')}
      </div>
      <footer class="mv2-foot${sel ? ' listo' : ''}">
        <span>${sel ? `<span class="mv2-mini" aria-hidden="true">${MV_EMOJI[sel.id]}</span> Elegiste <b>${sel.n}</b> para ${mesN}.` : 'Toca una opción para elegirla.'}</span>
        <button class="btn btn-primary" ${sel ? '' : 'disabled'} onclick="confirmarMiVoz()">Registrar mi elección</button>
      </footer>
    </section>`;
};

/* ═══════════ MURAL DEL MES y RECONOCIMIENTOS: interactivos ═══════════ */
const MURAL_EMOJI = { 'Lo que disfruté': '😊', 'Lo que me costó': '🧗', 'Lo que aprendí': '💡' };
const RECON_EMOJI = { 'Profesional': '💼', 'Personal': '💛', 'El trabajo que no se ve': '🌙' };
function xpMural() {
  const u = currentUser, t = T.get();
  const mural = t.mural.mes === mesActual() ? t.mural.items : [];
  const mios = mural.filter(m => m.autor === u.id);
  return `
    <section class="mur">
      <div class="mur-escribe">
        <span class="xp-kicker">Paso 1 · ¿Sobre qué?</span>
        <div class="mur-cols" role="radiogroup" aria-label="Columna del mural">
          ${MURAL_COLS.map((c, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="mur-col${i === 0 ? ' on' : ''}" data-col="${c}" onclick="murCol(this)"><span aria-hidden="true">${MURAL_EMOJI[c] || '📝'}</span>${c}</button>`).join('')}
        </div>
        <select id="tl-mcol" class="px-sr" tabindex="-1" aria-hidden="true">${MURAL_COLS.map(c => `<option>${c}</option>`).join('')}</select>
        <span class="xp-kicker" style="margin-top:14px">Paso 2 · Tu aporte</span>
        <div class="mur-nota-edit" id="mur-preview">
          <span class="mur-nota-emoji" aria-hidden="true">${MURAL_EMOJI[MURAL_COLS[0]]}</span>
          <textarea id="tl-mtext" maxlength="240" placeholder="Escribe en una o dos frases" oninput="document.getElementById('mur-cuenta').textContent=this.value.length+'/240'"></textarea>
          <small id="mur-cuenta">0/240</small>
        </div>
        <div class="mur-acc">
          <label class="xp-switch"><input type="checkbox" id="tl-manon" checked><i aria-hidden="true"></i><span>De forma anónima</span></label>
          <button class="btn btn-primary" onclick="aportarMural()">Pegar en el mural</button>
        </div>
        <p class="mur-nota-t">Lo leemos entre todos en el tráfico de ${nombreMes(mesActual())} y luego se archiva. Solo tú ves aquí lo que aportas.</p>
      </div>
      <div class="mur-tablero" aria-label="Mis aportes de este mes">
        ${MURAL_COLS.map(c => { const notas = mios.filter(m => m.col === c); return `
          <div class="mur-columna">
            <h4><span aria-hidden="true">${MURAL_EMOJI[c] || '📝'}</span>${c}<b>${notas.length}</b></h4>
            ${notas.length ? notas.map((m, i) => `<div class="mur-postit" style="--r:${(i % 2 ? 1.2 : -1.2)}deg;animation-delay:${i * 60}ms"><p>${esc(m.text)}</p><small>${m.anon ? 'Anónimo' : 'Con tu nombre'}</small></div>`).join('')
              : '<div class="mur-hueco">Tu nota aparecerá aquí</div>'}
          </div>`; }).join('')}
      </div>
    </section>`;
}
function murCol(btn) {
  document.getElementById('tl-mcol').value = btn.dataset.col;
  document.querySelectorAll('.mur-col').forEach(b => { const on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  const e = document.querySelector('#mur-preview .mur-nota-emoji');
  if (e) { e.textContent = MURAL_EMOJI[btn.dataset.col] || '📝'; e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
  document.getElementById('tl-mtext').focus();
}
function xpRecon() {
  const u = currentUser, t = T.get();
  const recibidos = t.recon.filter(r => r.to === u.id).slice().reverse();
  const gente = Users.all().filter(x => x.active && x.id !== u.id);
  return `
    <section class="rec">
      <div class="rec-envia">
        <span class="xp-kicker">1 · ¿A quién quieres reconocer?</span>
        <input type="search" class="rec-buscar" placeholder="Busca por nombre" oninput="recBuscar(this.value)" aria-label="Buscar persona">
        <div class="rec-gente" role="radiogroup" aria-label="Persona">
          ${gente.map(x => `<button type="button" role="radio" aria-checked="false" class="rec-p" data-id="${x.id}" data-n="${esc(x.name.toLowerCase())}" onclick="recPersona(this)"><span>${initials(x.name)}</span><small>${esc(x.name.split(' ')[0])}</small></button>`).join('')}
        </div>
        <select id="tl-rto" class="px-sr" tabindex="-1" aria-hidden="true"><option value="">Elige a alguien</option>${gente.map(x => `<option value="${x.id}">${x.name}</option>`).join('')}</select>
        <span class="xp-kicker" style="margin-top:14px">2 · Lo reconozco por lo</span>
        <div class="rec-dims" role="radiogroup" aria-label="Dimensión">
          ${RECON_DIMS.map((d, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="rec-dim${i === 0 ? ' on' : ''}" data-d="${d}" onclick="recDim(this)"><span aria-hidden="true">${RECON_EMOJI[d] || '⭐'}</span>${d}</button>`).join('')}
        </div>
        <select id="tl-rdim" class="px-sr" tabindex="-1" aria-hidden="true">${RECON_DIMS.map(d => `<option>${d}</option>`).join('')}</select>
        <span class="xp-kicker" style="margin-top:14px">3 · Mensaje</span>
        <textarea id="tl-rtext" placeholder="Qué hizo y por qué importa" oninput="recPrevia()"></textarea>
        <div class="rec-previa" id="rec-previa" aria-live="polite"></div>
        <button class="btn btn-primary" onclick="enviarRecon()">Enviar reconocimiento ⭐</button>
        <p class="mur-nota-t">Le llega solo a esa persona: lo ve en Inicio y aquí. No hay ranking.</p>
      </div>
      <div class="rec-recibidos">
        <h3 class="xp-h3">Mis reconocimientos <b>${recibidos.length}</b></h3>
        ${recibidos.length ? recibidos.map((r, i) => { const de = Users.find(r.from); return `
          <article class="rec-card" style="animation-delay:${i * 60}ms">
            <span class="rec-card-e" aria-hidden="true">${RECON_EMOJI[r.dim] || '⭐'}</span>
            <div><span class="rec-card-dim">${r.dim}</span><p>${esc(r.text)}</p><small>${de ? de.name : ''} · ${fmtDate(r.date)}</small></div>
          </article>`; }).join('')
          : '<div class="rec-vacio"><span aria-hidden="true">⭐</span><p>Cuando alguien te reconozca, lo verás aquí.</p></div>'}
      </div>
    </section>`;
}
function recPersona(btn) {
  document.getElementById('tl-rto').value = btn.dataset.id;
  document.querySelectorAll('.rec-p').forEach(b => { const on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  recPrevia();
}
function recDim(btn) {
  document.getElementById('tl-rdim').value = btn.dataset.d;
  document.querySelectorAll('.rec-dim').forEach(b => { const on = b === btn; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  recPrevia();
}
function recBuscar(q) {
  q = q.trim().toLowerCase();
  document.querySelectorAll('.rec-p').forEach(b => { b.hidden = !!q && !b.dataset.n.includes(q); });
}
function recPrevia() {
  const box = document.getElementById('rec-previa'); if (!box) return;
  const id = +document.getElementById('tl-rto').value;
  const p = id ? Users.find(id) : null;
  const d = document.getElementById('tl-rdim').value;
  const tx = document.getElementById('tl-rtext').value.trim();
  box.innerHTML = p ? `<span aria-hidden="true">${RECON_EMOJI[d] || '⭐'}</span><div><small>Así lo verá ${esc(p.name.split(' ')[0])}</small><b>${d}</b><p>${tx ? esc(tx) : '…'}</p></div>` : '';
  box.classList.toggle('on', !!p);
}
// Integra Mural y Reconocimientos en la pantalla de Clima y cultura
const _xpClima2 = renderClima;
renderClima = function () {
  let html = _xpClima2();
  const tab = _climaTab;
  if (tab === 'mural' || tab === 'recon') {
    const i = html.lastIndexOf('<div class="grid-2" style="align-items:start">');
    if (i > -1) {
      const fin = pxSacarDiv(html, i);
      if (fin > -1) html = html.slice(0, i) + (tab === 'mural' ? xpMural() : xpRecon()) + html.slice(fin);
    }
  }
  return html;
};

/* ═══════════ CIBERSEGURIDAD: módulos como espacios, igual que SST ═══════════ */
const XP_GLIFOS_CIBER = [
  '<rect x="12" y="22" width="24" height="18"/><path d="M17 22v-6a7 7 0 0 1 14 0v6"/><circle cx="24" cy="31" r="2.5" class="f"/>',
  '<path d="M24 8v18a8 8 0 0 1-16 0"/><path d="M4 30l4-4 4 4"/>',
  '<path d="M24 6l15 6v11c0 10-7 16-15 19-8-3-15-9-15-19V12z"/>',
  '<path d="M8 20a22 22 0 0 1 32 0M14 27a13 13 0 0 1 20 0"/><circle cx="24" cy="35" r="3" class="f"/>',
  '<circle cx="16" cy="24" r="8"/><path d="M24 24h18M36 24v6M41 24v4"/>',
  '<path d="M14 34a8 8 0 0 1 0-16 12 12 0 0 1 23 3 7 7 0 0 1-1 13z"/>',
  '<rect x="8" y="10" width="32" height="22"/><path d="M16 40h16M24 32v8"/>',
  '<circle cx="24" cy="24" r="16"/><path d="M8 24h32M24 8c6 6 6 26 0 32M24 8c-6 6-6 26 0 32"/>'
];
let _ciAbierto = null, _ciPaso = 0;
renderCiberseguridad = function () {
  const modules = DB.get('cyber').modules;
  const prog = Progress.get(currentUser.id);
  const hecho = m => (prog.cyber || {})[m.id] === 100;
  const total = modules.length, listos = modules.filter(hecho).length;
  const pct = Progress.pct(currentUser.id, 'cyber', modules);
  const siguiente = modules.find(m => !hecho(m));
  if (_ciAbierto) { const m = modules.find(x => x.id === _ciAbierto); if (m) return ciGuia(m, hecho(m), modules); }
  const C = 2 * Math.PI * 34;
  return `
    <div class="page-title">Ciberseguridad</div>
    <div class="page-subtitle">Aprende a proteger la información corporativa y personal. Completa todos los módulos.</div>
    <section class="sst-top ci-top">
      <div class="sst-ring" aria-label="${pct}% completado">
        <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - pct / 100)}"/></svg>
        <b>${pct}<small>%</small></b>
      </div>
      <div class="sst-top-t">
        <span class="xp-kicker">Tu escudo digital</span>
        <h2>${listos === total ? 'Completaste todos los módulos.' : `${listos} de ${total} módulos completados`}</h2>
        <p>${listos === total ? 'Puedes repasar cualquier módulo cuando quieras.' : 'Pasa el cursor por un módulo para ver qué aprenderás. Cada uno es un recorrido corto, paso a paso.'}</p>
      </div>
      ${siguiente ? `<button class="btn btn-primary" onclick="ciAbrir(${siguiente.id})">${listos ? 'Continúa aprendiendo' : 'Empieza por aquí'}: ${siguiente.title}</button>` : ''}
    </section>
    <section class="sst-mapa ci-mapa">
      ${modules.map((m, i) => { const ok = hecho(m); return `
        <button type="button" class="sst-mod ci-mod${ok ? ' ok' : ''}" onclick="ciAbrir(${m.id})" aria-label="${m.title}. ${ok ? 'Completado' : 'Por iniciar'}. ${m.duration}">
          <span class="sst-n">${String(i + 1).padStart(2, '0')}</span>
          <svg class="sst-g" viewBox="0 0 48 48" aria-hidden="true">${XP_GLIFOS_CIBER[i % XP_GLIFOS_CIBER.length]}</svg>
          <span class="sst-t">${m.title}</span>
          <span class="sst-meta"><span>${m.duration}</span><span class="sst-st">${ok ? 'Completado' : 'Por iniciar'}</span></span>
          <span class="sst-rev">
            <small>Aprenderás</small><span>${m.desc}</span>
            <small>Contenido</small><span>${m.tips.length} buenas prácticas · ${m.duration}</span>
            <em>${ok ? 'Repasa este módulo' : 'Inicia tu módulo'} →</em>
          </span>
          ${docDe('cyber', m.id) ? '<span class="doc-tag">📄 Documento</span>' : ''}
        </button>`; }).join('')}
    </section>`;
};
function ciGuia(m, ok, modules) {
  // Mismo recorrido guiado que SST, con la ruta y el texto de Ciberseguridad
  const guardado = _sstPaso; _sstPaso = _ciPaso;
  const html0 = sstGuia(m, ok, modules, 'cyber');
  _sstPaso = guardado;
  const html = html0
    .replace(/Seguridad y Salud en el Trabajo/g, 'Ciberseguridad')
    .replace(/sstCerrar\(\)/g, 'ciCerrar()').replace(/sstIr\(/g, 'ciIr(').replace(/sstCompletar\(/g, 'ciCompletar(')
    .replace('Quedarás registrado como participante en el programa de Ciberseguridad.', 'Tu avance queda registrado en tu perfil.');
  const idx = modules.findIndex(x => x.id === m.id);
  return html.replace(/<svg class="sst-g grande" viewBox="0 0 48 48" aria-hidden="true">[\s\S]*?<\/svg>/, `<svg class="sst-g grande" viewBox="0 0 48 48" aria-hidden="true">${XP_GLIFOS_CIBER[idx % XP_GLIFOS_CIBER.length]}</svg>`)
    .replace('<section class="sst-guia">', '<section class="sst-guia ci-guia">');
}
function ciAbrir(id) { _ciAbierto = id; _ciPaso = 0; navigate('ciberseguridad'); }
function ciIr(i) { _ciPaso = i; navigate('ciberseguridad'); }
function ciCerrar() { _ciAbierto = null; _ciPaso = 0; navigate('ciberseguridad'); }
function ciCompletar(id) { _ciAbierto = null; _ciPaso = 0; completeModule('cyber', id); }
const _xpNavCi = navigate;
navigate = function (view) {
  if (view !== 'ciberseguridad') { _ciAbierto = null; }
  _xpNavCi(view);
};
Object.assign(PX_MOMENTOS.ciberseguridad, { tema: 'oscuro', arte: 'red' });

/* ═══════════ PQR: más vivo ═══════════ */
const PQR_EMOJI = { peticion: '🙋', queja: '😕', reclamo: '⚠️', sugerencia: '💡' };
const _xpPQR = renderPQR;
renderPQR = function () {
  let html = _xpPQR();
  // Cada tipo con su emoji
  PQR_TIPOS.forEach(([k, , , g]) => { html = html.replace(`<svg viewBox="0 0 48 48" aria-hidden="true">${g}</svg>`, `<span class="pqr-emoji" aria-hidden="true">${PQR_EMOJI[k]}</span>`); });
  // Vista previa en vivo de lo que estás escribiendo
  html = html.replace('<div class="pqr-nav"><button class="btn btn-outline" onclick="pqrIr(0)">Regresar</button>',
    `<div class="pqr-carta" id="pqr-carta" aria-hidden="true"><span class="pqr-carta-e">${PQR_EMOJI.peticion}</span><div><small>Petición</small><b>Tu asunto aparecerá aquí</b><p>Y tu descripción, a medida que la escribes.</p></div><em>0 caracteres</em></div>
     <div class="pqr-nav"><button class="btn btn-outline" onclick="pqrIr(0)">Regresar</button>`);
  // Resumen de estados de mis PQR
  const mis = PQR.forUser(currentUser.id);
  const n = s => mis.filter(p => p.status === s).length;
  const est = [['pendiente', 'Recibidas'], ['en_revision', 'En revisión'], ['resuelto', 'Resueltas']].filter(([s]) => n(s));
  if (est.length) html = html.replace(/(<h3 class="xp-h3">Mis PQR <b>\d+<\/b><\/h3>)/, `$1<div class="pqr-cuentas">${est.map(([s, l]) => `<span class="st-${s}"><b>${n(s)}</b>${l}</span>`).join('')}</div>`);
  return html;
};
function pqrCarta() {
  const c = document.getElementById('pqr-carta'); if (!c) return;
  const k = document.getElementById('pqr-type').value;
  const s = document.getElementById('pqr-subject').value.trim(), b = document.getElementById('pqr-body').value.trim();
  c.querySelector('.pqr-carta-e').textContent = PQR_EMOJI[k];
  c.querySelector('small').textContent = PQR_TIPOS.find(x => x[0] === k)[1];
  c.querySelector('b').textContent = s || 'Tu asunto aparecerá aquí';
  c.querySelector('p').textContent = b || 'Y tu descripción, a medida que la escribes.';
  c.querySelector('em').textContent = `${b.length} caracteres`;
  c.classList.toggle('llena', !!(s && b));
}
const _xpPqrTipo = pqrTipo;
pqrTipo = function (k) {
  _xpPqrTipo(k);
  const b = document.querySelector(`.pqr-tipo[data-k="${k}"] .pqr-emoji`);
  if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  pqrCarta();
};
const _xpPqrIr = pqrIr;
pqrIr = function (i) {
  const antes = _pqrPaso;
  _xpPqrIr(i);
  const p = document.querySelector(`.pqr-paso[data-i="${_pqrPaso}"]`);
  if (p) { p.classList.remove('desde-izq', 'desde-der'); void p.offsetWidth; p.classList.add(_pqrPaso < antes ? 'desde-izq' : 'desde-der'); }
  const barra = document.querySelector('.pqr-pasos'); if (barra) barra.style.setProperty('--avance', `${(_pqrPaso / 2) * 100}%`);
  pqrCarta();
};
document.addEventListener('input', e => { if (e.target && (e.target.id === 'pqr-subject' || e.target.id === 'pqr-body')) pqrCarta(); });

/* ═══════════ INICIO: más visual, sin saturar ═══════════ */
const _xpHome = renderHome;
renderHome = function () {
  let html = _xpHome();
  const u = currentUser;
  const ym = mesActual(), mesN = nombreMes(ym).split(' ')[0];
  const voz = MiVoz.vigente(u.id, ym);
  const mods = DB.get('sst').modules, prog = Progress.get(u.id);
  const sigSST = mods.find(m => (prog.sst || {})[m.id] !== 100);
  const recib = T.get().recon.filter(r => r.to === u.id).length;
  const acciones = [
    voz ? ['💬', `Tu voz de ${mesN}`, `Elegiste ${(MI_VOZ_OPCIONES.find(o => o.id === voz.opcion) || {}).n || voz.opcionNombre} ✓`, "irClima('responder');navigate('talento_clima')", true]
        : ['💬', `Mi voz de ${mesN}`, 'Elige qué te haría sentir más reconocido', "irClima('responder');navigate('talento_clima')", false],
    sigSST ? ['🛡️', 'Continúa en SST', sigSST.title, `sstAbrir(${sigSST.id})`, false] : ['🛡️', 'SST al día', 'Completaste todos los módulos ✓', "navigate('sst')", true],
    recib ? ['⭐', 'Tus reconocimientos', `${recib} ${recib === 1 ? 'recibido' : 'recibidos'}`, "irClima('recon');navigate('talento_clima')", true]
          : ['🏆', 'Torneos y retos', `${TORNEOS.length} actividades para inscribirte`, "irClima('torneos');navigate('talento_clima')", false]
  ];
  const bloque = `
    <section class="hm-mes" aria-label="Tu mes en PULSO">
      <h3 class="xp-h3">Tu mes en PULSO</h3>
      <div class="hm-acc">
        ${acciones.map(([e, t, s, fn, ok], i) => `
          <button type="button" class="hm-a${ok ? ' ok' : ''}" onclick="${fn}" style="animation-delay:${i * 70}ms">
            <span class="hm-e" aria-hidden="true">${e}</span><span class="hm-t"><b>${t}</b><small>${s}</small></span><span class="hm-go" aria-hidden="true">→</span>
          </button>`).join('')}
      </div>
    </section>`;
  const j = html.indexOf('<div class="grid-4 mb-4">');
  if (j > -1) { const fin = pxSacarDiv(html, j); if (fin > -1) return html.slice(0, fin) + bloque + html.slice(fin); }
  return html + bloque;
};
// Las cifras de Inicio y del semáforo cuentan desde cero al aparecer (una sola vez)
function xpContar(root) {
  if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('.stat-num, .sem-zone-count b, .px-kpi b').forEach(el => {
    const txt = el.textContent.trim(); const m = txt.match(/^(\d+)(.*)$/);
    if (!m) return;
    const fin = +m[1], pad = m[1].length, resto = m[2];
    if (!fin) return;
    const t0 = performance.now(), dur = 520;
    const paso = now => { const p = Math.min(1, (now - t0) / dur); const v = Math.round(fin * (1 - Math.pow(1 - p, 3))); el.textContent = String(v).padStart(pad, '0') + resto; if (p < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  });
}
const _xpNavContar = navigate;
navigate = function (view) { _xpNavContar(view); xpContar(document.getElementById('content')); };


/* ═══════════ DOCUMENTOS DE LOS MÓDULOS (SST y Ciberseguridad) ═══════════ */
// Cada módulo puede tener un documento. Administración pega el enlace del
// archivo (Firebase Storage, Google Drive o un PDF publicado) y queda
// guardado en el mismo almacenamiento de PULSO. Nada se muestra si no hay
// enlace: el colaborador ve que el documento está pendiente de vincular.
// Para leerlos directo de Firebase, basta reemplazar docDe() por la lectura
// de la colección donde están guardados.
const DocsModulos = {
  todos() { return DB.get('moduloDocs') || {}; },
  guardar(clave, url, nombre) {
    const d = DocsModulos.todos();
    d[clave] = { url, nombre: nombre || '', por: currentUser.name, fecha: today() };
    DB.set('moduloDocs', d);
  },
  quitar(clave) { const d = DocsModulos.todos(); delete d[clave]; DB.set('moduloDocs', d); }
};
function docDe(kind, id) { return DocsModulos.todos()[`${kind}:${id}`] || null; }
function docUrlVisor(url) {
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  const docs = url.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([^/]+)/);
  if (docs) return `https://docs.google.com/${docs[1]}/d/${docs[2]}/preview`;
  return url;
}
function docEsImagen(url) { return /\.(png|jpe?g|gif|webp|svg)(\?|$)/i.test(url); }
function docBoton(kind, m) {
  const d = docDe(kind, m.id);
  return d ? `<button type="button" class="doc-btn" onclick="docVer('${kind}',${m.id})">📄 Ver documento</button>` : '';
}
function docBloque(kind, m) {
  const d = docDe(kind, m.id);
  const admin = isAdmin(currentUser.role);
  if (d) return `
    <div class="doc-card">
      <span class="doc-card-ic" aria-hidden="true">📄</span>
      <div><small>Documento del módulo</small><b>${esc(d.nombre || m.title)}</b><span>Ábrelo para estudiarlo antes de seguir con los pasos.</span></div>
      <button type="button" class="btn btn-primary btn-sm" onclick="docVer('${kind}',${m.id})">Ver el documento</button>
      ${admin ? `<button type="button" class="doc-quitar" onclick="docQuitar('${kind}',${m.id})">Quitar enlace</button>` : ''}
    </div>`;
  if (admin) return `
    <div class="doc-card vacio">
      <span class="doc-card-ic" aria-hidden="true">🔗</span>
      <div><small>Vincular documento · solo administración</small><b>Este módulo aún no tiene documento</b><span>Pega el enlace del archivo (Firebase Storage, Google Drive o un PDF publicado).</span>
        <div class="doc-form">
          <input type="url" id="doc-url" placeholder="https://..." aria-label="Enlace del documento">
          <input type="text" id="doc-nombre" placeholder="Nombre del documento (opcional)" aria-label="Nombre del documento">
          <button type="button" class="btn btn-outline btn-sm" onclick="docVincular('${kind}',${m.id})">Vincular</button>
        </div>
      </div>
    </div>`;
  return `<div class="doc-card vacio"><span class="doc-card-ic" aria-hidden="true">📄</span><div><small>Documento del módulo</small><b>Pendiente de vincular</b><span>Cuando Administración lo vincule, lo verás aquí.</span></div></div>`;
}
function docVincular(kind, id) {
  const url = (document.getElementById('doc-url').value || '').trim();
  const nombre = (document.getElementById('doc-nombre').value || '').trim();
  if (!/^https:\/\/\S+$/i.test(url)) { showToast('Pega un enlace válido que empiece por https://', 'error'); return; }
  DocsModulos.guardar(`${kind}:${id}`, url, nombre);
  showToast('Documento vinculado al módulo', 'success');
  navigate(kind === 'sst' ? 'sst' : 'ciberseguridad');
}
function docQuitar(kind, id) {
  DocsModulos.quitar(`${kind}:${id}`);
  showToast('Enlace quitado', 'success');
  navigate(kind === 'sst' ? 'sst' : 'ciberseguridad');
}
function docVer(kind, id) {
  const d = docDe(kind, id); if (!d) return;
  const mod = DB.get(kind).modules.find(x => x.id === id) || {};
  const src = docUrlVisor(d.url);
  document.querySelectorAll('.doc-visor').forEach(e => e.remove());
  const v = document.createElement('div');
  v.className = 'doc-visor';
  v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Documento del módulo');
  v.innerHTML = `
    <div class="doc-visor-box">
      <header><span aria-hidden="true">📄</span><div><small>${kind === 'sst' ? 'SST' : 'Ciberseguridad'} · ${esc(mod.title || '')}</small><b>${esc(d.nombre || mod.title || 'Documento')}</b></div>
        <a class="btn btn-outline btn-sm" href="${esc(d.url)}" target="_blank" rel="noopener">Abrir en otra pestaña</a>
        <button type="button" class="doc-cerrar" aria-label="Cerrar">✕</button></header>
      <div class="doc-visor-cuerpo">${docEsImagen(d.url) ? `<img src="${esc(src)}" alt="${esc(d.nombre || mod.title || 'Documento')}">` : `<iframe src="${esc(src)}" title="${esc(d.nombre || 'Documento del módulo')}" loading="lazy"></iframe>`}
        <p class="doc-aviso">Si el documento no se muestra aquí, ábrelo en otra pestaña: algunos servidores no permiten verlo incrustado.</p></div>
    </div>`;
  const cerrar = () => { v.classList.add('out'); setTimeout(() => v.remove(), 200); };
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('.doc-cerrar')) cerrar(); });
  document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { cerrar(); document.removeEventListener('keydown', k); } });
  document.body.appendChild(v);
  v.querySelector('.doc-cerrar').focus();
}

/* ═══════════ MI DESARROLLO: una ruta de crecimiento para explorar ═══════════ */
let _desTab = 'counselor';
renderMiDesarrollo = function () {
  const u = currentUser, t = T.get();
  const cId = t.counselor[u.id];
  const counselor = cId ? Users.find(cId) : null;
  const foco = t.foco[u.id] || [];
  const pdi = t.pdi[u.id] || {};
  const convs = (t.conversaciones[u.id] || []).slice().reverse();
  const acompano = Object.entries(t.counselor).filter(([, c]) => c === u.id).map(([id]) => Users.find(parseInt(id, 10))).filter(Boolean);
  const est = [
    ['counselor', '🤝', 'Mi counselor', counselor ? counselor.name.split(' ')[0] : 'Por asignar', !!counselor],
    ['foco', '🎯', 'Habilidades foco', `${foco.length} de ${TALENTO_CONFIG.maxFoco}`, foco.length > 0],
    ['conv', '💬', 'Conversación', convs.length ? `${convs.length} ${convs.length === 1 ? 'acuerdo' : 'acuerdos'}` : 'Sin acuerdos', convs.length > 0],
    ['pdi', '🌱', 'Mi plan (PDI)', pdi.date ? `Guardado ${fmtDateShort(pdi.date)}` : 'Por escribir', !!pdi.date],
    ['cierres', '🏁', 'Cierres de proyecto', 'Llegan aquí', false]
  ];
  const tab = est.some(e => e[0] === _desTab) ? _desTab : 'counselor';
  const hechos = est.filter(e => e[4]).length;
  const idx = est.findIndex(e => e[0] === tab);
  const panel = {
    counselor: `
      <div class="des-counselor">
        <span class="des-av${counselor ? '' : ' vacio'}">${counselor ? initials(counselor.name) : '?'}</span>
        <div><small>Me acompaña aunque cambie de proyecto o de líder</small><h3>${counselor ? esc(counselor.name) : 'Por asignar'}</h3>${counselor ? `<p>${esc(counselor.cargo || '')}</p>` : '<p>Talento te asigna tu counselor. Lo verás aquí.</p>'}</div>
      </div>
      ${acompano.length ? `<div class="des-acompano"><span class="xp-kicker">Personas que acompaño</span><div>${acompano.map(p => `<span class="des-chip"><i>${initials(p.name)}</i>${esc(p.name)}</span>`).join('')}</div></div>` : ''}`,
    foco: `
      <div class="des-slots">${Array.from({ length: TALENTO_CONFIG.maxFoco }, (_, i) => foco[i]
        ? `<div class="des-slot on" style="animation-delay:${i * 80}ms"><span>${i + 1}</span><b>${esc(foco[i])}</b></div>`
        : `<div class="des-slot" style="animation-delay:${i * 80}ms"><span>${i + 1}</span><b>Por asignar</b></div>`).join('')}</div>
      <p class="des-nota">Talento y tu counselor te asignan tus habilidades foco en la conversación de seguimiento (máximo ${TALENTO_CONFIG.maxFoco}).</p>`,
    conv: `
      <p class="des-nota" style="margin-top:0">${TALENTO_CONFIG.conversacion}</p>
      <div class="des-conv">
        ${[['tl-c1', '✨', 'Lo bueno', '¿Qué funcionó?'], ['tl-c2', '🔧', 'Lo que ajustamos', '¿Qué hacemos diferente?'], ['tl-c3', '🚀', 'Lo que sigue', '¿Qué acuerdo nos llevamos?']].map(([id, e, n, q]) => `
          <label class="des-conv-c" for="${id}"><span class="des-e" aria-hidden="true">${e}</span><b>${n}</b><small>${q}</small><textarea id="${id}"></textarea></label>`).join('')}
      </div>
      <button class="btn btn-primary btn-sm" onclick="_desTab='conv';guardarAcuerdos()">Guardar acuerdos</button>
      ${convs.length ? `<ol class="des-linea">${convs.map(c => `<li><i></i><div><small>${fmtDate(c.date)}</small>
        ${c.bueno ? `<p><b>✨</b> ${esc(c.bueno)}</p>` : ''}${c.ajustamos ? `<p><b>🔧</b> ${esc(c.ajustamos)}</p>` : ''}${c.sigue ? `<p><b>🚀</b> ${esc(c.sigue)}</p>` : ''}</div></li>`).join('')}</ol>` : ''}`,
    pdi: `
      <div class="des-pdi">
        <label class="des-conv-c" for="tl-mot"><span class="des-e" aria-hidden="true">🔥</span><b>Mis motivaciones</b><small>¿Qué me mueve hoy?</small><textarea id="tl-mot">${esc(pdi.motivaciones || '')}</textarea></label>
        <label class="des-conv-c" for="tl-rol"><span class="des-e" aria-hidden="true">🔄</span><b>Roles que quiero asumir o soltar</b><small>¿Hacia dónde quiero moverme?</small><textarea id="tl-rol">${esc(pdi.roles || '')}</textarea></label>
      </div>
      <span class="xp-kicker" style="margin:16px 0 8px">Cómo voy a crecer</span>
      <div class="des-vias">${[['🧩', 'Un proyecto', 'Practicar en un reto real'], ['🧑‍🏫', 'Mentoría', 'Aprender de alguien con más nivel'], ['📚', 'Formación', 'Curso, taller o lectura guiada'], ['🎭', 'Un rol nuevo', 'Asumirlo por escrito, con inicio y fin']]
        .map(([e, a, d]) => `<div class="des-via"><span aria-hidden="true">${e}</span><b>${a}</b><small>${d}</small></div>`).join('')}</div>
      <button class="btn btn-primary btn-sm" style="margin-top:14px" onclick="_desTab='pdi';guardarPDI();navigate('talento_desarrollo')">Guardar mi plan</button>`,
    cierres: `<div class="xp-vacio"><span style="font-size:30px;display:block">🏁</span>Aquí llegan las tres preguntas de cada cierre (lo bueno, lo que ajustamos, lo que sigue) para conversarlas con tu counselor.</div>`
  }[tab];
  return `
    <div class="page-title">Mi desarrollo</div>
    <div class="page-subtitle">Mi counselor, mis conversaciones y mi plan para crecer.</div>
    <span class="des-piloto">Piloto · se abre a todo el equipo cuando estén publicados los descriptores de cada habilidad</span>
    <nav class="des-ruta" aria-label="Mi ruta de crecimiento" style="--av:${(hechos / est.length) * 100}%">
      ${est.map(([k, e, n, s, ok], i) => `
        <button type="button" class="des-est${k === tab ? ' aqui' : ''}${ok ? ' ok' : ''}" onclick="desIr('${k}')" ${k === tab ? 'aria-current="step"' : ''}>
          <span class="des-est-e" aria-hidden="true">${e}</span><b>${n}</b><small>${s}</small>${ok ? '<i class="des-ok" aria-label="Listo">✓</i>' : ''}
        </button>`).join('')}
    </nav>
    <section class="des-panel" key="${tab}">
      <header><span class="xp-kicker">Paso ${String(idx + 1).padStart(2, '0')} de ${String(est.length).padStart(2, '0')}</span><h2>${est[idx][1]} ${est[idx][2]}</h2></header>
      ${panel}
      <footer class="des-nav">
        ${idx > 0 ? `<button class="btn btn-outline btn-sm" onclick="desIr('${est[idx - 1][0]}')">← ${est[idx - 1][2]}</button>` : '<span></span>'}
        ${idx < est.length - 1 ? `<button class="btn btn-outline btn-sm" onclick="desIr('${est[idx + 1][0]}')">${est[idx + 1][2]} →</button>` : '<span></span>'}
      </footer>
    </section>`;
};
function desIr(k) { _desTab = k; navigate('talento_desarrollo'); }
