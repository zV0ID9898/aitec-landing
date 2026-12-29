/* ==========================================================================
   AITEC — Catálogo oficial de paquetes de renta e interactividad
   aitecsistema.com
   ========================================================================== */

const WHATSAPP_MAIN = '526628479463';
const WHATSAPP_ALT = '526621130904';

const PAQUETES = [
  {
    id: 'basico-bn',
    nombre: 'Paquete Básico B/N',
    categoria: 'bn',
    categoriaLabel: 'Blanco y Negro',
    tagClass: 'plan-tag--bn',
    precio: 680,
    volumenCorto: '1,500 págs./mes',
    volumenSub: 'Blanco y negro',
    volumenGrupo: 'bajo',
    imagen: 'assets/equipos/brother-bn.webp',
    ficha: 'assets/paquetes/paquete-basico-bn.jpg',
    equipoAlt: 'Multifuncional láser blanco y negro Brother — Paquete Básico B/N',
    destacado: 'Entrada ideal',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '1,500 impresiones/copias mensuales',
      'Incluye tóner, escáner para carta, refacciones y servicio',
      'Alimentador automático de originales e impresión/copia por ambos lados (dúplex)'
    ]
  },
  {
    id: 'basico-plus-bn',
    nombre: 'Paquete Básico+ B/N',
    categoria: 'bn',
    categoriaLabel: 'Blanco y Negro',
    tagClass: 'plan-tag--bn',
    precio: 780,
    volumenCorto: '2,500 págs./mes',
    volumenSub: 'Blanco y negro',
    volumenGrupo: 'bajo',
    imagen: 'assets/equipos/brother-bn.webp',
    ficha: 'assets/paquetes/paquete-basico-plus-bn.jpg',
    equipoAlt: 'Multifuncional láser blanco y negro Brother — Paquete Básico+ B/N',
    destacado: '',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '2,500 impresiones/copias mensuales',
      'Incluye tóner, escáner para carta, refacciones y servicio',
      'Alimentador automático de originales (ADF)'
    ]
  },
  {
    id: '3k-bn',
    nombre: 'Paquete 3K B/N',
    categoria: 'bn',
    categoriaLabel: 'Blanco y Negro',
    tagClass: 'plan-tag--bn',
    precio: 980,
    volumenCorto: '3,500 págs./mes',
    volumenSub: 'Blanco y negro',
    volumenGrupo: 'medio',
    imagen: 'assets/equipos/samsung-bn.webp',
    ficha: 'assets/paquetes/paquete-3k-bn.jpg',
    equipoAlt: 'Multifuncional láser blanco y negro Samsung — Paquete 3K B/N',
    destacado: 'Más elegido',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '3,500 impresiones/copias mensuales',
      'Incluye tóner, escáner para carta/oficio, refacciones y servicio',
      'Alimentador automático de originales e impresión/copia por ambos lados (dúplex)'
    ]
  },
  {
    id: '5k-bn',
    nombre: 'Paquete 5K B/N',
    categoria: 'bn',
    categoriaLabel: 'Blanco y Negro',
    tagClass: 'plan-tag--bn',
    precio: 1280,
    volumenCorto: '5,000 págs./mes',
    volumenSub: 'Blanco y negro',
    volumenGrupo: 'medio',
    imagen: 'assets/equipos/samsung-bn.webp',
    ficha: 'assets/paquetes/paquete-5k-bn.jpg',
    equipoAlt: 'Multifuncional láser blanco y negro Samsung — Paquete 5K B/N',
    destacado: '',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '5,000 impresiones/copias mensuales',
      'Incluye tóner, escáner para carta/oficio, refacciones y servicio',
      'Alimentador automático de originales e impresión/copia por ambos lados (dúplex)'
    ]
  },
  {
    id: 'basico-color',
    nombre: 'Paquete Básico a Color',
    categoria: 'color',
    categoriaLabel: 'A Color',
    tagClass: 'plan-tag--color',
    precio: 980,
    volumenCorto: '2,500 págs./mes',
    volumenSub: 'A todo color',
    volumenGrupo: 'bajo',
    imagen: 'assets/equipos/epson-color.webp',
    ficha: 'assets/paquetes/paquete-basico-color.jpg',
    equipoAlt: 'Multifuncional a color Epson — Paquete Básico a Color',
    destacado: 'Color accesible',
    caracteristicas: [
      'Equipo multifuncional a color (escanea, imprime y copia)',
      '2,500 impresiones/copias a todo color',
      'Incluye tintas, escáner para carta, refacciones y servicio',
      'Alimentador automático de originales · impresión carta/oficio y copia carta'
    ]
  },
  {
    id: '3k-plus-color',
    nombre: 'Paquete 3K+ a Color',
    categoria: 'color',
    categoriaLabel: 'A Color',
    tagClass: 'plan-tag--color',
    precio: 1480,
    volumenCorto: '3,500 págs./mes',
    volumenSub: 'Hasta doble carta',
    volumenGrupo: 'medio',
    dobleCarta: true,
    imagen: 'assets/equipos/brother-color.webp',
    ficha: 'assets/paquetes/paquete-3k-plus-color.jpg',
    equipoAlt: 'Multifuncional a color Brother doble carta — Paquete 3K+ a Color',
    destacado: 'Más elegido',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '3,500 impresiones/copias a color mensuales',
      'Incluye tintas, escáner carta/oficio hasta doble carta, refacciones y servicio',
      'Alimentador automático de originales e impresión/copia por ambos lados (dúplex)'
    ]
  },
  {
    id: '5k-color',
    nombre: 'Paquete 5K a Color',
    categoria: 'color',
    categoriaLabel: 'A Color',
    tagClass: 'plan-tag--color',
    precio: 1680,
    volumenCorto: '5,000 págs./mes',
    volumenSub: 'Hasta doble carta',
    volumenGrupo: 'medio',
    dobleCarta: true,
    imagen: 'assets/equipos/brother-color.webp',
    ficha: 'assets/paquetes/paquete-5k-color.jpg',
    equipoAlt: 'Multifuncional a color Brother doble carta — Paquete 5K a Color',
    destacado: '',
    caracteristicas: [
      'Equipo multifuncional a color (escanea, imprime y copia)',
      '5,000 impresiones/copias a color mensuales',
      'Incluye tintas, escáner carta/oficio hasta doble carta, refacciones y servicio',
      'Alimentador automático de originales (ADF)'
    ]
  },
  {
    id: '5k-plus-color',
    nombre: 'Paquete 5K+ a Color',
    categoria: 'color',
    categoriaLabel: 'A Color',
    tagClass: 'plan-tag--color',
    precio: 2180,
    volumenCorto: '8,000 págs./mes',
    volumenSub: 'Hasta doble carta',
    volumenGrupo: 'alto',
    dobleCarta: true,
    imagen: 'assets/equipos/brother-color.webp',
    ficha: 'assets/paquetes/paquete-5k-plus-color.jpg',
    equipoAlt: 'Multifuncional a color Brother doble carta — Paquete 5K+ a Color',
    destacado: '',
    caracteristicas: [
      'Equipo multifuncional con conexión a red (escanea, imprime y copia)',
      '8,000 impresiones/copias mensuales',
      'Incluye tintas, escáner carta/oficio hasta doble carta, refacciones y servicio',
      'Alimentador automático de originales e impresión/copia por ambos lados (dúplex)'
    ]
  },
  {
    id: '10k-color',
    nombre: 'Paquete 10K a Color',
    categoria: 'color',
    categoriaLabel: 'A Color',
    tagClass: 'plan-tag--color',
    precio: 2380,
    volumenCorto: '10,000 págs./mes',
    volumenSub: 'Alto volumen color',
    volumenGrupo: 'alto',
    dobleCarta: true,
    imagen: 'assets/equipos/brother-color.webp',
    ficha: 'assets/paquetes/paquete-10k-color.jpg',
    equipoAlt: 'Multifuncional a color Brother 10,000 impresiones — Paquete 10K a Color',
    destacado: 'Alto volumen',
    caracteristicas: [
      'Equipo multifuncional a color (escanea, imprime y copia)',
      '10,000 impresiones/copias a todo color mensuales',
      'Incluye tintas, refacciones y servicio',
      'Alimentador automático · impresión y copia carta/oficio hasta doble carta'
    ]
  },
  {
    id: 'doble-carta-imprentas',
    nombre: 'Doble Carta para Imprentas',
    categoria: 'color',
    categoriaLabel: 'Para Imprentas',
    tagClass: 'plan-tag--imprenta',
    precio: 2380,
    volumenCorto: '3,500 págs./mes',
    volumenSub: 'Tabloide dúplex',
    volumenGrupo: 'medio',
    dobleCarta: true,
    imagen: 'assets/equipos/brother-tabloide.webp',
    ficha: 'assets/paquetes/paquete-doble-carta-color.jpg',
    equipoAlt: 'Multifuncional Brother doble bandeja tabloide — Paquete Doble Carta para Imprentas',
    destacado: 'Especial imprentas',
    caracteristicas: [
      'Equipo multifuncional a color (escanea, imprime y copia)',
      '3,500 impresiones/copias a color · hasta 28 ppm negro / 15 ppm color',
      'Incluye tintas, refacciones y servicio',
      'ADF dúplex · impresión y copia carta, oficio y tabloide por ambos lados'
    ]
  },
  {
    id: 'paquete-duo',
    nombre: 'Paquete Dúo',
    categoria: 'duo',
    categoriaLabel: '2 Equipos · Dúo',
    tagClass: 'plan-tag--duo',
    precio: 2480,
    volumenCorto: 'Color ilimitado + 8,000 B/N',
    volumenSub: '2 multifuncionales',
    volumenGrupo: 'alto',
    imagen: 'assets/equipos/duo-epson-samsung.webp',
    ficha: 'assets/paquetes/paquete-duo.jpg',
    equipoAlt: 'Paquete Dúo — Multifuncional Epson a color más Samsung blanco y negro',
    destacado: 'Color ilimitado',
    caracteristicas: [
      'Equipo multifuncional a color con impresiones y copias ilimitadas a todo color',
      'Equipo multifuncional blanco y negro con 8,000 impresiones/copias mensuales',
      'Incluye tintas, tóner, refacciones y servicio técnico preventivo y correctivo'
    ]
  },
  {
    id: 'paquete-duo-plus',
    nombre: 'Paquete Dúo+',
    categoria: 'duo',
    categoriaLabel: '2 Equipos · Dúo+',
    tagClass: 'plan-tag--duo',
    precio: 2980,
    volumenCorto: 'Color ilimitado + 8,000 B/N',
    volumenSub: 'Doble carta + láser B/N',
    volumenGrupo: 'alto',
    dobleCarta: true,
    imagen: 'assets/equipos/duo-brother-samsung.webp',
    ficha: 'assets/paquetes/paquete-duo-plus.jpg',
    equipoAlt: 'Paquete Dúo+ — Multifuncional Brother color doble carta más Samsung blanco y negro',
    destacado: 'Máxima capacidad',
    caracteristicas: [
      'Equipo multifuncional a color (Brother doble carta) con impresiones/copias ilimitadas',
      'Equipo multifuncional blanco y negro con 8,000 impresiones/copias mensuales',
      'Incluye tintas, tóner, refacciones y servicio técnico preventivo y correctivo'
    ]
  }
];

const HERO_DESTACADOS = [
  {
    id: 'basico-bn',
    tabKicker: 'Blanco y Negro',
    tabName: 'Desde $680/mes',
    titulo: 'Paquete Básico B/N',
    precio: '$680',
    imagen: 'assets/equipos/brother-bn.webp',
    alt: 'Multifuncional láser blanco y negro Brother',
    specs: ['1,500 págs./mes', 'Red + Escáner', 'Dúplex y ADF', 'Tóner incluido'],
    nota: '+IVA en caso de requerir factura · Refacciones y servicio incluidos'
  },
  {
    id: '3k-plus-color',
    tabKicker: 'A Color · Doble Carta',
    tabName: '3K+ ($1,480)',
    titulo: 'Paquete 3K+ a Color',
    precio: '$1,480',
    imagen: 'assets/equipos/brother-color.webp',
    alt: 'Multifuncional a color Brother doble carta',
    specs: ['3,500 págs./mes', 'Hasta doble carta', 'Dúplex y Red', 'Tintas incluidas'],
    nota: '+IVA en caso de requerir factura · Refacciones y servicio incluidos'
  },
  {
    id: 'paquete-duo',
    tabKicker: '2 Equipos · Oficina',
    tabName: 'Dúo ($2,480)',
    titulo: 'Paquete Dúo (2 Equipos)',
    precio: '$2,480',
    imagen: 'assets/equipos/duo-epson-samsung.webp',
    alt: 'Paquete Dúo AITEC con multifuncional a color y láser blanco y negro',
    specs: ['Color ilimitado', '8,000 págs. B/N', '2 equipos incluidos', 'Todo incluido'],
    nota: '+IVA en caso de requerir factura · Tintas, tóner y servicio incluidos'
  }
];

const formatMXN = (amount) =>
  '$' + Number(amount).toLocaleString('es-MX');

const buildWhatsAppUrl = (message, phone = WHATSAPP_MAIN) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const CHECK_ICON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initHeroShowcase();
  initCatalog();
  initQuoteForm();
  initScrollReveal();
});

/* Sticky header shadow */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Mobile drawer */
function initMobileNav() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('is-open'));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

/* Hero interactive real-equipment showcase */
function initHeroShowcase() {
  const tabsWrap = document.getElementById('showcase-tabs');
  const imgEl = document.getElementById('showcase-img');
  const titleEl = document.getElementById('showcase-title');
  const priceEl = document.getElementById('showcase-price');
  const specsEl = document.getElementById('showcase-specs');
  const noteEl = document.getElementById('showcase-note');
  const ctaEl = document.getElementById('showcase-cta');

  if (!tabsWrap || !imgEl) return;

  const renderShowcase = (idx) => {
    const item = HERO_DESTACADOS[idx] || HERO_DESTACADOS[0];
    tabsWrap.querySelectorAll('.showcase-tab').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    imgEl.src = item.imagen;
    imgEl.alt = item.alt;
    titleEl.textContent = item.titulo;
    priceEl.innerHTML = `${item.precio} <small>/ mes</small>`;
    specsEl.innerHTML = item.specs.map((s) => `<li>${s}</li>`).join('');
    noteEl.textContent = item.nota;
    ctaEl.href = buildWhatsAppUrl(
      `Hola AITEC, me interesa cotizar el ${item.titulo} (${item.precio}/mes).`
    );
  };

  tabsWrap.innerHTML = HERO_DESTACADOS.map(
    (item, i) => `
      <button type="button" class="showcase-tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-index="${i}">
        <span class="showcase-tab-kicker">${item.tabKicker}</span>
        <span class="showcase-tab-name">${item.tabName}</span>
      </button>
    `
  ).join('');

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.showcase-tab');
    if (!btn) return;
    renderShowcase(Number(btn.dataset.index));
  });

  renderShowcase(0);
}

/* Interactive 12-package catalog + Lightbox */
function initCatalog() {
  const grid = document.getElementById('catalog-grid');
  const tabs = document.querySelectorAll('.filter-tab');
  const chips = document.querySelectorAll('.volume-chip');
  const selectPlan = document.getElementById('form-paquete');

  if (!grid) return;

  // Populate quote form package selector
  if (selectPlan) {
    PAQUETES.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = `${p.nombre} (${formatMXN(p.precio)}/mes)`;
      opt.textContent = `${p.nombre} — ${formatMXN(p.precio)}/mes (${p.volumenCorto})`;
      selectPlan.appendChild(opt);
    });
  }

  let activeCat = 'todos';
  let activeVol = 'todos';
  let currentFiltered = [...PAQUETES];
  let lightboxIndex = 0;

  const filterList = () => {
    return PAQUETES.filter((p) => {
      const matchCat = activeCat === 'todos' || p.categoria === activeCat;
      let matchVol = true;
      if (activeVol === 'bajo') matchVol = p.volumenGrupo === 'bajo';
      else if (activeVol === 'medio') matchVol = p.volumenGrupo === 'medio';
      else if (activeVol === 'alto') matchVol = p.volumenGrupo === 'alto';
      else if (activeVol === 'doble-carta') matchVol = Boolean(p.dobleCarta);
      return matchCat && matchVol;
    });
  };

  const renderCards = () => {
    currentFiltered = filterList();

    if (!currentFiltered.length) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: var(--bg-surface); border: 1px solid var(--border-hairline); border-radius: var(--radius-lg);">
          <p style="margin: 0 0 12px; font-weight: 600;">No hay paquetes que combinen ambos filtros.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-catalog-filters">Ver los 12 paquetes</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-catalog-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCat = 'todos';
          activeVol = 'todos';
          syncFilterUI();
          renderCards();
        });
      }
      return;
    }

    grid.innerHTML = currentFiltered
      .map((p, idx) => {
        const waMsg = `Hola AITEC, me gustaría cotizar el ${p.nombre} de ${formatMXN(p.precio)}/mes (${p.volumenCorto}).`;
        return `
          <article class="plan-card" data-plan-id="${p.id}">
            <div class="plan-card-head">
              <span class="plan-tag ${p.tagClass}">${p.categoriaLabel}</span>
              ${p.destacado ? `<span class="plan-highlight">${p.destacado}</span>` : ''}
            </div>

            <div class="plan-stage" data-open-flyer="${idx}" role="button" tabindex="0" aria-label="Ver ficha oficial de ${p.nombre}">
              <img src="${p.imagen}" alt="${p.equipoAlt}" decoding="async" />
            </div>

            <div class="plan-body">
              <div class="plan-title-row">
                <h3 class="plan-name">${p.nombre}</h3>
              </div>

              <div class="plan-price-block">
                <span class="plan-price">${formatMXN(p.precio)}</span>
                <span class="plan-period">MXN / mes</span>
              </div>
              <p class="plan-iva">+IVA en caso de requerir factura</p>

              <div class="plan-volume-box">
                <span class="plan-volume-main">${p.volumenCorto}</span>
                <span class="plan-volume-sub">${p.volumenSub}</span>
              </div>

              <ul class="plan-features">
                ${p.caracteristicas.map((c) => `<li>${CHECK_ICON}<span>${c}</span></li>`).join('')}
              </ul>

              <div class="plan-actions">
                <a class="btn btn-primary btn-sm" href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">
                  Cotizar por WhatsApp
                </a>
                <button type="button" class="btn btn-outline btn-sm" data-open-flyer="${idx}" title="Ver ficha oficial del paquete">
                  Ver ficha
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  };

  const syncFilterUI = () => {
    tabs.forEach((t) => {
      const isActive = t.dataset.category === activeCat;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-pressed', String(isActive));
    });
    chips.forEach((c) => {
      const isActive = c.dataset.volume === activeVol;
      c.classList.toggle('is-active', isActive);
      c.setAttribute('aria-pressed', String(isActive));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCat = tab.dataset.category;
      syncFilterUI();
      renderCards();
    });
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.volume;
      activeVol = activeVol === val ? 'todos' : val;
      syncFilterUI();
      renderCards();
    });
  });

  // Lightbox Modal for Official Package Flyers
  const lightbox = document.getElementById('flyer-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbWa = document.getElementById('lightbox-wa');
  const lbSelect = document.getElementById('lightbox-select');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  const openLightbox = (index) => {
    if (!lightbox || !currentFiltered.length) return;
    lightboxIndex = (index + currentFiltered.length) % currentFiltered.length;
    const plan = currentFiltered[lightboxIndex];
    lbTitle.textContent = `${plan.nombre} — ${formatMXN(plan.precio)}/mes`;
    lbImg.src = plan.ficha;
    lbImg.alt = `Ficha oficial de ${plan.nombre} AITEC`;
    lbWa.href = buildWhatsAppUrl(
      `Hola AITEC, vi la ficha del ${plan.nombre} (${formatMXN(plan.precio)}/mes) en aitecsistema.com y me gustaría cotizarlo.`
    );
    lbSelect.dataset.planValue = `${plan.nombre} (${formatMXN(plan.precio)}/mes)`;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-flyer]');
    if (!trigger) return;
    openLightbox(Number(trigger.dataset.openFlyer));
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-open-flyer]');
    if (!trigger) return;
    e.preventDefault();
    openLightbox(Number(trigger.dataset.openFlyer));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(lightboxIndex + 1));

  if (lbSelect) {
    lbSelect.addEventListener('click', () => {
      const val = lbSelect.dataset.planValue;
      closeLightbox();
      const tipo = document.getElementById('form-tipo');
      const paq = document.getElementById('form-paquete');
      if (tipo) tipo.value = 'Renta de multifuncional';
      if (paq && val) paq.value = val;
      const contacto = document.getElementById('contacto');
      if (contacto) contacto.scrollIntoView({ behavior: 'smooth' });
      const nombreInput = document.getElementById('form-nombre');
      if (nombreInput) setTimeout(() => nombreInput.focus(), 450);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
    });
  }

  renderCards();
}

/* Quote Form — validates & builds structured WhatsApp message */
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  const feedback = document.getElementById('form-feedback');
  const altBtn = document.getElementById('btn-send-alt');
  const tipoSelect = document.getElementById('form-tipo');
  const paqueteWrap = document.getElementById('field-paquete-wrap');

  if (!form || !feedback) return;

  const togglePackageField = () => {
    if (!tipoSelect || !paqueteWrap) return;
    const show = tipoSelect.value === 'Renta de multifuncional';
    paqueteWrap.style.display = show ? 'flex' : 'none';
  };

  if (tipoSelect) {
    tipoSelect.addEventListener('change', togglePackageField);
    togglePackageField();
  }

  const composeMessage = () => {
    const nombre = document.getElementById('form-nombre').value.trim();
    const empresa = document.getElementById('form-empresa').value.trim();
    const telefono = document.getElementById('form-telefono').value.trim();
    const tipo = document.getElementById('form-tipo').value;
    const paquete = document.getElementById('form-paquete').value;
    const factura = document.getElementById('form-factura').checked;
    const detalles = document.getElementById('form-detalles').value.trim();

    if (!nombre || !telefono) {
      return { error: 'Por favor escribe tu nombre y un teléfono o WhatsApp de contacto.' };
    }

    const lines = [
      'Hola AITEC, solicito una cotización desde aitecsistema.com:',
      `• Nombre: ${nombre}`,
      empresa ? `• Empresa / Negocio: ${empresa}` : null,
      `• Teléfono: ${telefono}`,
      `• Servicio: ${tipo}`,
      tipo === 'Renta de multifuncional' && paquete ? `• Paquete de interés: ${paquete}` : null,
      `• ¿Requiere factura?: ${factura ? 'Sí (+IVA)' : 'No'}`,
      detalles ? `• Detalles: ${detalles}` : null
    ].filter(Boolean);

    return { text: lines.join('\n') };
  };

  const handleSubmit = (phone) => {
    const res = composeMessage();
    if (res.error) {
      feedback.className = 'form-feedback form-feedback--error is-visible';
      feedback.textContent = res.error;
      return;
    }

    const url = buildWhatsAppUrl(res.text, phone);
    feedback.className = 'form-feedback form-feedback--success is-visible';
    feedback.innerHTML = `
      <strong>¡Listo!</strong> Se preparó tu solicitud para WhatsApp.
      <a href="${url}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; font-weight: 700; margin-left: 4px;">
        Abrir conversación ahora
      </a>
    `;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit(WHATSAPP_MAIN);
  });

  if (altBtn) {
    altBtn.addEventListener('click', () => handleSubmit(WHATSAPP_ALT));
  }
}

/* Smooth reveal on scroll */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}
