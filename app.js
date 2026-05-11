// ============================================================
//  PATITAS SOACHA — app.js
// ============================================================

// ── DATA ────────────────────────────────────────────────────

const adopcionData = [
  { id:'a1', name:'Luna',   tipo:'gato',  edad:'1 año',   barrio:'Ciudad Verde', emoji:'🐱', status:'adopcion', desc:'Muy cariñosa y juguetona. Vacunada y desparasitada. Ideal para apartamentos.', contacto:'310 555 0101' },
  { id:'a2', name:'Rex',    tipo:'perro', edad:'3 años',  barrio:'Compartir',    emoji:'🐶', status:'adopcion', desc:'Tranquilo y obediente. Bueno con niños. Necesita espacio para correr.', contacto:'311 555 0202' },
  { id:'a3', name:'Mimi',   tipo:'gato',  edad:'6 meses', barrio:'San Mateo',    emoji:'🐱', status:'adopcion', desc:'Gatita pequeña y muy activa. Le encanta jugar con juguetes y explorar.', contacto:'312 555 0303' },
  { id:'a4', name:'Bruno',  tipo:'perro', edad:'2 años',  barrio:'León XIII',    emoji:'🐶', status:'adopcion', desc:'Le encanta el ejercicio. Adiestrado básico. Convive bien con otros perros.', contacto:'313 555 0404' },
  { id:'a5', name:'Canela', tipo:'perro', edad:'4 años',  barrio:'Olivos',       emoji:'🐶', status:'adopcion', desc:'Muy leal y protectora. Excelente con niños. Busca familia estable.', contacto:'314 555 0505' },
  { id:'a6', name:'Simón',  tipo:'gato',  edad:'2 años',  barrio:'Portalegre',   emoji:'🐱', status:'adopcion', desc:'Independiente y tranquilo. Perfecto para personas que trabajan todo el día.', contacto:'315 555 0606' },
];

const perdidasData = [
  { id:'p1', name:'Toby',  tipo:'perro', edad:'5 años',  barrio:'Ciudad Verde', emoji:'🐶', status:'perdido', desc:'Café y blanco con mancha en la oreja derecha. Lleva collar rojo. ¡Se ofrece recompensa!', contacto:'316 555 0707', fecha:'2025-03-15' },
  { id:'p2', name:'Nala',  tipo:'gato',  edad:'3 años',  barrio:'Compartir',    emoji:'🐱', status:'perdido', desc:'Gata atigrada de ojos verdes. Muy asustadiza con extraños. Busca en zonas tranquilas.', contacto:'317 555 0808', fecha:'2025-03-20' },
  { id:'p3', name:'Max',   tipo:'perro', edad:'2 años',  barrio:'San Mateo',    emoji:'🐶', status:'perdido', desc:'Negro, talla mediana. Muy amigable y le gusta acercarse a las personas.', contacto:'318 555 0909', fecha:'2025-04-01' },
  { id:'p4', name:'Cleo',  tipo:'gato',  edad:'1 año',   barrio:'León XIII',    emoji:'🐱', status:'perdido', desc:'Blanca con manchas naranja. Tiene microchip. Responde a su nombre.', contacto:'319 555 1010', fecha:'2025-04-05' },
  { id:'p5', name:'Beto',  tipo:'perro', edad:'7 años',  barrio:'Terreros',     emoji:'🐶', status:'perdido', desc:'Golden retriever mayor. Necesita medicamento diario. Urgente encontrarlo.', contacto:'320 555 1111', fecha:'2025-04-08' },
  { id:'p6', name:'Nube',  tipo:'gato',  edad:'4 meses', barrio:'Olivos',       emoji:'🐱', status:'perdido', desc:'Completamente blanco y muy pequeño. Aún es cachorro, necesita cuidados especiales.', contacto:'321 555 1212', fecha:'2025-04-09' },
];

const infoData = [
  {
    icon: '🏠', iconClass: 'adopcion', tagClass: 'tag-adopcion', tagLabel: 'Adopción responsable',
    title: 'Antes de adoptar, pregúntate',
    items: ['¿Tengo tiempo y espacio para esta mascota?', '¿Puedo cubrir veterinaria y alimentación?', '¿Mi familia está de acuerdo?', '¿Puedo comprometerme por 10–15 años?', '¿Conozco las necesidades de la especie?']
  },
  {
    icon: '🛡️', iconClass: 'prevencion', tagClass: 'tag-prevencion', tagLabel: 'Prevención',
    title: 'Cómo evitar que tu mascota se pierda',
    items: ['Coloca siempre placa con nombre y teléfono', 'Microchip de identificación (obligatorio en Colombia)', 'Mantén las vacunas y registros actualizados', 'Revisa cercas y puertas regularmente', 'Esteriliza para reducir el instinto de fuga']
  },
  {
    icon: '🆘', iconClass: 'emergencia', tagClass: 'tag-emergencia', tagLabel: 'Si encontraste una mascota',
    title: 'Pasos a seguir',
    items: ['Lleva al veterinario para revisar microchip', 'Reporta en esta plataforma y en redes sociales', 'Contacta la Secretaría de Salud de Soacha', 'Publica en grupos de Facebook del municipio', 'Cuida la mascota hasta encontrar al dueño']
  },
  {
    icon: '⚖️', iconClass: 'legal', tagClass: 'tag-legal', tagLabel: 'Marco legal Colombia',
    title: 'Derechos y deberes del dueño',
    items: ['Ley 1774 de 2016: protección animal', 'El abandono puede conllevar multas y sanciones penales', 'Registro obligatorio de mascotas en el municipio', 'Vacunación antirrábica anual requerida por ley', 'Denuncia maltrato: línea 123 o Policía Ambiental']
  },
];

// ── STATE ────────────────────────────────────────────────────

const state = {
  adoptionFilter: 'todos',
  lostFilter: 'todos',
  adoptionSearch: '',
  lostSearch: '',
};

// ── HELPERS ──────────────────────────────────────────────────

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function filterPets(data, filterType, query) {
  return data.filter(pet => {
    const matchType = filterType === 'todos' || pet.tipo === filterType;
    const q = query.toLowerCase().trim();
    const matchQuery = !q ||
      pet.name.toLowerCase().includes(q) ||
      pet.barrio.toLowerCase().includes(q) ||
      pet.desc.toLowerCase().includes(q);
    return matchType && matchQuery;
  });
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ── CARD BUILDER ─────────────────────────────────────────────

function buildCard(pet, actionType) {
  const pillClass   = pet.status === 'adopcion' ? 'pill-adopcion' : pet.status === 'perdido' ? 'pill-perdido' : 'pill-encontrado';
  const pillLabel   = pet.status === 'adopcion' ? 'En adopción' : pet.status === 'perdido' ? 'Perdido/a' : 'Encontrado';
  const actionLabel = actionType === 'adopt' ? 'Solicitar adopción' : 'Vi esta mascota';

  const card = document.createElement('article');
  card.className = 'pet-card';
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `${pet.name}, ${pillLabel}`);

  card.innerHTML = `
    <div class="card-img ${pet.tipo}">
      ${pet.emoji}
      <span class="status-pill ${pillClass}">${pillLabel}</span>
    </div>
    <div class="card-body">
      <p class="card-name">${pet.name}</p>
      <p class="card-meta">${pet.tipo === 'perro' ? 'Perro' : 'Gato'} &middot; ${pet.edad}</p>
      <p class="card-desc">${pet.desc}</p>
      <p class="card-location">
        <span class="card-location-dot"></span>
        ${pet.barrio}, Soacha
      </p>
      <button class="card-action ${actionType}" data-id="${pet.id}">${actionLabel}</button>
    </div>
  `;

  card.addEventListener('click', (e) => {
    if (!e.target.closest('.card-action')) openModal(pet, actionType);
  });

  card.querySelector('.card-action').addEventListener('click', (e) => {
    e.stopPropagation();
    const msg = actionType === 'adopt'
      ? `✅ Solicitud enviada para adoptar a ${pet.name}`
      : `📍 Avistamiento reportado para ${pet.name}`;
    showToast(msg);
  });

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') openModal(pet, actionType);
  });

  return card;
}

// ── GRID RENDERER ────────────────────────────────────────────

function renderGrid(data, gridId, actionType, filterType, query) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = '';
  const filtered = filterPets(data, filterType, query);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🔍</span>
        <p>No se encontraron mascotas con esos criterios.</p>
      </div>`;
    return;
  }

  filtered.forEach((pet, i) => {
    const card = buildCard(pet, actionType);
    card.style.animationDelay = `${i * 0.05}s`;
    grid.appendChild(card);
  });
}

// ── MODAL ────────────────────────────────────────────────────

function openModal(pet, actionType) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  const actionLabel = actionType === 'adopt' ? 'Solicitar adopción' : 'Reportar avistamiento';
  const actionClass = actionType === 'adopt' ? 'adopt' : 'report';

  content.innerHTML = `
    <div class="modal-img-bg ${pet.tipo}">${pet.emoji}</div>
    <div class="modal-body">
      <h3>${pet.name}</h3>
      <p class="modal-meta">${pet.tipo === 'perro' ? 'Perro' : 'Gato'} &middot; ${pet.edad}${pet.fecha ? ' &middot; Perdido el ' + formatDate(pet.fecha) : ''}</p>
      <p class="modal-desc">${pet.desc}</p>
      <p class="modal-loc">📍 ${pet.barrio}, Soacha</p>
      <p class="modal-contact">📞 Contacto: <strong>${pet.contacto}</strong></p>
      <button class="modal-action ${actionClass}" id="modalActionBtn">${actionLabel}</button>
    </div>
  `;

  document.getElementById('modalActionBtn').addEventListener('click', () => {
    const msg = actionType === 'adopt'
      ? `✅ Solicitud enviada para adoptar a ${pet.name}`
      : `📍 Avistamiento reportado para ${pet.name}`;
    showToast(msg);
    closeModal();
  });

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── INFO CARDS ───────────────────────────────────────────────

function renderInfoCards() {
  const grid = document.getElementById('infoGrid');
  grid.innerHTML = '';
  infoData.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'info-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="info-icon ${item.iconClass}">${item.icon}</div>
      <span class="info-tag ${item.tagClass}">${item.tagLabel}</span>
      <h4>${item.title}</h4>
      <ul>${item.items.map(x => `<li>${x}</li>`).join('')}</ul>
    `;
    grid.appendChild(card);
  });
}

// ── TABS ─────────────────────────────────────────────────────

function switchTab(tabId) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-section').forEach(s => s.classList.toggle('active', s.id === `tab-${tabId}`));
}

// ── FILTER SETUP ─────────────────────────────────────────────

function setupFilterGroup(groupId, stateKey, renderFn) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state[stateKey] = btn.dataset.filter;
      renderFn();
    });
  });
}

// ── RENDER SHORTCUTS ─────────────────────────────────────────

function renderAdopcion() {
  renderGrid(adopcionData, 'gridAdopcion', 'adopt', state.adoptionFilter, state.adoptionSearch);
}

function renderPerdidas() {
  renderGrid(perdidasData, 'gridPerdidas', 'report', state.lostFilter, state.lostSearch);
}

// ── FORMS ────────────────────────────────────────────────────

function setupForms() {
  document.getElementById('formPerdida').addEventListener('submit', e => {
    e.preventDefault();
    showToast('🐾 Reporte de mascota perdida publicado');
    e.target.reset();
  });
  document.getElementById('formAdopcion').addEventListener('submit', e => {
    e.preventDefault();
    showToast('🏠 Perfil de adopción publicado exitosamente');
    e.target.reset();
  });
}

// ── INIT ─────────────────────────────────────────────────────

function init() {
  renderAdopcion();
  renderPerdidas();
  renderInfoCards();

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('searchAdopcion').addEventListener('input', e => {
    state.adoptionSearch = e.target.value;
    renderAdopcion();
  });

  document.getElementById('searchPerdidas').addEventListener('input', e => {
    state.lostSearch = e.target.value;
    renderPerdidas();
  });

  setupFilterGroup('filterAdopcion', 'adoptionFilter', renderAdopcion);
  setupFilterGroup('filterPerdidas', 'lostFilter', renderPerdidas);

  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  setupForms();
}

document.addEventListener('DOMContentLoaded', init);
