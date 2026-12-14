/**
 * TRAVELGO - Lógica Completa para los 3 Segmentos y Principios HCI
 * JavaScript Puro (Vanilla JS) · Sin APIs externas · Listo para GitHub Pages
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     GENERADOR DE ILUSTRACIONES SVG REPRESENTATIVAS (Sin enlaces rotos)
     ======================================================================== */
  function createDestinationSVG(title, paletteStart, paletteEnd, iconSymbol) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="320" viewBox="0 0 600 320">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${paletteStart}"/>
            <stop offset="100%" stop-color="${paletteEnd}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="320" fill="url(#g)"/>
        <circle cx="490" cy="70" r="42" fill="#F97316" opacity="0.85"/>
        <path d="M0 240 Q150 160 300 230 T600 200 L600 320 L0 320 Z" fill="#093647" opacity="0.55"/>
        <path d="M0 270 Q200 210 420 265 T600 245 L600 320 L0 320 Z" fill="#0E4D64" opacity="0.85"/>
        <text x="32" y="130" font-size="44" fill="#FFFFFF">${iconSymbol}</text>
        <text x="32" y="175" font-family="sans-serif" font-size="24" font-weight="bold" fill="#FFFFFF">${title}</text>
      </svg>
    `;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  /* ========================================================================
     1. DATOS FICTICIOS REALISTAS EN SOLES (PEN)
     ======================================================================== */
  const STUDENT_DESTINATIONS = [
    {
      id: 'stu-1',
      name: 'Escapada Aventura Lunahuaná',
      location: 'Lima y alrededores',
      duration: 'Full Day',
      price: 135,
      category: 'aventura',
      transport: 'Bus turístico ida y vuelta',
      lodging: 'No aplica (Full Day)',
      studentPerk: '15% desc. con carné universitario + Canotaje incluido',
      summary: 'Canotaje en el río Cañete, visita a bodega vitivinícola y puente colgante Catapalla.',
      includes: ['Transporte desde punto céntrico', 'Equipo completo de canotaje', 'Guía juvenil'],
      image: createDestinationSVG('Lunahuaná · Cañete', '#0E4D64', '#1E7A96', '🚣')
    },
    {
      id: 'stu-2',
      name: 'Paracas y Huacachina Express',
      location: 'Costa Sur',
      duration: '2 días / 1 noche',
      price: 290,
      category: 'playa',
      transport: 'Bus interprovincial',
      lodging: 'Hostal compartido con Wi-Fi',
      studentPerk: 'Tubulares y sandboard incluidos sin recargo',
      summary: 'Islas Ballestas por la mañana y atardecer en las dunas de Huacachina.',
      includes: ['1 noche de alojamiento', 'Tour Islas Ballestas', 'Paseo en tubulares'],
      image: createDestinationSVG('Paracas & Huacachina', '#13637F', '#2C8C99', '🏖️')
    },
    {
      id: 'stu-3',
      name: 'Cordillera Blanca y Laguna 69',
      location: 'Sierra',
      duration: '3 días / 2 noches',
      price: 440,
      category: 'aventura',
      transport: 'Bus cama nocturno',
      lodging: 'Hospedaje mochileros Huaraz',
      studentPerk: 'Tarifa estudiante en ingreso al Parque Nacional Huascarán',
      summary: 'Caminata de alta montaña con vistas a nevados y lagunas turquesas.',
      includes: ['2 noches + desayunos', 'Guiado de trekking', 'Aclimatación día 1'],
      image: createDestinationSVG('Huaraz · Laguna 69', '#093647', '#1B6B88', '🏔️')
    },
    {
      id: 'stu-4',
      name: 'Oxapampa y Pozuzo Cultural',
      location: 'Selva',
      duration: '3 días / 2 noches',
      price: 520,
      category: 'cultura',
      transport: 'Bus panorámico',
      lodging: 'Bungalow grupal',
      studentPerk: 'Degustación de café de especialidad y tour artesanal gratis',
      summary: 'Arquitectura austro-alemana, cataratas y rutas cafetaleras.',
      includes: ['2 noches de estadía', 'Tours locales', 'Seguro de viajero'],
      image: createDestinationSVG('Oxapampa · Selva Central', '#0E4D64', '#2A7B6F', '🌿')
    }
  ];

  const FAMILY_LODGINGS = [
    {
      id: 'lod-1',
      name: 'Eco-Lodge Sol de Cieneguilla',
      location: 'Cieneguilla',
      capacity: 5,
      pricePerNight: 340,
      services: ['Piscina temperada', 'Zona de juegos', 'Menú infantil'],
      summary: 'Bungalow familiar cercado con áreas verdes planas, ideal para cochecitos y niños pequeños.',
      details: 'Incluye cuna sin costo adicional, malla de seguridad en piscina y desayuno familiar.',
      image: createDestinationSVG('Eco-Lodge Cieneguilla', '#0E4D64', '#237A8C', '🏡')
    },
    {
      id: 'lod-2',
      name: 'Departamentos Bahía Serena',
      location: 'Paracas',
      capacity: 6,
      pricePerNight: 420,
      services: ['Cocina equipada', 'Piscina temperada', 'Zona de juegos'],
      summary: 'Departamento de 3 dormitorios frente a playa tranquila sin oleaje fuerte.',
      details: 'Permite preparar papillas o comidas en casa; cuenta con vigilancia 24/7.',
      image: createDestinationSVG('Bahía Serena · Paracas', '#13637F', '#328EA6', '🐬')
    },
    {
      id: 'lod-3',
      name: 'Hacienda Valle Verde',
      location: 'Valle Sagrado',
      capacity: 4,
      pricePerNight: 390,
      services: ['Menú infantil', 'Zona de juegos'],
      summary: 'Cabaña cálida a baja altitud (Urubamba) con granja interactiva para niños.',
      details: 'Calefacción segura, infusiones de aclimatación y talleres de cerámica.',
      image: createDestinationSVG('Hacienda Valle Verde', '#093647', '#296E78', '🦙')
    },
    {
      id: 'lod-4',
      name: 'Cabañas Bosque Neblina',
      location: 'Oxapampa',
      capacity: 6,
      pricePerNight: 360,
      services: ['Cocina equipada', 'Zona de juegos'],
      summary: 'Cabañas familiares rodeadas de jardines seguros y senderos cortos sin pendientes.',
      details: 'Estacionamiento privado en puerta y juegos de mesa familiares.',
      image: createDestinationSVG('Cabañas Oxapampa', '#0E4D64', '#2E7D6B', '🌲')
    }
  ];

  const FAMILY_ACTIVITIES = [
    {
      id: 'act-1',
      title: 'Granja Interactiva y Alimentación de Alpacas',
      ageGroup: '0-5 años',
      duration: '1.5 horas · Ritmo suave',
      desc: 'Recorrido plano con sombra y contacto guiado con animales mansos.'
    },
    {
      id: 'act-2',
      title: 'Paseo en Bote por la Reserva de Paracas',
      ageGroup: '6-11 años',
      duration: '2 horas · Chalecos infantiles',
      desc: 'Avistamiento de lobos marinos y pingüinos con explicación didáctica.'
    },
    {
      id: 'act-3',
      title: 'Taller de Chocolatería y Cacao en Familia',
      ageGroup: '6-11 años',
      duration: '2 horas · Bajo techo',
      desc: 'Los niños elaboran sus propias tabletas de chocolate desde el grano.'
    },
    {
      id: 'act-4',
      title: 'Canopy Suave y Bicicleta en el Valle',
      ageGroup: '12+ años',
      duration: '3 horas · Aventura supervisada',
      desc: 'Circuito seguro con instructores certificados para adolescentes.'
    }
  ];

  const INDEPENDENT_DESTINATIONS = [
    {
      id: 'ind-1',
      name: 'Ruta del Sillar y Cañón de Añashuayco',
      interest: 'Fotografía',
      estimatedCost: 180,
      duration: '1 día',
      summary: 'Canteras volcánicas esculpidas y arquitectura blanca en Arequipa.',
      highlights: ['Transporte público o colectivo fácil', 'Ideal para explorar a tu ritmo'],
      image: createDestinationSVG('Ruta del Sillar · Arequipa', '#0E4D64', '#3A6B7E', '📷')
    },
    {
      id: 'ind-2',
      name: 'Circuito Gastronómico Norteño (Chiclayo - Lambayeque)',
      interest: 'Gastronomía',
      estimatedCost: 350,
      duration: '2 días',
      summary: 'Mercados tradicionales, ceviche de pato, espesado y museos reales.',
      highlights: ['Huariques locales verificados', 'Bajo costo de movilidad interna'],
      image: createDestinationSVG('Ruta Gastronómica Norte', '#093647', '#2B7A8B', '🍲')
    },
    {
      id: 'ind-3',
      name: 'Chavín de Huántar y Callejón de Conchucos',
      interest: 'Cultura Viva',
      estimatedCost: 310,
      duration: '2 días',
      summary: 'Galerías subterráneas milenarias y pueblos tradicionales andinos.',
      highlights: ['Guías locales especializados', 'Conexión rural auténtica'],
      image: createDestinationSVG('Chavín · Cultura Viva', '#13637F', '#286475', '🏛️')
    },
    {
      id: 'ind-4',
      name: 'Travesía Santa Cruz Express',
      interest: 'Trekking',
      estimatedCost: 480,
      duration: '3 días',
      summary: 'Uno de los treks más emblemáticos de los Andes con campamentos libres.',
      highlights: ['Paso Punta Unión (4,750 m)', 'Rutas señalizadas para independientes'],
      image: createDestinationSVG('Trekking Santa Cruz', '#0E4D64', '#1E5B70', '🥾')
    }
  ];

  /* ========================================================================
     2. ESTADO DE LA APLICACIÓN (Con persistencia local)
     ======================================================================== */
  let studentFavorites = JSON.parse(localStorage.getItem('tg_stu_favs')) || ['stu-1'];
  let studentCompare = JSON.parse(localStorage.getItem('tg_stu_compare')) || ['stu-1', 'stu-2'];

  let familyItinerary = JSON.parse(localStorage.getItem('tg_fam_itin')) || [
    { id: 'fi-1', time: 'Día 1 · 10:30 AM', title: 'Check-in temprano y paseo por jardines', note: 'Horario tranquilo sin prisas' },
    { id: 'fi-2', time: 'Día 1 · 04:00 PM', title: 'Granja Interactiva y Alimentación de Alpacas', note: 'Apto 0-5 años' }
  ];

  let indRouteStops = JSON.parse(localStorage.getItem('tg_ind_route')) || [
    { id: 'rs-1', place: 'Llegada y desayuno en mercado central', cost: 25 },
    { id: 'rs-2', place: 'Visita guiada a Canteras de Sillar', cost: 45 },
    { id: 'rs-3', place: 'Mirador al atardecer y cena regional', cost: 60 }
  ];

  let indBudgetTotal = Number(localStorage.getItem('tg_ind_budget')) || 1200;
  let indExpenses = JSON.parse(localStorage.getItem('tg_ind_expenses')) || [
    { id: 'ex-1', desc: 'Pasaje terrestre ida y vuelta', category: 'Transporte', amount: 160 },
    { id: 'ex-2', desc: 'Hostal habitación privada (2 noches)', category: 'Alojamiento', amount: 180 }
  ];
  let selectedInterest = 'todos';

  /* ========================================================================
     3. UTILIDADES DE INTERFAZ (Visibilidad del estado - HCI)
     ======================================================================== */
  function showToast(msg) {
    const region = document.getElementById('toast-region');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ========================================================================
     4. NAVEGACIÓN ENTRE LAS 3 INTERFACES
     ======================================================================== */
  const navTabs = document.querySelectorAll('.nav-tab');
  const viewSections = document.querySelectorAll('.view-section');
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  function switchView(viewName) {
    navTabs.forEach(tab => {
      const isMatch = tab.dataset.view === viewName;
      tab.classList.toggle('active', isMatch);
      if (isMatch) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    viewSections.forEach(sec => {
      if (sec.id === `view-${viewName}`) {
        sec.removeAttribute('hidden');
        sec.classList.add('active');
      } else {
        sec.setAttribute('hidden', '');
        sec.classList.remove('active');
      }
    });

    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  });

  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  /* ========================================================================
     5. PANTALLA 1: ESTUDIANTES UNIVERSITARIOS
     ======================================================================== */
  const stuSearch = document.getElementById('stu-search');
  const stuBudget = document.getElementById('stu-budget');
  const stuLocation = document.getElementById('stu-location');
  const stuDuration = document.getElementById('stu-duration');
  const stuGrid = document.getElementById('stu-destinations-grid');

  function renderStudentDestinations() {
    const q = stuSearch.value.trim().toLowerCase();
    const maxBudget = Number(stuBudget.value);
    const loc = stuLocation.value;
    const dur = stuDuration.value;

    const filtered = STUDENT_DESTINATIONS.filter(d => {
      const matchText = d.name.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q);
      const matchPrice = d.price <= maxBudget;
      const matchLoc = loc === 'todas' || d.location === loc;
      const matchDur = dur === 'todas' || d.duration === dur;
      return matchText && matchPrice && matchLoc && matchDur;
    });

    if (filtered.length === 0) {
      stuGrid.innerHTML = `<p class="empty-hint" style="grid-column: 1 / -1;">No hay paquetes dentro de ese rango. Prueba aumentando el presupuesto o cambiando la duración.</p>`;
      return;
    }

    stuGrid.innerHTML = filtered.map(dest => {
      const isFav = studentFavorites.includes(dest.id);
      const isComp = studentCompare.includes(dest.id);
      return `
        <article class="travel-card">
          <div class="card-media">
            <img src="${dest.image}" alt="${dest.name}">
            <span class="tag-badge">${dest.duration}</span>
            <span class="price-badge">S/ ${dest.price}</span>
          </div>
          <div class="card-body">
            <h3 class="card-title">${dest.name}</h3>
            <p class="card-meta">📍 ${dest.location} · 🎓 ${dest.studentPerk}</p>
            <p class="card-summary">${dest.summary}</p>

            <div class="card-reveal-box" id="rev-${dest.id}" hidden>
              <strong>Incluye en el paquete:</strong>
              <ul>${dest.includes.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>

            <div class="card-actions">
              <button type="button" class="btn btn-outline btn-sm toggle-reveal-btn" data-target="rev-${dest.id}">Ver detalle</button>
              <button type="button" class="btn btn-sm ${isComp ? 'btn-secondary' : 'btn-outline'} toggle-comp-btn" data-id="${dest.id}">
                ${isComp ? '✓ Comparando' : '+ Comparar'}
              </button>
              <button type="button" class="btn btn-sm ${isFav ? 'btn-fav-active' : 'btn-outline'} toggle-fav-btn" data-id="${dest.id}" aria-label="Guardar en favoritos">
                ${isFav ? '♥ Guardado' : '♡ Favorito'}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    bindStudentCardEvents();
  }

  function bindStudentCardEvents() {
    document.querySelectorAll('#stu-destinations-grid .toggle-reveal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.target);
        const hidden = box.hasAttribute('hidden');
        if (hidden) {
          box.removeAttribute('hidden');
          btn.textContent = 'Ocultar';
        } else {
          box.setAttribute('hidden', '');
          btn.textContent = 'Ver detalle';
        }
      });
    });

    document.querySelectorAll('.toggle-fav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (studentFavorites.includes(id)) {
          studentFavorites = studentFavorites.filter(f => f !== id);
          showToast('Eliminado de tus favoritos.');
        } else {
          studentFavorites.push(id);
          showToast('Destino guardado en tus favoritos.');
        }
        localStorage.setItem('tg_stu_favs', JSON.stringify(studentFavorites));
        renderStudentDestinations();
        renderStudentFavorites();
      });
    });

    document.querySelectorAll('.toggle-comp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (studentCompare.includes(id)) {
          studentCompare = studentCompare.filter(c => c !== id);
          showToast('Paquete retirado de la comparación.');
        } else {
          if (studentCompare.length >= 3) {
            showToast('Puedes comparar hasta 3 paquetes simultáneamente.');
            return;
          }
          studentCompare.push(id);
          showToast('Paquete añadido al comparador.');
        }
        localStorage.setItem('tg_stu_compare', JSON.stringify(studentCompare));
        renderStudentDestinations();
        renderStudentComparison();
      });
    });
  }

  function renderStudentComparison() {
    document.getElementById('compare-count').textContent = studentCompare.length;
    const container = document.getElementById('compare-container');
    const items = STUDENT_DESTINATIONS.filter(d => studentCompare.includes(d.id));

    if (items.length === 0) {
      container.innerHTML = `<p class="empty-hint">Aún no has agregado paquetes para comparar. Usa el botón <strong>"+ Comparar"</strong> en cualquier tarjeta.</p>`;
      return;
    }

    container.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Criterio</th>
            ${items.map(i => `<th>${i.name}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Precio Estudiante</strong></td>
            ${items.map(i => `<td><strong>S/ ${i.price}</strong></td>`).join('')}
          </tr>
          <tr>
            <td><strong>Duración</strong></td>
            ${items.map(i => `<td>${i.duration}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Transporte</strong></td>
            ${items.map(i => `<td>${i.transport}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Alojamiento</strong></td>
            ${items.map(i => `<td>${i.lodging}</td>`).join('')}
          </tr>
          <tr>
            <td><strong>Beneficio Carné</strong></td>
            ${items.map(i => `<td>${i.studentPerk}</td>`).join('')}
          </tr>
        </tbody>
      </table>
    `;
  }

  function renderStudentFavorites() {
    document.getElementById('fav-count').textContent = studentFavorites.length;
    const list = document.getElementById('favorites-list');
    const items = STUDENT_DESTINATIONS.filter(d => studentFavorites.includes(d.id));

    if (items.length === 0) {
      list.innerHTML = `<p class="empty-hint">No tienes destinos guardados todavía.</p>`;
      return;
    }

    list.innerHTML = items.map(i => `
      <div class="saved-pill-item">
        <span>${i.name} (S/ ${i.price})</span>
        <button type="button" data-remove-fav="${i.id}" aria-label="Quitar ${i.name}">✕</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-remove-fav]').forEach(btn => {
      btn.addEventListener('click', () => {
        studentFavorites = studentFavorites.filter(f => f !== btn.dataset.removeFav);
        localStorage.setItem('tg_stu_favs', JSON.stringify(studentFavorites));
        renderStudentDestinations();
        renderStudentFavorites();
        showToast('Favorito eliminado.');
      });
    });
  }

  document.getElementById('clear-compare-btn').addEventListener('click', () => {
    studentCompare = [];
    localStorage.setItem('tg_stu_compare', JSON.stringify(studentCompare));
    renderStudentDestinations();
    renderStudentComparison();
    showToast('Tabla de comparación vaciada.');
  });

  [stuSearch, stuBudget, stuLocation, stuDuration].forEach(el => {
    el.addEventListener('input', renderStudentDestinations);
    el.addEventListener('change', renderStudentDestinations);
  });

  /* --- IA Simulada Pantalla 1 (Destinos Económicos) --- */
  document.getElementById('ai-stu-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const budgetVal = Number(document.getElementById('ai-stu-budget-input').value);
    const prefVal = document.getElementById('ai-stu-pref').value;
    const errEl = document.getElementById('ai-stu-budget-err');
    const outBox = document.getElementById('ai-stu-output');

    if (!budgetVal || budgetVal < 80) {
      errEl.textContent = 'Ingresa un presupuesto válido desde S/ 80.';
      return;
    }
    errEl.textContent = '';

    const affordable = STUDENT_DESTINATIONS.filter(d => d.price <= budgetVal);
    const chosen = affordable.find(d => d.category === prefVal) || affordable[0] || STUDENT_DESTINATIONS[0];
    const withinBudget = chosen.price <= budgetVal;

    outBox.hidden = false;
    outBox.innerHTML = `
      <h3>Sugerencia: ${chosen.name} (S/ ${chosen.price})</h3>
      <p>${chosen.summary}</p>
      <div class="ai-explanation">
        <strong>¿Por qué te lo recomiendo?</strong> ${
          withinBudget
            ? `Se ajusta a tu presupuesto de S/ ${budgetVal} (te sobran S/ ${budgetVal - chosen.price} para alimentación) y ofrece ${chosen.studentPerk.toLowerCase()}.`
            : `Es la tarifa estudiantil más económica disponible (S/ ${chosen.price}), requiriendo solo S/ ${chosen.price - budgetVal} adicionales.`
        }
      </div>
      <div class="ai-decision-bar">
        <button type="button" class="btn btn-primary" id="ai-stu-accept">✓ Aceptar y guardar</button>
        <button type="button" class="btn btn-outline" id="ai-stu-modify">✎ Modificar</button>
        <button type="button" class="btn btn-danger-ghost" id="ai-stu-reject">✕ Rechazar</button>
      </div>
      <div id="ai-stu-mod-panel" class="ai-modify-box" hidden>
        <label for="ai-stu-alt-select">Cambiar por otra alternativa económica:</label>
        <select id="ai-stu-alt-select">
          ${STUDENT_DESTINATIONS.map(d => `<option value="${d.id}" ${d.id === chosen.id ? 'selected' : ''}>${d.name} - S/ ${d.price}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-secondary btn-sm" id="ai-stu-confirm-mod">Confirmar cambio</button>
      </div>
    `;

    document.getElementById('ai-stu-accept').addEventListener('click', () => {
      if (!studentFavorites.includes(chosen.id)) studentFavorites.push(chosen.id);
      if (!studentCompare.includes(chosen.id) && studentCompare.length < 3) studentCompare.push(chosen.id);
      localStorage.setItem('tg_stu_favs', JSON.stringify(studentFavorites));
      localStorage.setItem('tg_stu_compare', JSON.stringify(studentCompare));
      renderStudentDestinations();
      renderStudentFavorites();
      renderStudentComparison();
      showToast(`Sugerencia aceptada: ${chosen.name} agregado a Favoritos y Comparador.`);
    });

    document.getElementById('ai-stu-modify').addEventListener('click', () => {
      document.getElementById('ai-stu-mod-panel').toggleAttribute('hidden');
    });

    document.getElementById('ai-stu-confirm-mod').addEventListener('click', () => {
      const altId = document.getElementById('ai-stu-alt-select').value;
      const altDest = STUDENT_DESTINATIONS.find(d => d.id === altId);
      if (!studentFavorites.includes(altDest.id)) studentFavorites.push(altDest.id);
      localStorage.setItem('tg_stu_favs', JSON.stringify(studentFavorites));
      renderStudentDestinations();
      renderStudentFavorites();
      showToast(`Sugerencia modificada y guardada: ${altDest.name}.`);
    });

    document.getElementById('ai-stu-reject').addEventListener('click', () => {
      outBox.hidden = true;
      showToast('Sugerencia descartada. Puedes ajustar tus parámetros cuando desees.');
    });
  });

  /* ========================================================================
     6. PANTALLA 2: FAMILIAS CON NIÑOS
     ======================================================================== */
  const famLocation = document.getElementById('fam-location');
  const famCapacity = document.getElementById('fam-capacity');
  const famService = document.getElementById('fam-service');
  const famAge = document.getElementById('fam-age');

  function renderFamilyLodgings() {
    const loc = famLocation.value;
    const cap = Number(famCapacity.value);
    const srv = famService.value;
    const grid = document.getElementById('fam-lodging-grid');

    const filtered = FAMILY_LODGINGS.filter(l => {
      const mLoc = loc === 'todas' || l.location === loc;
      const mCap = l.capacity >= cap;
      const mSrv = srv === 'todos' || l.services.includes(srv);
      return mLoc && mCap && mSrv;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="empty-hint" style="grid-column: 1 / -1;">No encontramos alojamientos con todos esos servicios juntos. Prueba ampliando la ubicación.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(l => `
      <article class="travel-card">
        <div class="card-media">
          <img src="${l.image}" alt="${l.name}">
          <span class="tag-badge">Hasta ${l.capacity} pers.</span>
          <span class="price-badge">S/ ${l.pricePerNight} / noche</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${l.name}</h3>
          <p class="card-meta">📍 ${l.location} · ${l.services.join(' · ')}</p>
          <p class="card-summary">${l.summary}</p>
          <div class="card-reveal-box" id="lod-rev-${l.id}" hidden>
            <strong>Seguridad y facilidades:</strong>
            <p>${l.details}</p>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm fam-rev-btn" data-target="lod-rev-${l.id}">Servicios detallados</button>
            <button type="button" class="btn btn-primary btn-sm add-lod-itin-btn" data-name="${l.name}">+ Al itinerario</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.fam-rev-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.target);
        const isHidden = box.hasAttribute('hidden');
        if (isHidden) {
          box.removeAttribute('hidden');
          btn.textContent = 'Ocultar';
        } else {
          box.setAttribute('hidden', '');
          btn.textContent = 'Servicios detallados';
        }
      });
    });

    grid.querySelectorAll('.add-lod-itin-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        familyItinerary.push({
          id: `fi-${Date.now()}`,
          time: 'Estadía Familiar',
          title: `Alojamiento en ${btn.dataset.name}`,
          note: 'Confirmado para grupo familiar'
        });
        localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
        renderFamilyItinerary();
        showToast(`${btn.dataset.name} añadido al itinerario.`);
      });
    });
  }

  function renderFamilyActivities() {
    const age = famAge.value;
    const grid = document.getElementById('fam-activities-grid');
    const filtered = FAMILY_ACTIVITIES.filter(a => age === 'todas' || a.ageGroup === age);

    grid.innerHTML = filtered.map(act => `
      <div class="activity-item">
        <div>
          <span class="age-pill">${act.ageGroup}</span>
          <h4>${act.title}</h4>
          <p class="card-meta">${act.duration}</p>
          <p style="font-size: 0.84rem;">${act.desc}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm add-act-btn" data-title="${act.title}" data-age="${act.ageGroup}">
          + Agregar al itinerario
        </button>
      </div>
    `).join('');

    grid.querySelectorAll('.add-act-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        familyItinerary.push({
          id: `fi-${Date.now()}`,
          time: 'Día por definir · Mañana',
          title: btn.dataset.title,
          note: `Edad recomendada: ${btn.dataset.age}`
        });
        localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
        renderFamilyItinerary();
        showToast('Actividad añadida al itinerario familiar.');
      });
    });
  }

  function renderFamilyItinerary() {
    document.getElementById('fam-itin-count').textContent = familyItinerary.length;
    const list = document.getElementById('fam-itinerary-list');

    if (familyItinerary.length === 0) {
      list.innerHTML = `<li class="empty-hint">Tu itinerario familiar está vacío. Agrega actividades arriba o usa el asistente de IA.</li>`;
      return;
    }

    list.innerHTML = familyItinerary.map((item, idx) => `
      <li class="editable-row">
        <div class="editable-row-content">
          <strong>${item.time} — ${item.title}</strong>
          <span>${item.note}</span>
        </div>
        <div class="row-controls">
          <button type="button" class="btn btn-outline btn-sm edit-fam-item" data-idx="${idx}">Editar</button>
          <button type="button" class="btn btn-danger-ghost btn-sm del-fam-item" data-idx="${idx}">Quitar</button>
        </div>
      </li>
    `).join('');

    list.querySelectorAll('.edit-fam-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const current = familyItinerary[idx];
        const newTime = window.prompt('Editar día y horario:', current.time);
        if (newTime === null) return;
        const newTitle = window.prompt('Editar nombre de la actividad:', current.title);
        if (newTitle === null) return;
        familyItinerary[idx].time = newTime.trim() || current.time;
        familyItinerary[idx].title = newTitle.trim() || current.title;
        localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
        renderFamilyItinerary();
        showToast('Actividad familiar actualizada.');
      });
    });

    list.querySelectorAll('.del-fam-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        familyItinerary.splice(idx, 1);
        localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
        renderFamilyItinerary();
        showToast('Actividad eliminada del itinerario.');
      });
    });
  }

  document.getElementById('fam-add-itin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const dayInput = document.getElementById('fam-itin-day');
    const titleInput = document.getElementById('fam-itin-title');
    const err = document.getElementById('fam-itin-err');

    if (!dayInput.value.trim() || !titleInput.value.trim()) {
      err.textContent = 'Completa el horario y el nombre de la actividad.';
      return;
    }
    err.textContent = '';

    familyItinerary.push({
      id: `fi-${Date.now()}`,
      time: dayInput.value.trim(),
      title: titleInput.value.trim(),
      note: 'Agregado manualmente por la familia'
    });
    localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
    dayInput.value = '';
    titleInput.value = '';
    renderFamilyItinerary();
    showToast('Actividad agregada a tu itinerario.');
  });

  [famLocation, famCapacity, famService].forEach(el => el.addEventListener('change', renderFamilyLodgings));
  famAge.addEventListener('change', renderFamilyActivities);

  /* --- IA Simulada Pantalla 2 (Actividades Familiares) --- */
  document.getElementById('ai-fam-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const ageVal = document.getElementById('ai-fam-age-select').value;
    const paceVal = document.getElementById('ai-fam-pace').value;
    const outBox = document.getElementById('ai-fam-output');

    const mapSuggestions = {
      '0-5 años': {
        title: 'Mañana en Granja Interactiva + Siesta en Bungalow',
        reason: 'Para niños de 0 a 5 años priorizamos espacios cerrados, sin escaleras y con duración menor a 2 horas para evitar fatiga.'
      },
      '6-11 años': {
        title: 'Avistamiento Marino en Bote + Taller de Cacao',
        reason: 'Entre 6 y 11 años aprenden mejor con experiencias táctiles y animales reales, manteniendo medidas de seguridad certificadas.'
      },
      '12+ años': {
        title: 'Circuito de Bicicleta Familiar y Canopy Suave',
        reason: 'Los adolescentes disfrutan retos físicos moderados donde pueden participar junto a sus padres.'
      }
    };

    const suggestion = mapSuggestions[ageVal];
    outBox.hidden = false;
    outBox.innerHTML = `
      <h3>Plan sugerido: ${suggestion.title}</h3>
      <p>Entorno seleccionado: <strong>${paceVal}</strong> · Grupo: <strong>${ageVal}</strong></p>
      <div class="ai-explanation">
        <strong>¿Por qué esta sugerencia?</strong> ${suggestion.reason}
      </div>
      <div class="ai-decision-bar">
        <button type="button" class="btn btn-primary" id="ai-fam-accept">✓ Aceptar e integrar</button>
        <button type="button" class="btn btn-outline" id="ai-fam-modify">✎ Modificar texto</button>
        <button type="button" class="btn btn-danger-ghost" id="ai-fam-reject">✕ Rechazar</button>
      </div>
      <div id="ai-fam-mod-panel" class="ai-modify-box" hidden>
        <input type="text" id="ai-fam-custom-text" value="${suggestion.title}">
        <button type="button" class="btn btn-secondary btn-sm" id="ai-fam-save-mod">Guardar en itinerario</button>
      </div>
    `;

    document.getElementById('ai-fam-accept').addEventListener('click', () => {
      familyItinerary.push({
        id: `fi-${Date.now()}`,
        time: 'Sugerencia IA · 11:00 AM',
        title: suggestion.title,
        note: `Adaptado para ${ageVal}`
      });
      localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
      renderFamilyItinerary();
      showToast('Plan familiar agregado a tu itinerario.');
    });

    document.getElementById('ai-fam-modify').addEventListener('click', () => {
      document.getElementById('ai-fam-mod-panel').toggleAttribute('hidden');
    });

    document.getElementById('ai-fam-save-mod').addEventListener('click', () => {
      const edited = document.getElementById('ai-fam-custom-text').value.trim();
      if (!edited) return;
      familyItinerary.push({
        id: `fi-${Date.now()}`,
        time: 'Plan Personalizado · 11:00 AM',
        title: edited,
        note: `Modificado por el usuario (${ageVal})`
      });
      localStorage.setItem('tg_fam_itin', JSON.stringify(familyItinerary));
      renderFamilyItinerary();
      showToast('Actividad modificada e integrada al itinerario.');
    });

    document.getElementById('ai-fam-reject').addEventListener('click', () => {
      outBox.hidden = true;
      showToast('Sugerencia familiar descartada.');
    });
  });

  /* ========================================================================
     7. PANTALLA 3: VIAJEROS INDEPENDIENTES
     ======================================================================== */
  const interestChips = document.querySelectorAll('.interest-chip');

  function renderIndependentDestinations() {
    const grid = document.getElementById('ind-destinations-grid');
    const filtered = INDEPENDENT_DESTINATIONS.filter(d => selectedInterest === 'todos' || d.interest === selectedInterest);

    grid.innerHTML = filtered.map(d => `
      <article class="travel-card">
        <div class="card-media">
          <img src="${d.image}" alt="${d.name}">
          <span class="tag-badge">${d.interest}</span>
          <span class="price-badge">Est. S/ ${d.estimatedCost}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${d.name}</h3>
          <p class="card-meta">⏱ ${d.duration} · Modalidad libre</p>
          <p class="card-summary">${d.summary}</p>
          <div class="card-reveal-box" id="ind-rev-${d.id}" hidden>
            <strong>Ventajas para viajeros independientes:</strong>
            <ul>${d.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline btn-sm ind-rev-btn" data-target="ind-rev-${d.id}">Datos clave</button>
            <button type="button" class="btn btn-primary btn-sm add-ind-route-btn" data-name="${d.name}" data-cost="${d.estimatedCost}">+ A mi ruta</button>
          </div>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.ind-rev-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(btn.dataset.target);
        const hidden = box.hasAttribute('hidden');
        if (hidden) {
          box.removeAttribute('hidden');
          btn.textContent = 'Ocultar';
        } else {
          box.setAttribute('hidden', '');
          btn.textContent = 'Datos clave';
        }
      });
    });

    grid.querySelectorAll('.add-ind-route-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        indRouteStops.push({
          id: `rs-${Date.now()}`,
          place: btn.dataset.name,
          cost: Number(btn.dataset.cost)
        });
        localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
        renderIndependentRoute();
        showToast(`${btn.dataset.name} añadido a tu ruta.`);
      });
    });
  }

  interestChips.forEach(chip => {
    chip.addEventListener('click', () => {
      interestChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      selectedInterest = chip.dataset.interest;
      renderIndependentDestinations();
    });
  });

  function renderIndependentRoute() {
    const list = document.getElementById('ind-route-list');
    if (indRouteStops.length === 0) {
      list.innerHTML = `<li class="empty-hint">Tu ruta está vacía. Agrega paradas manualmente o genera una propuesta con el asistente de IA.</li>`;
      return;
    }

    list.innerHTML = indRouteStops.map((stop, idx) => `
      <li class="editable-row">
        <div class="editable-row-content">
          <strong>Parada ${idx + 1}: ${stop.place}</strong>
          <span>Costo estimado: S/ ${stop.cost}</span>
        </div>
        <div class="row-controls">
          <button type="button" class="btn btn-outline btn-sm move-up-btn" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Subir parada">↑</button>
          <button type="button" class="btn btn-outline btn-sm edit-stop-btn" data-idx="${idx}">Editar</button>
          <button type="button" class="btn btn-danger-ghost btn-sm del-stop-btn" data-idx="${idx}">Quitar</button>
        </div>
      </li>
    `).join('');

    list.querySelectorAll('.move-up-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (idx > 0) {
          [indRouteStops[idx - 1], indRouteStops[idx]] = [indRouteStops[idx], indRouteStops[idx - 1]];
          localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
          renderIndependentRoute();
        }
      });
    });

    list.querySelectorAll('.edit-stop-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const current = indRouteStops[idx];
        const newPlace = window.prompt('Modificar nombre de la parada:', current.place);
        if (newPlace === null) return;
        const newCost = window.prompt('Modificar costo estimado (S/):', current.cost);
        if (newCost === null) return;
        indRouteStops[idx].place = newPlace.trim() || current.place;
        indRouteStops[idx].cost = Math.max(0, Number(newCost) || 0);
        localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
        renderIndependentRoute();
        showToast('Parada de ruta actualizada.');
      });
    });

    list.querySelectorAll('.del-stop-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        indRouteStops.splice(idx, 1);
        localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
        renderIndependentRoute();
        showToast('Parada eliminada de la ruta.');
      });
    });
  }

  document.getElementById('ind-add-stop-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const placeInput = document.getElementById('ind-stop-place');
    const costInput = document.getElementById('ind-stop-cost');
    const err = document.getElementById('ind-stop-err');

    if (!placeInput.value.trim()) {
      err.textContent = 'Escribe el nombre del lugar o parada.';
      return;
    }
    err.textContent = '';

    indRouteStops.push({
      id: `rs-${Date.now()}`,
      place: placeInput.value.trim(),
      cost: Math.max(0, Number(costInput.value) || 0)
    });
    localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
    placeInput.value = '';
    costInput.value = '';
    renderIndependentRoute();
    showToast('Nueva parada añadida a tu ruta.');
  });

  /* --- Panel de Presupuesto y Registro de Gastos --- */
  const totalBudgetInput = document.getElementById('ind-total-budget');
  totalBudgetInput.value = indBudgetTotal;

  function renderBudgetAndExpenses() {
    const spent = indExpenses.reduce((acc, item) => acc + item.amount, 0);
    const remaining = indBudgetTotal - spent;
    const pct = indBudgetTotal > 0 ? Math.min(100, Math.round((spent / indBudgetTotal) * 100)) : 0;

    document.getElementById('metric-total').textContent = `S/ ${indBudgetTotal.toFixed(2)}`;
    document.getElementById('metric-spent').textContent = `S/ ${spent.toFixed(2)}`;
    document.getElementById('metric-remaining').textContent = `S/ ${remaining.toFixed(2)}`;
    document.getElementById('ind-balance-banner').textContent = `S/ ${remaining.toFixed(0)}`;

    const fill = document.getElementById('budget-progress-fill');
    const bar = document.getElementById('budget-progressbar');
    fill.style.width = `${pct}%`;
    bar.setAttribute('aria-valuenow', String(pct));
    fill.classList.remove('warning', 'over');
    if (spent > indBudgetTotal) fill.classList.add('over');
    else if (pct >= 75) fill.classList.add('warning');

    const expList = document.getElementById('ind-expenses-list');
    if (indExpenses.length === 0) {
      expList.innerHTML = `<li class="empty-hint">No hay gastos registrados todavía.</li>`;
      return;
    }

    expList.innerHTML = indExpenses.map((ex, idx) => `
      <li class="expense-item">
        <div>
          <strong>${ex.desc}</strong> <span class="card-meta">(${ex.category})</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
          <strong>S/ ${ex.amount.toFixed(2)}</strong>
          <button type="button" class="btn btn-danger-ghost btn-sm del-exp-btn" data-idx="${idx}" aria-label="Eliminar gasto">✕</button>
        </div>
      </li>
    `).join('');

    expList.querySelectorAll('.del-exp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        indExpenses.splice(Number(btn.dataset.idx), 1);
        localStorage.setItem('tg_ind_expenses', JSON.stringify(indExpenses));
        renderBudgetAndExpenses();
        showToast('Gasto eliminado y saldo recalculado.');
      });
    });
  }

  totalBudgetInput.addEventListener('change', () => {
    const val = Number(totalBudgetInput.value);
    if (val >= 50) {
      indBudgetTotal = val;
      localStorage.setItem('tg_ind_budget', String(indBudgetTotal));
      renderBudgetAndExpenses();
      showToast(`Presupuesto actualizado a S/ ${indBudgetTotal}.`);
    }
  });

  document.getElementById('ind-expense-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = document.getElementById('exp-desc');
    const cat = document.getElementById('exp-cat');
    const amount = document.getElementById('exp-amount');
    const err = document.getElementById('exp-err');

    const numAmount = Number(amount.value);
    if (!desc.value.trim() || !numAmount || numAmount <= 0) {
      err.textContent = 'Ingresa una descripción válida y un monto mayor a S/ 0.';
      return;
    }
    err.textContent = '';

    indExpenses.unshift({
      id: `ex-${Date.now()}`,
      desc: desc.value.trim(),
      category: cat.value,
      amount: numAmount
    });
    localStorage.setItem('tg_ind_expenses', JSON.stringify(indExpenses));
    desc.value = '';
    amount.value = '';
    renderBudgetAndExpenses();
    showToast(`Gasto de S/ ${numAmount.toFixed(2)} registrado.`);
  });

  /* --- IA Simulada Pantalla 3 (Generador de Rutas Personalizadas) --- */
  document.getElementById('ai-ind-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const interest = document.getElementById('ai-ind-interest').value;
    const days = document.getElementById('ai-ind-days').value;
    const outBox = document.getElementById('ai-ind-output');

    const routeTemplates = {
      Trekking: [
        { place: 'Día 1: Aclimatación en mirador y laguna cercana', cost: 40 },
        { place: 'Día 2: Ascenso principal de alta montaña (salida 5:00 AM)', cost: 95 },
        { place: `Día ${days}: Baños termales de recuperación y retorno`, cost: 50 }
      ],
      Gastronomía: [
        { place: 'Día 1: Ruta de desayunos tradicionales en mercado local', cost: 35 },
        { place: 'Día 2: Almuerzo marino o regional en picantería histórica', cost: 75 },
        { place: `Día ${days}: Cata de café / cacao artesanal y compra de insumos`, cost: 45 }
      ],
      'Cultura Viva': [
        { place: 'Día 1: Complejo arqueológico principal con guía comunitario', cost: 60 },
        { place: 'Día 2: Taller textil con artesanos locales', cost: 55 },
        { place: `Día ${days}: Museo de sitio y plaza histórica`, cost: 30 }
      ]
    };

    const proposedStops = routeTemplates[interest];
    const totalEst = proposedStops.reduce((s, p) => s + p.cost, 0);

    outBox.hidden = false;
    outBox.innerHTML = `
      <h3>Ruta IA: ${interest} (${days} días)</h3>
      <ul style="padding-left: 16px; margin: 8px 0;">
        ${proposedStops.map(s => `<li>${s.place} (S/ ${s.cost})</li>`).join('')}
      </ul>
      <div class="ai-explanation">
        <strong>Explicación de la ruta:</strong> Se ordenaron las paradas de menor a mayor exigencia física para optimizar transporte local y mantener un costo estimado de <strong>S/ ${totalEst}</strong>.
      </div>
      <div class="ai-decision-bar">
        <button type="button" class="btn btn-primary" id="ai-ind-accept">✓ Aceptar ruta</button>
        <button type="button" class="btn btn-outline" id="ai-ind-modify">✎ Modificar</button>
        <button type="button" class="btn btn-danger-ghost" id="ai-ind-reject">✕ Rechazar</button>
      </div>
      <div id="ai-ind-mod-panel" class="ai-modify-box" hidden>
        <label for="ai-ind-extra-stop">Añadir parada adicional antes de aplicar:</label>
        <input type="text" id="ai-ind-extra-stop" placeholder="Ej. Visita nocturna al centro histórico">
        <button type="button" class="btn btn-secondary btn-sm" id="ai-ind-apply-mod">Aplicar ruta modificada</button>
      </div>
    `;

    document.getElementById('ai-ind-accept').addEventListener('click', () => {
      proposedStops.forEach((st, i) => {
        indRouteStops.push({ id: `rs-${Date.now()}-${i}`, place: st.place, cost: st.cost });
      });
      localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
      renderIndependentRoute();
      showToast('Ruta sugerida integrada a tu planificador.');
    });

    document.getElementById('ai-ind-modify').addEventListener('click', () => {
      document.getElementById('ai-ind-mod-panel').toggleAttribute('hidden');
    });

    document.getElementById('ai-ind-apply-mod').addEventListener('click', () => {
      const extra = document.getElementById('ai-ind-extra-stop').value.trim();
      proposedStops.forEach((st, i) => {
        indRouteStops.push({ id: `rs-${Date.now()}-${i}`, place: st.place, cost: st.cost });
      });
      if (extra) {
        indRouteStops.push({ id: `rs-${Date.now()}-extra`, place: extra, cost: 30 });
      }
      localStorage.setItem('tg_ind_route', JSON.stringify(indRouteStops));
      renderIndependentRoute();
      showToast('Ruta personalizada y modificada añadida.');
    });

    document.getElementById('ai-ind-reject').addEventListener('click', () => {
      outBox.hidden = true;
      showToast('Propuesta de ruta rechazada.');
    });
  });

  /* ========================================================================
     8. INICIALIZACIÓN DE LAS 3 PANTALLAS
     ======================================================================== */
  renderStudentDestinations();
  renderStudentComparison();
  renderStudentFavorites();

  renderFamilyLodgings();
  renderFamilyActivities();
  renderFamilyItinerary();

  renderIndependentDestinations();
  renderIndependentRoute();
  renderBudgetAndExpenses();
});