/* ═══════════════════════════════════════════════════════
   PULSO - Módulo TALENTO (Mi rol · Mi desarrollo · Clima y cultura)
   y EMPRESA › Equipo y roles. Ajustes de la reunión del 9-dic-2026.
   Se carga después de data.js y app.js.
   ═══════════════════════════════════════════════════════ */

/* ── Configuración editable ────────────────────────────── */
const TALENTO_CONFIG = {
  staffitUrl: '',                    // Pega aquí el enlace de Staffit (carga semanal)
  climaAbre: '2027-03-01',           // Fecha de apertura de la encuesta de clima
  climaUrl: '',                      // Enlace de la encuesta cuando esté abierta
  conversacion: 'Periodicidad por definir con Talento',
  maxRoles: 3,
  maxFoco: 3
};

/* Quién aprueba y quién se entera de cada solicitud.
   Maca y Ana ya no hacen parte del equipo: sus flujos pasan a
   Coordinación Administrativa (admin_adm) y Gerencia Ejecutiva (admin_gerente). */
const FLUJOS = {
  certificado:                       { aprueba: 'admin_adm',     informa: ['admin_gerente'] },
  'solicitud:materiales':            { aprueba: 'admin_adm',     informa: ['admin_gerente'] },
  'solicitud:viaje':                 { aprueba: 'admin_gerente', informa: ['admin_adm'] },
  'ausencia:vacaciones':             { aprueba: 'admin_adm',     informa: ['admin_gerente', 'admin_ops'] },
  'ausencia:dia_naranja':            { aprueba: 'admin_adm',     informa: ['admin_gerente', 'admin_ops'] },
  'ausencia:licencia_no_remunerada': { aprueba: 'admin_adm',     informa: ['admin_gerente', 'admin_ops'] },
  'ausencia:otras_licencias':        { aprueba: 'admin_adm',     informa: ['admin_gerente', 'admin_ops'] },
  'ausencia:incapacidad':            { aprueba: 'admin_adm',     informa: ['admin_gerente'] }
};
function flujo(category, type) {
  return FLUJOS[category === 'certificado' ? 'certificado' : category + ':' + type] || null;
}
getApproveRole = function (category, type) { const f = flujo(category, type); return f ? f.aprueba : null; };
getInfoRoles   = function (category, type) { const f = flujo(category, type); return f ? f.informa : []; };
canAdminApproveItem = function (item) {
  const f = flujo(item.category, item.type);
  return f ? currentUser.role === f.aprueba : isAdmin(currentUser.role);
};

/* ── Catálogo de cargos (Consolidado Perfiles de Cargo v1.3) ─ */
const SK_FRONT = ['Diseño basado en evidencia', 'Visión estratégica', 'Diseño iterativo', 'Adopción de IA e innovación operativa', 'Facilitación', 'Comunicación oral y negociación', 'Trabajo en equipo y colaboración', 'Liderar el diseño', 'Organización y gestión del tiempo'];
const SK_BACK  = ['Visión estratégica', 'Adopción de IA e innovación operativa', 'Gestión basada en datos', 'Cumplimiento y control', 'Servicio al cliente interno', 'Comunicación oral y negociación', 'Trabajo en equipo y colaboración', 'Organización y gestión del tiempo'];
const LV = { C: 'Conciencia', O: 'Operativo', A: 'Avanzado', E: 'Experto' };
const NIVELES = ['Conciencia', 'Operativo', 'Avanzado', 'Experto'];
function skills(names, codes, esp) {
  const list = names.map((n, i) => ({ name: n, level: LV[codes[i]], esp: false }));
  (esp || []).forEach(([n, c]) => list.push({ name: n, level: LV[c], esp: true }));
  return list;
}
const CARGOS = {
  gerente:      { cargo: 'Gerente General', office: 'Front office', nivel: '06 · Head', area: 'Dirección', jefe: 'No aplica (máximo cargo)', escala: 'Responde por el rumbo de Háptica', habilidades: skills(SK_FRONT, 'EEEEEEEEE') },
  ejecutivo:    { cargo: 'Director(a) Ejecutivo(a)', office: 'Back office', nivel: '06 · Head', area: 'Dirección · Back office', jefe: 'Gerente General', escala: 'Gerencia General', habilidades: skills(SK_BACK, 'EEEEEEEE', [['Gestión financiera y presupuestal', 'E'], ['Gobierno y gestión de riesgos', 'E']]) },
  innovacion:   { cargo: 'Director(a) de Innovación', office: 'Front office', nivel: '05 · Lead', area: 'Innovación, métodos y marca', jefe: 'Gerente General', escala: 'Gerencia General', habilidades: skills(SK_FRONT, 'EAEAEEEAA') },
  operaciones:  { cargo: 'Director(a) de Operaciones', office: 'Back office (puente)', nivel: '05 · Lead', area: 'Operaciones y capacidad', jefe: 'Director(a) Ejecutivo(a)', jefePorConfirmar: true, escala: 'Director(a) Ejecutivo(a)', habilidades: skills(SK_BACK, 'AAEEEEEA', [['Dimensionamiento y asignación de equipos', 'E'], ['Gestión del portafolio de proyectos', 'E']]) },
  estrategico:  { cargo: 'Director(a) Estratégico(a)', office: 'Front office', nivel: '05 · Lead', area: 'Consultoría y entrega', jefe: 'Gerente General', escala: 'Gerencia General', habilidades: skills(SK_FRONT, 'EAEAEEEAA') },
  lider:        { cargo: 'Líder', office: 'Front office', nivel: '04 · Senior', area: 'Consultoría y entrega', jefe: 'Director(a) Estratégico(a)', escala: 'Dirección Estratégica', habilidades: skills(SK_FRONT, 'AAAAAAAOA') },
  analista2:    { cargo: 'Analista II', office: 'Front office', nivel: '03 · Mid', area: 'Consultoría y entrega', jefe: 'Líder (proyecto) / Director(a) Estratégico(a)', escala: 'Líder del proyecto', habilidades: skills(SK_FRONT, 'OOOOOOOOO') },
  bd:           { cargo: 'Business Development Consultant', office: 'Front office', nivel: '03 · Mid', area: 'Desarrollo de negocio', jefe: 'Gerente General', jefePorConfirmar: true, escala: 'Gerencia General', habilidades: skills(SK_FRONT, 'OOOOOOOOO') },
  contador:     { cargo: 'Contador(a)', office: 'Back office', nivel: '04 · Senior', area: 'Finanzas y contabilidad', jefe: 'Director(a) Ejecutivo(a)', jefePorConfirmar: true, escala: 'Director(a) Ejecutivo(a)', requisito: 'Contador público con tarjeta profesional (Ley 43 de 1990)', habilidades: skills(SK_BACK, 'AAAAAAAA', [['Contabilidad y tributación (NIIF)', 'A'], ['Análisis financiero', 'A']]) },
  coordinacion: { cargo: 'Coordinación Administrativa', office: 'Back office', nivel: '04 · Senior', area: 'Soporte administrativo y Talento Humano', jefe: 'Director(a) Ejecutivo(a)', escala: 'Director(a) Ejecutivo(a)', habilidades: skills(SK_BACK, 'AAAAAAAA', [['Gestión administrativa y de proveedores', 'A'], ['Gestión del talento humano', 'A']]) },
  aprendiz:     { cargo: 'Aprendiz SENA', office: 'Back office', nivel: '01 · Practicante', area: 'Según su programa de formación', jefe: 'Coformador(a) asignado(a)', escala: 'Coordinación Administrativa', habilidades: skills(SK_BACK, 'CCCCCCCC', [['Las de su programa de formación', 'C']]) }
};

/* Cargo v1.3 de cada persona en PULSO. confirmado:false = falta validar con Talento. */
const CARGO_USUARIO = {
  1: ['gerente', true], 2: ['ejecutivo', true], 3: ['operaciones', true],
  4: ['estrategico', true], 5: ['estrategico', true], 7: ['innovacion', true],
  6: ['lider', true], 8: ['lider', true], 9: ['lider', true], 10: ['lider', true], 11: ['lider', true],
  12: [null, false], 13: [null, false], 14: ['analista2', false],
  15: ['contador', true], 18: ['bd', true], 19: ['coordinacion', true], 20: ['aprendiz', false]
};
function cargoDe(userId) {
  const m = CARGO_USUARIO[userId];
  if (!m || !m[0]) return null;
  return { ...CARGOS[m[0]], key: m[0], confirmado: m[1] };
}

const TIPOS_ROL = [
  { t: 'Director(a) de proyecto', d: 'Dirige la estrategia y la calidad del proyecto y cuida la relación con el cliente.', f: 'Acta de arranque del proyecto' },
  { t: 'Responsable de proyecto', d: 'Gestiona plan, equipo, cliente, entregables y rentabilidad del proyecto.', f: 'Acta de arranque del proyecto' },
  { t: 'Consultor(a)', d: 'Ejecuta investigación, análisis, cocreación y entregables.', f: 'Tablero de asignación de Operaciones' },
  { t: 'Referente de línea metodológica', d: 'Custodia y hace evolucionar una línea metodológica.', f: 'Designación escrita por un año' },
  { t: 'Facilitador(a) de formación', d: 'Diseña y facilita formación para clientes o para el equipo.', f: 'Asignación por programa' },
  { t: 'Apoyo comercial', d: 'Acompaña propuestas y recompras desde el conocimiento del cliente.', f: 'Solicitud de Desarrollo de Negocio' },
  { t: 'Counselor', d: 'Acompaña el crecimiento de una persona aunque no trabajen en el mismo proyecto.', f: 'Asignación de Talento' },
  { t: 'Líder del SGI', d: 'Lidera el Sistema de Gestión Integral.', f: 'Designación escrita (ISO 9001:2015, 5.3)' },
  { t: 'Responsable del SG-SST', d: 'Diseña, implementa y hace seguimiento al SG-SST.', f: 'Designación escrita (Decreto 1072 de 2015, art. 2.2.4.6.8)' },
  { t: 'Gestor(a) de Talento Humano', d: 'Coordina el ciclo del colaborador.', f: 'Designación escrita' },
  { t: 'Brigadista', d: 'Previene y responde a emergencias, presencial y remoto.', f: 'Plan de emergencias' },
  { t: 'Embajador(a) de cultura', d: 'Moviliza iniciativas de cultura, bienestar y comunicación interna.', f: 'Convocatoria voluntaria' }
];

const A_QUIEN_ACUDO = [
  { t: 'Permisos, vacaciones y licencias', r: 'Coordinación Administrativa (aprueba en PULSO)', tr: '1 a 3 días hábiles' },
  { t: 'Certificados laborales', r: 'Coordinación Administrativa (aprueba en PULSO)', tr: '1 a 3 días hábiles' },
  { t: 'Saldo de vacaciones', r: 'Geovanny Sánchez · Contabilidad', tr: '[por acordar]' },
  { t: 'Desprendibles de nómina', r: '[Por definir]', tr: '[por acordar]' },
  { t: 'Materiales y caja menor', r: 'Coordinación Administrativa', tr: '[por acordar]' },
  { t: 'Solicitudes de viaje', r: 'Dirección Ejecutiva (aprueba en PULSO)', tr: '[por acordar]' },
  { t: 'Ajustes a mi perfil de cargo', r: 'Talento Humano (Juliana López y María Isabel Marta)', tr: '[por acordar]' },
  { t: 'Accidente o incidente de trabajo', r: 'Líder inmediato y Responsable del SG-SST', tr: 'De inmediato' }
];

const MI_VOZ_OPCIONES = [
  { id: 'dia_para_mi',   n: 'Día para mí',             d: 'Un día al año para descansar o hacer algo que te recargue, sin tener que justificarlo.', ic: 'ph-sun',            c: '#5295DA' },
  { id: 'manana_foco',   n: 'Mañana de foco',          d: 'Un bloque semanal sin reuniones para avanzar sin interrupciones.',                      ic: 'ph-target',         c: '#6BBFA3' },
  { id: 'exploracion',   n: 'Horas de exploración',    d: 'Dos horas al mes para aprender algo nuevo o mover un proyecto propio.',                  ic: 'ph-binoculars',     c: '#FBBC33' },
  { id: 'cafe_direccion',n: 'Café con la dirección',   d: 'Una conversación al trimestre con alguien de la dirección sobre tu camino en Háptica.', ic: 'ph-coffee',         c: '#FB4E4B' },
  { id: 'otra_linea',    n: 'Explorar otra línea',     d: 'Acompañar un proyecto de Legal Design, Futuros o Género para aprender de cerca.',        ic: 'ph-path',           c: '#FD9593' },
  { id: 'otro_lugar',    n: 'Semana desde otro lugar', d: 'Trabajar una semana al año desde la ciudad que elijas, con el mismo ritmo de equipo.',   ic: 'ph-airplane-tilt',  c: '#4E347F' },
  { id: 'tarde_libre',   n: 'Tarde libre',             d: 'Una tarde libre compartida con el equipo después de un cierre importante.',              ic: 'ph-confetti',       c: '#10075C' }
];
const SALARIO_OPCIONES = MI_VOZ_OPCIONES.map(o => [o.n, o.d]);

const TORNEOS = [
  ['PRESENCIAL', 'Torneo de fútbol', 'Volvemos al torneo: equipos mezclados entre front y back. Logística y canchas por confirmar.'],
  ['PRESENCIAL', 'Torneo de ping-pong', 'Llaves por parejas en la oficina; la final se juega en el tráfico.'],
  ['A DISTANCIA', 'Trivia Háptica', 'Preguntas sobre nuestros proyectos, métodos e historia, por equipos mezclados.'],
  ['A DISTANCIA', 'Torneo de videojuegos', 'Partidas en línea después del horario, para que nadie quede por fuera.'],
  ['MIXTO', 'Reto de movimiento', 'Un mes de pausas activas y caminatas por equipos; gana la constancia.'],
  ['MIXTO', 'Reto de ideas', 'Equipos mezclados resuelven un reto interno de Háptica en una mañana.']
];

const MURAL_COLS = ['Lo que disfruté', 'Lo que me costó', 'Lo que aprendí'];
const RECON_DIMS = ['Profesional', 'Personal', 'El trabajo que no se ve'];

/* ── Persistencia ──────────────────────────────────────── */
const TALENTO_SEED = {
  counselor: {}, foco: {}, roles: { 19: ['Líder del SGI', 'Gestor(a) de Talento Humano'] },
  acuse: {}, ajustes: [], pdi: {}, conversaciones: {}, salario: {}, clima: {}, miVoz: [],
  torneos: {}, mural: { mes: '', items: [] }, muralArchivo: [], recon: [], datos: {}
};
const T = {
  get() { return { ...TALENTO_SEED, ...(DB.get('talento') || {}) }; },
  save(t) { DB.set('talento', t); },
  update(fn) { const t = T.get(); fn(t); T.save(t); return t; }
};
function hoyLocal() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
today = hoyLocal;
function mesActual() { return today().slice(0, 7); }
function nombreMes(ym) {
  const m = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const [y, mm] = ym.split('-'); return m[parseInt(mm, 10) - 1] + ' ' + y;
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function puedeGestionarTalento() { return ['admin_adm', 'admin_gerente'].includes(currentUser.role); }

/* Migración sin borrar datos existentes: Maca y Ana inactivas, María Isabel agregada. */
(function migrarEquipo() {
  try {
    const users = Users.all();
    if (!users.length) return;
    let cambio = false;
    users.forEach(u => {
      if ((u.id === 16 || u.id === 17) && u.active) { u.active = false; cambio = true; }
    });
    if (!users.find(u => u.email === 'maria.marta@haptica.co')) {
      users.push({ id: 20, name: 'María Isabel Marta', email: 'maria.marta@haptica.co', password: 'Haptica123', role: 'colaborador', cargo: 'Practicante Administrativa', area: 'Administrativa', ingreso: '2026-08-01', phone: '', active: true });
      cambio = true;
    }
    if (cambio) Users.save(users);
  } catch (e) { /* sin datos aún */ }
})();

/* ── UI helpers ────────────────────────────────────────── */
function tlSegs(level) {
  const n = NIVELES.indexOf(level) + 1;
  return `<span class="tl-segs">${[0, 1, 2, 3].map(i => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</span>`;
}
function tlHead(title, lead) {
  return `<div class="page-title">${title}</div><div class="page-subtitle">${lead}</div>`;
}
function tlField(label, value) {
  return `<div class="tl-field"><span class="tl-field-label">${label}</span><span class="tl-field-value">${value}</span></div>`;
}

/* ══════════════════════════════════════════════════════════
   MI ROL
══════════════════════════════════════════════════════════ */
function renderMiRol() {
  const u = currentUser;
  const t = T.get();
  const c = cargoDe(u.id);
  const roles = t.roles[u.id] || [];
  const acuse = t.acuse[u.id];
  const misAjustes = t.ajustes.filter(a => a.userId === u.id);

  const tarjeta = c ? `
    <div class="card mb-4">
      <div class="card-header">
        <h2><i class="ph ph-identification-badge"></i> Mi tarjeta de rol</h2>
        ${c.confirmado ? '' : '<span class="badge badge-pending">Por confirmar con Talento</span>'}
      </div>
      <div class="card-body">
        <div class="tl-role-title">${c.cargo}</div>
        <div class="tl-fields">
          ${tlField('Office', c.office)}
          ${tlField('Nivel Talent System', c.nivel)}
          ${tlField('Área / línea', c.area)}
          ${tlField('Jefe inmediato', c.jefe + (c.jefePorConfirmar ? ' <span class="badge badge-gray">por confirmar</span>' : ''))}
          ${tlField('Escala a', c.escala)}
          ${c.requisito ? tlField('Requisito legal', c.requisito) : ''}
        </div>
        <div class="tl-subhead">Habilidades y nivel esperado</div>
        <div class="text-sm text-muted mb-3">Escala: Conciencia → Operativo → Avanzado → Experto</div>
        <div class="tl-skills">
          ${c.habilidades.map(s => `
            <div class="tl-skill-row">
              <span>${s.name}${s.esp ? ' <span class="badge badge-gray">específica</span>' : ''}</span>
              <span class="tl-skill-level">${tlSegs(s.level)} ${s.level}</span>
            </div>`).join('')}
        </div>
        <div class="tl-actions">
          <button class="btn btn-outline btn-sm" onclick="descargarTarjeta()"><i class="ph ph-download-simple"></i> Descargar</button>
          <button class="btn btn-outline btn-sm" onclick="abrirAjuste()"><i class="ph ph-pencil-simple"></i> Proponer un ajuste</button>
        </div>
      </div>
    </div>` : `
    <div class="card mb-4"><div class="card-body">
      <div class="empty-state"><div class="empty-state-icon"><i class="ph ph-identification-badge"></i></div>
      <p>Tu tarjeta de rol se está terminando con Talento. Mientras tanto puedes proponer lo que debería incluir.</p>
      <button class="btn btn-outline btn-sm" onclick="abrirAjuste()" style="margin-top:12px">Proponer un ajuste</button></div>
    </div></div>`;

  return `
    ${tlHead('Mi rol', 'Qué se espera de mi cargo, qué habilidades necesito y qué roles asumo.')}
    ${tarjeta}
    <div class="grid-2" style="align-items:start">
      <div class="card">
        <div class="card-header">
          <h2>Mis roles asignados</h2>
          <span class="badge ${roles.length >= TALENTO_CONFIG.maxRoles ? 'badge-pending' : 'badge-info'}">${roles.length} de ${TALENTO_CONFIG.maxRoles} roles</span>
        </div>
        <div class="card-body">
          ${roles.length ? roles.map(r => {
            const tr = TIPOS_ROL.find(x => x.t === r);
            return `<div class="tl-list-item"><div class="font-semibold">${esc(r)}</div><div class="text-sm text-muted">${tr ? tr.f : 'Designación escrita'}</div></div>`;
          }).join('') : '<p class="text-sm text-muted">Aún no tienes roles adicionales asignados por escrito.</p>'}
          <p class="text-sm text-muted" style="margin-top:12px">El cargo es estable; el rol se asigna por escrito, tiene inicio y fin, y se evalúa.</p>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h2>Acuse de lectura</h2></div>
        <div class="card-body">
          ${acuse
            ? `<div class="tl-ok"><i class="ph ph-check-circle"></i> Confirmado el ${fmtDate(acuse)}</div>`
            : `<p class="text-sm" style="margin-bottom:12px">Leí y entiendo mi rol. El acuse queda con fecha como evidencia del SGI.</p>
               <button class="btn btn-primary btn-sm" onclick="confirmarAcuse()">Confirmar</button>`}
          ${misAjustes.length ? `<div class="tl-subhead" style="margin-top:18px">Mis ajustes propuestos</div>
            ${misAjustes.map(a => `<div class="tl-list-item"><div class="text-sm">${esc(a.text)}</div><div class="text-sm text-muted">${fmtDate(a.date)} · ${a.status === 'revisado' ? 'Revisado por Talento' : 'Enviado a Talento'}</div></div>`).join('')}` : ''}
        </div>
      </div>
    </div>`;
}

function confirmarAcuse() {
  T.update(t => { t.acuse[currentUser.id] = today(); });
  showToast('Acuse registrado', 'success');
  navigate('talento_rol');
}
function abrirAjuste() {
  openModal('Proponer un ajuste a mi perfil', `
    <div class="form-group"><label>¿Qué no refleja lo que haces hoy?</label>
      <textarea id="tl-ajuste" placeholder="Cuéntanos qué cambiarías y por qué"></textarea></div>
    <p class="text-sm text-muted">Le llega a Talento Humano. Te respondemos por este mismo canal.</p>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="enviarAjuste()">Enviar a Talento</button>
    </div>`);
}
function enviarAjuste() {
  const text = (document.getElementById('tl-ajuste').value || '').trim();
  if (!text) { showToast('Escribe qué ajustarías', 'error'); return; }
  T.update(t => { t.ajustes.push({ id: Date.now(), userId: currentUser.id, text, date: today(), status: 'nuevo' }); });
  closeModal();
  showToast('Enviado a Talento', 'success');
  navigate('talento_rol');
}
function descargarTarjeta() {
  const c = cargoDe(currentUser.id);
  if (!c) return;
  const w = window.open('', '_blank');
  if (!w) { showToast('Permite las ventanas emergentes para descargar', 'error'); return; }
  w.document.write(`<html><head><title>Tarjeta de rol · ${esc(c.cargo)}</title>
    <style>body{font-family:Arial,sans-serif;color:#003237;padding:32px}h1{font-size:22px}td{padding:6px 10px;border-bottom:1px solid #ddd;font-size:13px}.o{color:#FA4616}</style></head><body>
    <div class="o">HÁPTICA · TALENTO HUMANO</div><h1>${esc(c.cargo)}</h1>
    <p>${esc(c.office)} · ${esc(c.nivel)} · ${esc(c.area)}<br>Jefe inmediato: ${esc(c.jefe)} · Escala a: ${esc(c.escala)}</p>
    <table>${c.habilidades.map(s => `<tr><td>${esc(s.name)}</td><td>${s.level}</td></tr>`).join('')}</table>
    <script>window.print()<\/script></body></html>`);
  w.document.close();
}

/* ══════════════════════════════════════════════════════════
   MI DESARROLLO
══════════════════════════════════════════════════════════ */
function renderMiDesarrollo() {
  const u = currentUser;
  const t = T.get();
  const cId = t.counselor[u.id];
  const counselor = cId ? Users.find(cId) : null;
  const foco = t.foco[u.id] || [];
  const pdi = t.pdi[u.id] || {};
  const convs = (t.conversaciones[u.id] || []).slice().reverse();
  const acompano = Object.entries(t.counselor).filter(([, c]) => c === u.id).map(([id]) => Users.find(parseInt(id, 10))).filter(Boolean);

  return `
    ${tlHead('Mi desarrollo', 'Mi counselor, mis conversaciones y mi plan para crecer.')}
    <div class="tl-note mb-4"><i class="ph ph-info"></i> Piloto: este módulo se abre a todo el equipo cuando estén publicados los descriptores de cada habilidad.</div>

    <div class="grid-2 mb-4" style="align-items:start">
      <div class="card">
        <div class="card-header"><h2><i class="ph ph-handshake"></i> Mi counselor</h2></div>
        <div class="card-body">
          <div class="tl-person">
            <div class="tl-avatar">${counselor ? initials(counselor.name) : '?'}</div>
            <div><div class="font-semibold">${counselor ? counselor.name : 'Por asignar'}</div>
            <div class="text-sm text-muted">Me acompaña aunque cambie de proyecto o de líder.</div></div>
          </div>
          ${acompano.length ? `<div class="tl-subhead" style="margin-top:16px">Personas que acompaño</div>
            ${acompano.map(p => `<div class="tl-list-item text-sm">${p.name} · ${p.cargo}</div>`).join('')}` : ''}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h2><i class="ph ph-target"></i> Habilidades a desarrollar</h2></div>
        <div class="card-body">
          ${foco.length
            ? foco.map(f => `<span class="tl-chip on">${esc(f)}</span>`).join('')
            : '<p class="text-sm text-muted">Talento y tu counselor te asignan tus habilidades foco en la conversación de seguimiento.</p>'}
          <p class="text-sm text-muted" style="margin-top:10px">Las asigna Talento según tu plan de desarrollo (máximo ${TALENTO_CONFIG.maxFoco}).</p>
        </div>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header"><h2><i class="ph ph-chats-circle"></i> Conversación de seguimiento</h2><span class="text-sm text-muted">${TALENTO_CONFIG.conversacion}</span></div>
      <div class="card-body">
        <div class="grid-3">
          <div class="form-group"><label>Lo bueno · ¿qué funcionó?</label><textarea id="tl-c1"></textarea></div>
          <div class="form-group"><label>Lo que ajustamos · ¿qué hacemos diferente?</label><textarea id="tl-c2"></textarea></div>
          <div class="form-group"><label>Lo que sigue · ¿qué acuerdo nos llevamos?</label><textarea id="tl-c3"></textarea></div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="guardarAcuerdos()">Guardar acuerdos</button>
        ${convs.length ? `<div class="tl-subhead" style="margin-top:20px">Acuerdos guardados</div>
          ${convs.map(c => `<div class="tl-list-item">
            <div class="text-sm text-muted">${fmtDate(c.date)}</div>
            <div class="text-sm"><strong>Lo bueno:</strong> ${esc(c.bueno) || '—'}</div>
            <div class="text-sm"><strong>Lo que ajustamos:</strong> ${esc(c.ajustamos) || '—'}</div>
            <div class="text-sm"><strong>Lo que sigue:</strong> ${esc(c.sigue) || '—'}</div></div>`).join('')}` : ''}
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header"><h2><i class="ph ph-path"></i> Mi plan de desarrollo (PDI)</h2></div>
      <div class="card-body">
        <div class="grid-2">
          <div class="form-group"><label>Mis motivaciones</label><textarea id="tl-mot">${esc(pdi.motivaciones || '')}</textarea></div>
          <div class="form-group"><label>Roles que quiero asumir o soltar</label><textarea id="tl-rol">${esc(pdi.roles || '')}</textarea></div>
        </div>
        <div class="tl-subhead">Cómo voy a crecer</div>
        <div class="grid-4 mb-3">
          ${[['Un proyecto', 'Practicar en un reto real'], ['Mentoría', 'Aprender de alguien con más nivel'], ['Formación', 'Curso, taller o lectura guiada'], ['Un rol nuevo', 'Asumirlo por escrito, con inicio y fin']]
            .map(([a, d]) => `<div class="tl-mini"><div class="font-semibold text-sm">${a}</div><div class="text-sm text-muted">${d}</div></div>`).join('')}
        </div>
        <button class="btn btn-primary btn-sm" onclick="guardarPDI()">Guardar mi plan</button>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><h2><i class="ph ph-flag-checkered"></i> Lo que me dejaron los cierres de proyecto</h2></div>
      <div class="card-body"><p class="text-sm text-muted">Aquí llegan las tres preguntas de cada cierre (lo bueno, lo que ajustamos, lo que sigue) para conversarlas con mi counselor.</p></div>
    </div>`;
}
function guardarAcuerdos() {
  const v = id => (document.getElementById(id).value || '').trim();
  const c = { date: today(), bueno: v('tl-c1'), ajustamos: v('tl-c2'), sigue: v('tl-c3') };
  if (!c.bueno && !c.ajustamos && !c.sigue) { showToast('Escribe al menos un acuerdo', 'error'); return; }
  T.update(t => { (t.conversaciones[currentUser.id] = t.conversaciones[currentUser.id] || []).push(c); });
  showToast('Acuerdos guardados', 'success');
  navigate('talento_desarrollo');
}
function guardarPDI() {
  const motivaciones = document.getElementById('tl-mot').value.trim();
  const roles = document.getElementById('tl-rol').value.trim();
  T.update(t => { t.pdi[currentUser.id] = { motivaciones, roles, date: today() }; });
  showToast('Plan guardado', 'success');
}

/* ══════════════════════════════════════════════════════════
   CLIMA Y CULTURA
══════════════════════════════════════════════════════════ */
let _climaTab = 'torneos';
function irClima(tab) { _climaTab = tab; navigate('talento_clima'); }
function renderClima() {
  const u = currentUser;
  const t = T.get();
  const vozHecha = !!MiVoz.vigente(u.id, mesActual());
  const misTorneos = Object.entries(t.torneos).filter(([, ids]) => ids.includes(u.id)).map(([k]) => k);
  const mural = t.mural.mes === mesActual() ? t.mural.items : [];
  const misAportes = mural.filter(m => m.autor === u.id);
  const recibidos = t.recon.filter(r => r.to === u.id).slice().reverse();
  const nuevosRecon = recibidos.filter(r => !r.visto).length;
  

  const tabs = [
    ['torneos', 'ph-trophy', 'Torneos y retos', misTorneos.length ? misTorneos.length + ' inscrito' + (misTorneos.length > 1 ? 's' : '') : 'Inscríbete'],
    ['responder', 'ph-heart', 'Mi voz', vozHecha ? 'Registrada este mes' : 'Elige la de ' + nombreMes(mesActual()).split(' ')[0]],
    ['mural', 'ph-note-pencil', 'Mural del mes', misAportes.length ? misAportes.length + ' aporte' + (misAportes.length > 1 ? 's' : '') : 'Sin aportes'],
    ['recon', 'ph-star', 'Reconocimientos', nuevosRecon ? nuevosRecon + ' nuevo' + (nuevosRecon > 1 ? 's' : '') : recibidos.length + ' recibido' + (recibidos.length === 1 ? '' : 's')]
  ];
  const tab = tabs.some(x => x[0] === _climaTab) ? _climaTab : 'torneos';
  if (tab === 'recon' && nuevosRecon) T.update(tt => { tt.recon.forEach(r => { if (r.to === u.id) r.visto = true; }); });

  let body = '';
  if (tab === 'torneos') body = `
    <div class="tl-hero">
      <div class="tl-hero-head">
        <div><div class="tl-hero-kicker">PROPUESTA · FECHAS POR DEFINIR</div>
        <div class="tl-hero-title">Conectémonos entre front y back, en la oficina y a distancia</div></div>
        <div class="tl-hero-count">${misTorneos.length}<span>${misTorneos.length === 1 ? 'inscripción' : 'inscripciones'}</span></div>
      </div>
      <div class="tl-torneos">
        ${TORNEOS.map(([k, n, d]) => {
          const on = misTorneos.includes(n);
          return `<div class="tl-torneo ${on ? 'on' : ''}">
            <div class="tl-torneo-k">${k}</div><div class="font-semibold">${n}</div>
            <div class="text-sm tl-torneo-d">${d}</div>
            <button class="btn btn-sm ${on ? 'btn-primary' : 'btn-outline tl-btn-light'}" onclick="toggleTorneo('${n}')">${on ? 'Inscrito ✓' : 'Inscribirme'}</button>
          </div>`;
        }).join('')}
      </div>
    </div>`;

  if (tab === 'responder') body = renderMiVoz() + renderEncuestaClima();

  if (tab === 'mural') body = `
    <div class="grid-2" style="align-items:start">
      <div class="card"><div class="card-body">
        <p class="text-sm text-muted mb-3">Lo leemos entre todos en el tráfico de ${nombreMes(mesActual())} y luego se archiva.</p>
        <div class="form-group"><label>¿Sobre qué?</label>
          <select id="tl-mcol">${MURAL_COLS.map(c => `<option>${c}</option>`).join('')}</select></div>
        <div class="form-group"><label>Tu aporte</label><textarea id="tl-mtext" placeholder="Escribe en una o dos frases"></textarea></div>
        <div class="tl-row"><label class="tl-check"><input type="checkbox" id="tl-manon" checked> De forma anónima</label>
        <button class="btn btn-primary btn-sm" onclick="aportarMural()">Aportar</button></div>
      </div></div>
      <div class="card"><div class="card-header"><h2>Mis aportes</h2></div><div class="card-body">
        ${misAportes.length ? misAportes.map(m => `<div class="tl-list-item text-sm"><strong>${m.col}</strong> · ${esc(m.text)}<div class="text-muted">${m.anon ? 'Anónimo' : 'Con tu nombre'}</div></div>`).join('') : '<p class="text-sm text-muted">Todavía no has aportado este mes. Solo tú ves lo que aportas.</p>'}
      </div></div>
    </div>`;

  if (tab === 'recon') body = `
    <div class="grid-2" style="align-items:start">
      <div class="card"><div class="card-body">
        <p class="text-sm text-muted mb-3">Le llega solo a esa persona: lo ve en Inicio y aquí. No hay ranking.</p>
        <div class="grid-2">
          <div class="form-group"><label>Para</label>
            <select id="tl-rto"><option value="">Elige a alguien</option>${Users.all().filter(x => x.active && x.id !== u.id).map(x => `<option value="${x.id}">${x.name}</option>`).join('')}</select></div>
          <div class="form-group"><label>Lo reconozco por lo</label>
            <select id="tl-rdim">${RECON_DIMS.map(d => `<option>${d}</option>`).join('')}</select></div>
        </div>
        <div class="form-group"><label>Mensaje</label><textarea id="tl-rtext" placeholder="Qué hizo y por qué importa"></textarea></div>
        <button class="btn btn-primary btn-sm" onclick="enviarRecon()">Enviar reconocimiento</button>
      </div></div>
      <div class="card"><div class="card-header"><h2>Mis reconocimientos</h2></div><div class="card-body">
        ${recibidos.length ? recibidos.map(r => { const de = Users.find(r.from); return `<div class="tl-list-item text-sm"><span class="badge badge-info">${r.dim}</span> ${esc(r.text)}<div class="text-muted">${de ? de.name : ''} · ${fmtDate(r.date)}</div></div>`; }).join('') : '<p class="text-sm text-muted">Cuando alguien te reconozca, lo verás aquí.</p>'}
      </div></div>
    </div>`;

  return `
    <div class="tl-row mb-3" style="align-items:flex-start">
      <div>${tlHead('Clima y cultura', 'Juega, cuéntanos cómo estás, aporta y reconoce. Todo a un clic.')}</div>
      ${TALENTO_CONFIG.staffitUrl
        ? `<a class="btn btn-outline btn-sm" href="${TALENTO_CONFIG.staffitUrl}" target="_blank" rel="noopener"><i class="ph ph-gauge"></i> Mi carga en Staffit</a>`
        : `<span class="badge badge-gray" title="Se registra en Staffit con tus horas">Mi carga · enlace a Staffit por configurar</span>`}
    </div>
    <div class="tl-tiles mb-4">
      ${tabs.map(([k, ic, n, s]) => `
        <button class="tl-tile ${k === tab ? 'on' : ''}" onclick="irClima('${k}')">
          <i class="ph ${ic}"></i><span><span class="tl-tile-n">${n}</span><span class="tl-tile-s">${s}</span></span>
        </button>`).join('')}
    </div>
    ${body}`;
}

/* ══════════════════════════════════════════════════════════
   MI VOZ · una elección por mes (TALENTO › Clima y cultura)
   Registro por colaborador y mes. En Firebase: colección "miVoz",
   documento con id `${userId}_${YYYY-MM}` creado una sola vez
   (ver reglas sugeridas en FIREBASE-MI-VOZ.md).
══════════════════════════════════════════════════════════ */
const MiVoz = {
  idDe(userId, ym) { return userId + '_' + ym; },
  todos() { return T.get().miVoz || []; },
  vigente(userId, ym) { return MiVoz.todos().find(r => r.userId === userId && r.mes === ym && r.estado === 'registrado') || null; },
  delAnio(userId, anio) { return MiVoz.todos().filter(r => r.userId === userId && r.anio === anio && r.estado === 'registrado'); },
  registrar(user, opcionId) {
    const ym = mesActual();
    const op = MI_VOZ_OPCIONES.find(o => o.id === opcionId);
    if (!op) return { ok: false, error: 'Opción no válida' };
    let res;
    T.update(t => {
      t.miVoz = t.miVoz || [];
      // Control de duplicados al guardar (no solo en la pantalla)
      if (t.miVoz.some(r => r.userId === user.id && r.mes === ym && r.estado === 'registrado')) {
        res = { ok: false, error: 'Ya registraste tu elección de este mes' };
        return;
      }
      const reg = {
        id: MiVoz.idDe(user.id, ym), userId: user.id, nombre: user.name, correo: user.email,
        opcion: op.id, opcionNombre: op.n, mes: ym, anio: parseInt(ym.slice(0, 4), 10),
        fechaHora: new Date().toISOString(), estado: 'registrado'
      };
      t.miVoz.push(reg);
      res = { ok: true, registro: reg };
    });
    return res;
  },
  // Procedimiento administrativo autorizado: el registro no se borra, queda "anulado" con trazabilidad.
  anular(userId, ym, admin, motivo) {
    T.update(t => {
      const r = (t.miVoz || []).find(x => x.userId === userId && x.mes === ym && x.estado === 'registrado');
      if (r) { r.estado = 'anulado'; r.anuladoPor = admin.email; r.anuladoEn = new Date().toISOString(); r.motivo = motivo || ''; r.id = r.id + '_anulado_' + Date.now(); }
    });
  },
  // Meses consecutivos con la misma opción (la racha más larga del año)
  continuidad(userId, anio) {
    const porMes = {};
    MiVoz.delAnio(userId, anio).forEach(r => { porMes[parseInt(r.mes.slice(5, 7), 10)] = r.opcion; });
    let mejor = { opcion: null, meses: 0 }, actual = { opcion: null, meses: 0 };
    for (let m = 1; m <= 12; m++) {
      const o = porMes[m];
      if (o && o === actual.opcion) actual.meses++;
      else actual = { opcion: o || null, meses: o ? 1 : 0 };
      if (actual.meses > mejor.meses) mejor = { ...actual };
    }
    return mejor;
  }
};
let _miVozSel = null;

function renderMiVoz() {
  const u = currentUser;
  const ym = mesActual();
  const reg = MiVoz.vigente(u.id, ym);
  if (reg) {
    const op = MI_VOZ_OPCIONES.find(o => o.id === reg.opcion) || {};
    return `
      <div class="tl-voz-done">
        <div class="tl-voz-done-icon" style="--c:${op.c || 'var(--primary)'}"><i class="ph ${op.ic || 'ph-heart'}"></i></div>
        <div>
          <div class="tl-voz-done-title">Tu voz cuenta. Hemos registrado tu elección de este mes.</div>
          <div class="text-sm">Elegiste <strong>${op.n || reg.opcionNombre}</strong> para ${nombreMes(ym)}.</div>
          <div class="text-sm text-muted">Es una preferencia: nos ayuda a decidir qué beneficios priorizar, no es una aprobación del beneficio. El ${diaApertura()} se abre la elección de ${nombreMes(mesSiguiente(ym))}.</div>
        </div>
      </div>`;
  }
  return `
    <div class="card tl-respond">
      <div class="card-body">
        <div class="tl-voz-head">
          <div>
            <div class="tl-voz-kicker">MI VOZ · ${nombreMes(ym).toUpperCase()}</div>
            <div class="tl-voz-title">Este mes, ¿qué te haría sentir más reconocido por tu trabajo?</div>
            <div class="text-sm text-muted">Elige una opción. Puedes repetirla los meses que quieras.</div>
          </div>
        </div>
        <div class="tl-voz-grid" role="radiogroup" aria-label="Opciones de Mi voz">
          ${MI_VOZ_OPCIONES.map(o => `
            <button type="button" role="radio" aria-checked="${_miVozSel === o.id}" class="tl-voz-op ${_miVozSel === o.id ? 'on' : ''}" style="--c:${o.c}" onclick="elegirMiVoz('${o.id}')">
              <span class="tl-voz-ic"><i class="ph ${o.ic}"></i></span>
              <span class="tl-voz-n">${o.n}</span>
              <span class="tl-voz-d">${o.d}</span>
              <span class="tl-voz-check"><i class="ph ph-check"></i></span>
            </button>`).join('')}
        </div>
        <div class="tl-row" style="margin-top:14px">
          <span class="text-sm text-muted">${_miVozSel ? 'Elegiste: <strong>' + MI_VOZ_OPCIONES.find(o => o.id === _miVozSel).n + '</strong>' : 'Toca una opción para elegirla.'}</span>
          <button class="btn btn-primary btn-sm" ${_miVozSel ? '' : 'disabled'} onclick="confirmarMiVoz()">Registrar mi elección</button>
        </div>
      </div>
    </div>`;
}
function elegirMiVoz(id) { _miVozSel = id; irClima('responder'); }
function confirmarMiVoz() {
  const op = MI_VOZ_OPCIONES.find(o => o.id === _miVozSel);
  if (!op) return;
  openModal('Confirmar mi elección', `
    <div class="tl-voz-confirm" style="--c:${op.c}">
      <span class="tl-voz-ic"><i class="ph ${op.ic}"></i></span>
      <div><div class="font-semibold">${op.n}</div><div class="text-sm text-muted">${op.d}</div></div>
    </div>
    <p class="text-sm" style="margin-top:14px">Es tu elección para <strong>${nombreMes(mesActual())}</strong>. Después de registrarla no se puede cambiar este mes.</p>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Volver</button>
      <button class="btn btn-primary" onclick="guardarMiVoz()">Sí, registrar</button>
    </div>`);
}
function guardarMiVoz() {
  const res = MiVoz.registrar(currentUser, _miVozSel);
  closeModal();
  _miVozSel = null;
  showToast(res.ok ? 'Tu voz cuenta' : res.error, res.ok ? 'success' : 'error');
  irClima('responder');
}
function mesSiguiente(ym) {
  let [y, m] = ym.split('-').map(Number); m++; if (m > 12) { m = 1; y++; }
  return y + '-' + String(m).padStart(2, '0');
}
function diaApertura() { return '1 de ' + nombreMes(mesSiguiente(mesActual())).split(' ')[0]; }

/* Encuesta de clima (marzo 2027): visible hasta responderla. No se simula. */
function renderEncuestaClima() {
  const u = currentUser;
  if (T.get().clima[u.id]) return '';
  const abierta = today() >= TALENTO_CONFIG.climaAbre;
  const url = TALENTO_CONFIG.climaUrl;
  let accion = `<span class="badge badge-gray">Próximamente</span>`;
  if (abierta && url) accion = `<a class="btn btn-primary btn-sm" href="${url}" target="_blank" rel="noopener">Responder</a>
      <button class="btn btn-outline btn-sm" onclick="marcarClimaRespondida()">Ya la respondí</button>`;
  else if (abierta) accion = `<span class="badge badge-pending">Enlace por configurar</span>`;
  return `
    <div class="card" style="margin-top:12px"><div class="card-body tl-row">
      <div><div class="font-semibold"><i class="ph ph-thermometer-simple"></i> Encuesta de clima ${abierta ? '' : '· próximamente'}</div>
      <div class="text-sm text-muted">Anónima. Fecha prevista: ${nombreMes(TALENTO_CONFIG.climaAbre.slice(0, 7))}.</div></div>
      <div class="tl-row" style="gap:8px">${accion}</div>
    </div></div>`;
}
function marcarClimaRespondida() {
  T.update(t => { t.clima[currentUser.id] = new Date().toISOString(); });
  showToast('Gracias por responder', 'success');
  irClima('responder');
}

/* Seguimiento administrativo de Mi voz (Panel Admin › Talento) */
let _vozMesAdmin = null;
function renderAdminMiVoz() {
  const ym = _vozMesAdmin || mesActual();
  const anio = parseInt(ym.slice(0, 4), 10);
  const activos = Users.all().filter(u => u.active);
  const regs = MiVoz.todos().filter(r => r.mes === ym && r.estado === 'registrado');
  const respondieron = activos.filter(u => regs.some(r => r.userId === u.id));
  const pendientes = activos.filter(u => !regs.some(r => r.userId === u.id));
  const meses = Array.from({ length: 12 }, (_, i) => anio + '-' + String(i + 1).padStart(2, '0'));
  const opcionesMes = [...new Set(MiVoz.todos().map(r => r.mes).concat(mesActual()))].sort().reverse();
  const abrev = id => { const o = MI_VOZ_OPCIONES.find(x => x.id === id); return o ? o : null; };
  return `
    <div class="card mb-4">
      <div class="card-header"><h2>Mi voz · ${nombreMes(ym)}</h2>
        <select onchange="_vozMesAdmin=this.value; irATabTalento()">${opcionesMes.map(m => `<option value="${m}" ${m === ym ? 'selected' : ''}>${nombreMes(m)}</option>`).join('')}</select>
      </div>
      <div class="card-body">
        <div class="grid-3 mb-4">
          <div class="tl-mini"><div class="text-sm text-muted">Respondieron</div><div class="tl-big">${respondieron.length} <span class="text-sm text-muted">de ${activos.length}</span></div></div>
          <div class="tl-mini"><div class="text-sm text-muted">Pendientes</div><div class="tl-big">${pendientes.length}</div></div>
          <div class="tl-mini"><div class="text-sm text-muted">Opción más elegida</div><div class="font-semibold">${(() => { const c = MI_VOZ_OPCIONES.map(o => [o.n, regs.filter(r => r.opcion === o.id).length]).sort((a, b) => b[1] - a[1])[0]; return c && c[1] ? c[0] + ' (' + c[1] + ')' : '—'; })()}</div></div>
        </div>
        <div class="grid-2" style="align-items:start">
          <div>
            <div class="tl-subhead">Cuántos eligieron cada opción</div>
            ${MI_VOZ_OPCIONES.map(o => { const n = regs.filter(r => r.opcion === o.id).length; const pct = activos.length ? Math.round(n / activos.length * 100) : 0; return `
              <div class="tl-bar-row"><span class="text-sm">${o.n}</span><span class="tl-bar"><span style="width:${pct}%;background:${o.c}"></span></span><strong class="text-sm">${n}</strong></div>`; }).join('')}
          </div>
          <div>
            <div class="tl-subhead">Pendientes (${pendientes.length})</div>
            <div class="text-sm">${pendientes.map(p => p.name).join(' · ') || 'Todos respondieron.'}</div>
          </div>
        </div>
      </div>
    </div>
    <div class="card mb-4">
      <div class="card-header"><h2>Historial ${anio} y continuidad</h2><span class="text-sm text-muted">Solo administradores</span></div>
      <div class="card-body" style="padding:0"><div class="table-wrap"><table class="tl-hist">
        <thead><tr><th>Persona</th>${meses.map(m => `<th>${['E','F','M','A','M','J','J','A','S','O','N','D'][parseInt(m.slice(5), 10) - 1]}</th>`).join('')}<th>Continuidad</th><th></th></tr></thead>
        <tbody>${activos.map(u => {
          const cont = MiVoz.continuidad(u.id, anio);
          const reg = MiVoz.vigente(u.id, ym);
          return `<tr><td><strong>${u.name}</strong></td>
            ${meses.map(m => { const r = MiVoz.vigente(u.id, m); const o = r && abrev(r.opcion); return `<td>${o ? `<span class="tl-dot" style="background:${o.c}" title="${o.n}"></span>` : ''}</td>`; }).join('')}
            <td class="text-sm">${cont.meses ? (abrev(cont.opcion) || {}).n + ' · ' + cont.meses + (cont.meses === 1 ? ' mes' : ' meses') : '—'}</td>
            <td>${reg ? `<button class="btn btn-outline btn-sm" onclick="anularMiVoz(${u.id}, '${ym}')">Anular ${nombreMes(ym).split(' ')[0]}</button>` : ''}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
      <div class="tl-legend">${MI_VOZ_OPCIONES.map(o => `<span><span class="tl-dot" style="background:${o.c}"></span>${o.n}</span>`).join('')}</div>
      </div>
    </div>`;
}
function anularMiVoz(userId, ym) {
  const p = Users.find(userId);
  openModal('Anular elección de Mi voz', `
    <p class="text-sm">Vas a anular la elección de <strong>${p ? p.name : ''}</strong> en ${nombreMes(ym)}. El registro no se borra: queda como anulado con tu nombre y la fecha, y la persona puede elegir de nuevo este mes.</p>
    <div class="form-group"><label>Motivo</label><input type="text" id="tl-anula-motivo" placeholder="Por ejemplo: la persona pidió corregir su elección"></div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="confirmarAnulacion(${userId}, '${ym}')">Anular</button>
    </div>`);
}
function confirmarAnulacion(userId, ym) {
  const motivo = (document.getElementById('tl-anula-motivo').value || '').trim();
  if (!motivo) { showToast('Escribe el motivo', 'error'); return; }
  MiVoz.anular(userId, ym, currentUser, motivo);
  closeModal(); showToast('Elección anulada', 'success'); irATabTalento();
}

function toggleTorneo(n) {
  T.update(t => {
    const ids = t.torneos[n] || [];
    t.torneos[n] = ids.includes(currentUser.id) ? ids.filter(x => x !== currentUser.id) : ids.concat(currentUser.id);
  });
  irClima('torneos');
}
function aportarMural() {
  const text = document.getElementById('tl-mtext').value.trim();
  if (!text) { showToast('Escribe tu aporte', 'error'); return; }
  const col = document.getElementById('tl-mcol').value;
  const anon = document.getElementById('tl-manon').checked;
  T.update(t => {
    if (t.mural.mes !== mesActual()) t.mural = { mes: mesActual(), items: [] };
    t.mural.items.push({ id: Date.now(), autor: currentUser.id, anon, col, text, date: today() });
  });
  showToast('Aporte enviado al mural', 'success');
  irClima('mural');
}
function enviarRecon() {
  const to = parseInt(document.getElementById('tl-rto').value, 10);
  const text = document.getElementById('tl-rtext').value.trim();
  if (!to || !text) { showToast('Elige a la persona y escribe el mensaje', 'error'); return; }
  const dim = document.getElementById('tl-rdim').value;
  T.update(t => { t.recon.push({ id: Date.now(), from: currentUser.id, to, dim, text, date: today(), visto: false }); });
  showToast('Reconocimiento enviado', 'success');
  irClima('recon');
}

/* ══════════════════════════════════════════════════════════
   EQUIPO Y ROLES (EMPRESA)
══════════════════════════════════════════════════════════ */
function renderEquipo() {
  const activos = Users.all().filter(u => u.active);
  const porCargo = {};
  activos.forEach(u => { const c = cargoDe(u.id); const k = c ? c.key : '_sin'; (porCargo[k] = porCargo[k] || []).push(u); });
  const grupo = office => Object.entries(CARGOS).filter(([, c]) => c.office.startsWith(office)).map(([k, c]) => `
    <div class="tl-list-item">
      <div class="tl-row"><span class="font-semibold">${c.cargo}</span><span class="badge badge-gray">${c.nivel}</span></div>
      <div class="text-sm text-muted">${(porCargo[k] || []).map(p => p.name).join(' · ') || 'Sin personas asignadas hoy'}</div>
    </div>`).join('');

  return `
    ${tlHead('Equipo y roles', 'Quién es quién, qué rol asume cada persona y a quién acudir.')}
    <div class="tabs mb-4">
      <div class="tab active" onclick="switchTab('eq','cargos',this)">Cargos y personas</div>
      <div class="tab" onclick="switchTab('eq','roles',this)">Roles que se asumen</div>
      <div class="tab" onclick="switchTab('eq','acudo',this)">¿A quién acudo?</div>
    </div>
    <div id="eq-tab-cargos">
      <div class="grid-2" style="align-items:start">
        <div class="card"><div class="card-header"><h2>Front office</h2></div><div class="card-body">${grupo('Front')}</div></div>
        <div class="card"><div class="card-header"><h2>Back office</h2></div><div class="card-body">${grupo('Back')}
          ${porCargo._sin ? `<div class="tl-list-item"><div class="font-semibold">Perfil en construcción</div><div class="text-sm text-muted">${porCargo._sin.map(p => p.name).join(' · ')}</div></div>` : ''}
        </div></div>
      </div>
    </div>
    <div id="eq-tab-roles" class="hidden">
      <div class="grid-3">${TIPOS_ROL.map(r => `<div class="card"><div class="card-body"><div class="font-semibold">${r.t}</div><div class="text-sm text-muted" style="margin:6px 0">${r.d}</div><span class="badge badge-gray">${r.f}</span></div></div>`).join('')}</div>
    </div>
    <div id="eq-tab-acudo" class="hidden">
      <div class="card"><div class="card-body" style="padding:0"><div class="table-wrap"><table>
        <thead><tr><th>Necesito</th><th>Responde</th><th>Tiempo de respuesta</th></tr></thead>
        <tbody>${A_QUIEN_ACUDO.map(a => `<tr><td>${a.t}</td><td>${a.r}</td><td>${a.tr}</td></tr>`).join('')}</tbody>
      </table></div></div></div>
    </div>`;
}

/* ══════════════════════════════════════════════════════════
   INICIO: actualización de datos + reconocimientos nuevos
══════════════════════════════════════════════════════════ */
const _renderHomeBase = renderHome;
renderHome = function () {
  const u = currentUser;
  const t = T.get();
  const nuevos = t.recon.filter(r => r.to === u.id && !r.visto);
  let extra = '';
  if (!t.datos[u.id]) extra += `
    <div class="tl-banner tl-banner-datos mb-4">
      <i class="ph ph-identification-card"></i>
      <div style="flex:1"><div class="font-semibold">Bienvenido a PULSO: actualiza tus datos</div>
      <div class="text-sm">Revisa tu dirección, pasaporte, contacto de emergencia y hoja de vida. Toma 3 minutos.</div></div>
      <button class="btn btn-primary btn-sm" onclick="navigate('perfil')">Actualizar</button>
      <button class="btn btn-outline btn-sm" onclick="marcarDatosAlDia()">Mis datos están al día</button>
    </div>`;
  if (nuevos.length) extra += `
    <div class="tl-banner tl-banner-star mb-4">
      <i class="ph ph-star"></i>
      <div style="flex:1"><div class="font-semibold">${nuevos.length === 1 ? 'Recibiste un reconocimiento' : 'Recibiste ' + nuevos.length + ' reconocimientos'}</div>
      <div class="text-sm">${esc(nuevos[0].text)}</div></div>
      <button class="btn btn-primary btn-sm" onclick="verReconocimientos()">Ver</button>
    </div>`;
  const html = _renderHomeBase();
  const i = html.indexOf('<div class="grid-4 mb-4">');
  return i > -1 ? html.slice(0, i) + extra + html.slice(i) : extra + html;
};
function marcarDatosAlDia() {
  T.update(t => { t.datos[currentUser.id] = today(); });
  navigate('home');
}
function verReconocimientos() {
  T.update(t => { t.recon.forEach(r => { if (r.to === currentUser.id) r.visto = true; }); });
  irClima('recon');
}
const _savePersonalDataBase = savePersonalData;
savePersonalData = function () {
  const r = _savePersonalDataBase.apply(this, arguments);
  T.update(t => { t.datos[currentUser.id] = today(); });
  return r;
};

/* ══════════════════════════════════════════════════════════
   PANEL ADMIN › TALENTO
══════════════════════════════════════════════════════════ */
function renderAdminTalento() {
  const t = T.get();
  const activos = Users.all().filter(u => u.active);
    const mural = t.mural.mes === mesActual() ? t.mural.items : [];
  const reconMes = t.recon.filter(r => r.date.slice(0, 7) === mesActual());
  const ajustesNuevos = t.ajustes.filter(a => a.status === 'nuevo');

  return `
    ${renderAdminMiVoz()}
    <div class="card mb-4">
      <div class="card-header"><h2>Personas · counselor, habilidades foco y roles</h2></div>
      <div class="card-body" style="padding:0"><div class="table-wrap"><table>
        <thead><tr><th>Persona</th><th>Cargo v1.3</th><th>Counselor</th><th>Habilidades foco</th><th>Roles</th><th>Acuse</th><th>Datos</th></tr></thead>
        <tbody>${activos.map(u => {
          const c = cargoDe(u.id);
          return `<tr>
            <td><strong>${u.name}</strong></td>
            <td>${c ? c.cargo : '<span class="badge badge-pending">Sin perfil</span>'}${c && !c.confirmado ? ' <span class="badge badge-pending">confirmar</span>' : ''}</td>
            <td><select onchange="asignarCounselor(${u.id}, this.value)"><option value="">Por asignar</option>${activos.filter(x => x.id !== u.id).map(x => `<option value="${x.id}" ${t.counselor[u.id] === x.id ? 'selected' : ''}>${x.name}</option>`).join('')}</select></td>
            <td><button class="btn btn-outline btn-sm" onclick="abrirFoco(${u.id})">${(t.foco[u.id] || []).length} / ${TALENTO_CONFIG.maxFoco}</button></td>
            <td><button class="btn btn-outline btn-sm" onclick="abrirRoles(${u.id})">${(t.roles[u.id] || []).length} / ${TALENTO_CONFIG.maxRoles}</button></td>
            <td>${t.acuse[u.id] ? fmtDate(t.acuse[u.id]) : '—'}</td>
            <td>${t.datos[u.id] ? '<span class="badge badge-approved">Al día</span>' : '<span class="badge badge-gray">Pendiente</span>'}</td>
          </tr>`;
        }).join('')}</tbody>
      </table></div></div>
    </div>

    <div class="grid-2 mb-4" style="align-items:start">
      <div class="card">
        <div class="card-header"><h2>Ajustes a perfiles propuestos (${ajustesNuevos.length})</h2></div>
        <div class="card-body">
          ${t.ajustes.length ? t.ajustes.slice().reverse().map(a => { const p = Users.find(a.userId); return `<div class="tl-list-item">
            <div class="text-sm"><strong>${p ? p.name : ''}</strong> · ${fmtDate(a.date)}</div>
            <div class="text-sm">${esc(a.text)}</div>
            ${a.status === 'nuevo' ? `<button class="btn btn-outline btn-sm" style="margin-top:6px" onclick="marcarAjuste(${a.id})">Marcar revisado</button>` : '<span class="badge badge-approved">Revisado</span>'}
          </div>`; }).join('') : '<p class="text-sm text-muted">Sin ajustes propuestos.</p>'}
        </div>
      </div>
    </div>

    <div class="grid-2" style="align-items:start">
      <div class="card">
        <div class="card-header"><h2>Mural de ${nombreMes(mesActual())} · para el tráfico</h2>
          ${mural.length ? `<button class="btn btn-outline btn-sm" onclick="cerrarMural()">Cerrar y archivar</button>` : ''}</div>
        <div class="card-body">
          ${MURAL_COLS.map(col => `<div class="tl-subhead">${col}</div>${mural.filter(m => m.col === col).map(m => { const p = Users.find(m.autor); return `<div class="tl-list-item text-sm">${esc(m.text)}<div class="text-muted">${m.anon ? 'Anónimo' : (p ? p.name : '')}</div></div>`; }).join('') || '<p class="text-sm text-muted">—</p>'}`).join('')}
          <p class="text-sm text-muted" style="margin-top:10px">Flujo: se aporta durante el mes → se lee en el tráfico → se cierra y archiva. Archivados: ${t.muralArchivo.length}.</p>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h2>Reconocimientos y torneos</h2></div>
        <div class="card-body">
          <div class="tl-subhead">Reconocimientos este mes (${reconMes.length})</div>
          ${RECON_DIMS.map(d => `<div class="tl-row tl-list-item text-sm"><span>${d}</span><strong>${reconMes.filter(r => r.dim === d).length}</strong></div>`).join('')}
          <p class="text-sm text-muted">Se muestran por tipo, no por persona: no hay ranking.</p>
          <div class="tl-subhead" style="margin-top:14px">Inscritos a torneos y retos</div>
          ${TORNEOS.map(([, n]) => { const ids = t.torneos[n] || []; return `<div class="tl-list-item text-sm"><strong>${n}</strong> (${ids.length})<div class="text-muted">${ids.map(id => (Users.find(id) || {}).name).filter(Boolean).join(' · ') || '—'}</div></div>`; }).join('')}
        </div>
      </div>
    </div>`;
}
function asignarCounselor(userId, val) {
  T.update(t => { if (val) t.counselor[userId] = parseInt(val, 10); else delete t.counselor[userId]; });
  showToast('Counselor actualizado', 'success');
}
function abrirSeleccion(titulo, opciones, actuales, max, guardarFn) {
  openModal(titulo, `
    <p class="text-sm text-muted mb-3">Elige máximo ${max}.</p>
    ${opciones.map(o => `<label class="tl-check" style="display:flex;margin-bottom:8px"><input type="checkbox" class="tl-sel" value="${esc(o)}" ${actuales.includes(o) ? 'checked' : ''}> ${esc(o)}</label>`).join('')}
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="${guardarFn}">Guardar</button>
    </div>`);
}
function leerSeleccion(max) {
  const v = [...document.querySelectorAll('.tl-sel:checked')].map(x => x.value);
  if (v.length > max) { showToast('Máximo ' + max, 'error'); return null; }
  return v;
}
function abrirFoco(userId) {
  const c = cargoDe(userId);
  const ops = c ? c.habilidades.map(h => h.name) : SK_BACK.concat(SK_FRONT.filter(s => !SK_BACK.includes(s)));
  abrirSeleccion('Habilidades foco · ' + Users.find(userId).name, ops, T.get().foco[userId] || [], TALENTO_CONFIG.maxFoco, `guardarFoco(${userId})`);
}
function guardarFoco(userId) {
  const v = leerSeleccion(TALENTO_CONFIG.maxFoco); if (!v) return;
  T.update(t => { t.foco[userId] = v; }); closeModal(); showToast('Habilidades asignadas', 'success'); irATabTalento();
}
function abrirRoles(userId) {
  abrirSeleccion('Roles asignados · ' + Users.find(userId).name, TIPOS_ROL.map(r => r.t), T.get().roles[userId] || [], TALENTO_CONFIG.maxRoles, `guardarRoles(${userId})`);
}
function guardarRoles(userId) {
  const v = leerSeleccion(TALENTO_CONFIG.maxRoles); if (!v) return;
  T.update(t => { t.roles[userId] = v; }); closeModal(); showToast('Roles actualizados', 'success'); irATabTalento();
}
function marcarAjuste(id) {
  T.update(t => { const a = t.ajustes.find(x => x.id === id); if (a) a.status = 'revisado'; });
  irATabTalento();
}
function cerrarMural() {
  T.update(t => { t.muralArchivo.push({ ...t.mural, cerrado: today() }); t.mural = { mes: mesActual(), items: [] }; });
  showToast('Mural archivado', 'success'); irATabTalento();
}
function irATabTalento() {
  navigate('admin');
  const tab = [...document.querySelectorAll('.admin-tabs .tab')].find(x => x.textContent.trim().startsWith('Talento'));
  if (tab) switchTab('adm', 'talento', tab);
}

/* Agrega la pestaña Talento al Panel Admin (Coordinación Administrativa y Gerencia). */
const _renderAdminBase = renderAdmin;
renderAdmin = function () {
  let html = _renderAdminBase();
  if (!puedeGestionarTalento()) return html;
  html = html.replace('<div class="tab" onclick="switchTab(\'adm\',\'usuarios\',this)">',
    `<div class="tab" onclick="switchTab('adm','talento',this)">Talento</div><div class="tab" onclick="switchTab('adm','usuarios',this)">`);
  return html + `<div id="adm-tab-talento" class="hidden">${renderAdminTalento()}</div>`;
};
