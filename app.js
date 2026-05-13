/* ============================================================
   Historia Corrupta — lógica del prototipo
   - Render de casos en 3 columnas
   - Scroll-spy en el índice de eras
   - Drawer con filtros (era ∩ tipo)
   ============================================================ */

(function () {
  "use strict";

  const DATA = window.CORRUPCION_DATA || [];

  const ERAS = [
    "Virreinato",
    "Independencia",
    "Era del Guano",
    "Reconstrucción",
    "República Aristocrática",
    "Militarismo",
    "Transición democrática",
    "Post-Fujimori"
  ];
  const TYPES = [
    "Cargos vendibles",
    "Contratos públicos",
    "Sobornos políticos",
    "Manipulación judicial",
    "Fraude fiscal",
    "Captura del Estado"
  ];

  const ERA_RANGE = {
    "Virreinato":              "1532–1821",
    "Independencia":           "1821–1845",
    "Era del Guano":           "1845–1879",
    "Reconstrucción":          "1883–1919",
    "República Aristocrática": "1919–1968",
    "Militarismo":             "1968–1980",
    "Transición democrática":  "1980–2000",
    "Post-Fujimori":           "2000–2025"
  };

  const state = { era: "all", type: "all" };

  /* ---------- helpers ---------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ============================================================
     RENDER: casos
     ============================================================ */
  function renderPlaceholder(item) {
    if (!item) return "";
    const kind = item.kind || "photo";
    const glyph = item.glyph || (item.label || "").split(" ")[0].slice(0, 4).toUpperCase();
    const hasImage = !!item.src;
    const bgMod = item.bgMode ? ` ph--bg-${item.bgMode}` : "";
    const cls = `ph ph--${kind}${hasImage ? " ph--has-image" : ""}${bgMod}`;
    const altText = item.alt || item.caption || item.label || "";

    const imageLayer = hasImage
      ? `<img class="ph__img" src="${escapeAttr(item.src)}" alt="${escapeAttr(altText)}" />
         <div class="ph__tint"></div>`
      : `<div class="ph__shape"></div>`;

    return `
      <figure class="${cls}" data-glyph="${escapeHtml(glyph)}">
        ${imageLayer}
        <div class="ph__grain"></div>
        <span class="ph__label">${escapeHtml(item.label || "")}</span>
      </figure>
      <figcaption class="ph__caption">${escapeHtml(item.caption || "")}</figcaption>
    `;
  }

  function renderMediaItem(item) {
    return `<div class="media-item">${renderPlaceholder(item)}</div>`;
  }

  function renderCase(ev, index) {
    const summaryParas = ev.summary.map(p => `<p class="case__lede">${escapeHtml(p)}</p>`).join("");
    const inline = ev.inline ? `<div class="case__inline">${renderPlaceholder(ev.inline)}</div>` : "";
    const media = (ev.media || []).map(renderMediaItem).join("");
    const eraRange = ERA_RANGE[ev.era] || "";

    return `
      <article class="case" data-era="${escapeAttr(ev.era)}" data-type="${escapeAttr(ev.type)}" data-id="${escapeAttr(ev.id)}" data-screen-label="${String(index + 2).padStart(2, "0")} ${ev.year} ${ev.title}">
        <div class="case__center">
          <div class="case__year-ghost">${ev.year}</div>
          <div class="case__eyebrow">${escapeHtml(ev.era)} · ${escapeHtml(eraRange)}</div>
          <h3 class="case__title">
            <button class="case__title-btn" type="button" data-open-detail="${escapeAttr(ev.id)}">${escapeHtml(ev.title)}</button>
          </h3>
          ${summaryParas}
          ${inline}
          <div class="case__tags">
            <span class="tag">${escapeHtml(ev.era)}</span>
            <span class="tag tag--type">${escapeHtml(ev.type)}</span>
          </div>
          <button class="case__readmore" type="button" data-open-detail="${escapeAttr(ev.id)}">
            Leer ficha completa
          </button>
        </div>
        <div class="case__right">
          ${media}
        </div>
      </article>
    `;
  }

  /* ============================================================
     DETAIL PANEL
     ============================================================ */
  let currentDetailId = null;

  function visibleEvents() {
    return DATA
      .filter(d => state.era  === "all" || state.era  === d.era)
      .filter(d => state.type === "all" || state.type === d.type)
      .sort((a, b) => a.year - b.year);
  }

  function renderDetail(ev) {
    const placeholderNote = (ev.extended || []).some(p => p.includes("[PLACEHOLDER]"))
      ? `<p class="placeholder-note">Contenido de ejemplo — reemplazar en <code>data.js → ${escapeHtml(ev.id)} → extended/facts/actors/sources</code>.</p>`
      : "";

    const heroMedia = (ev.inline || (ev.media && ev.media[0])) || null;
    const heroHtml = heroMedia ? `<div class="detail__hero">${renderPlaceholder(heroMedia)}</div>` : "";

    const extendedParas = (ev.extended || []).map(p =>
      `<p class="detail__lede">${escapeHtml(p)}</p>`
    ).join("");

    const factsHtml = (ev.facts || []).map(f => `
      <div class="fact-row">
        <div class="fact-row__label">${escapeHtml(f.label)}</div>
        <div class="fact-row__value">${escapeHtml(f.value)}</div>
      </div>
    `).join("");

    const actorsHtml = (ev.actors || []).map(a =>
      `<span class="actor-pill">${escapeHtml(a)}</span>`
    ).join("");

    const sourcesHtml = (ev.sources || []).map(s =>
      `<li>${escapeHtml(s)}</li>`
    ).join("");

    const parallelHtml = ev.parallel ? `
      <aside class="detail__parallel">
        <div class="detail__parallel-kicker">— ${escapeHtml(ev.parallel.kicker || "Eco contemporáneo")} · ${escapeHtml(ev.parallel.period || "")}</div>
        <h4 class="detail__parallel-title">${escapeHtml(ev.parallel.headline || "")}</h4>
        ${(ev.parallel.body || []).map(p => `<p class="detail__parallel-body">${escapeHtml(p)}</p>`).join("")}
        ${ev.parallel.sources && ev.parallel.sources.length ? `
          <ul class="detail__parallel-sources">
            ${ev.parallel.sources.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>` : ""}
      </aside>` : "";

    const eraRange = ERA_RANGE[ev.era] || "";

    return `
      <div class="detail__year">${ev.year}</div>
      <div class="detail__eyebrow">${escapeHtml(ev.era)} · ${escapeHtml(eraRange)}</div>
      <h2 class="detail__title" id="detail-title">${escapeHtml(ev.title)}</h2>
      <div class="detail__tags">
        <span class="tag">${escapeHtml(ev.era)}</span>
        <span class="tag tag--type">${escapeHtml(ev.type)}</span>
      </div>

      ${heroHtml}

      ${placeholderNote}

      <div class="detail__section">
        <h4 class="detail__section-label">Contexto y mecánica</h4>
        ${extendedParas || '<p class="detail__lede"><em>Sin contenido extendido aún.</em></p>'}
      </div>

      ${parallelHtml}

      ${factsHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">Datos clave</h4>
        <div class="fact-list">${factsHtml}</div>
      </div>` : ""}

      ${actorsHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">Actores</h4>
        <div class="actor-list">${actorsHtml}</div>
      </div>` : ""}

      ${sourcesHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">Fuentes consultadas</h4>
        <ul class="source-list">${sourcesHtml}</ul>
      </div>` : ""}

      <div class="detail__nav" id="detail-nav">
        <button class="detail__nav-btn prev" type="button" data-dir="-1">
          <span class="detail__nav-hint">← Anterior</span>
          <span class="detail__nav-label">—</span>
        </button>
        <button class="detail__nav-btn next" type="button" data-dir="1">
          <span class="detail__nav-hint">Siguiente →</span>
          <span class="detail__nav-label">—</span>
        </button>
      </div>
    `;
  }

  function openDetail(id) {
    const ev = DATA.find(d => d.id === id);
    if (!ev) return;
    currentDetailId = id;

    $("#detail-crumb").innerHTML = `${escapeHtml(ev.era)} <span class="sep">/</span> ${escapeHtml(ev.type)}`;
    $("#detail-body").innerHTML = renderDetail(ev);
    $("#detail-body").scrollTop = 0;

    wireDetailNav();

    $("#detail").classList.add("is-open");
    $("#detail-overlay").classList.add("is-open");
    $("#detail").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDetail() {
    $("#detail").classList.remove("is-open");
    $("#detail-overlay").classList.remove("is-open");
    $("#detail").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentDetailId = null;
  }

  function wireDetailNav() {
    const list = visibleEvents();
    const idx = list.findIndex(d => d.id === currentDetailId);
    const prev = list[idx - 1];
    const next = list[idx + 1];

    const prevBtn = $(".detail__nav-btn.prev", $("#detail-body"));
    const nextBtn = $(".detail__nav-btn.next", $("#detail-body"));
    if (!prevBtn || !nextBtn) return;

    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    prevBtn.querySelector(".detail__nav-label").textContent = prev ? `${prev.year} · ${prev.title}` : "Inicio";
    nextBtn.querySelector(".detail__nav-label").textContent = next ? `${next.year} · ${next.title}` : "Fin";

    prevBtn.onclick = (e) => { e.stopPropagation(); if (prev) openDetail(prev.id); };
    nextBtn.onclick = (e) => { e.stopPropagation(); if (next) openDetail(next.id); };
  }

  function setupDetail() {
    $("#detail-close").addEventListener("click", closeDetail);
    $("#detail-overlay").addEventListener("click", closeDetail);

    // delegación: solo abre detalle desde elementos con data-open-detail (título o "Leer ficha completa")
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-detail]");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        openDetail(btn.dataset.openDetail);
      }
    });

    // teclado: Escape cierra el panel; flechas navegan entre casos
    document.addEventListener("keydown", (e) => {
      if (currentDetailId) {
        if (e.key === "Escape") closeDetail();
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const list = visibleEvents();
          const idx = list.findIndex(d => d.id === currentDetailId);
          const target = e.key === "ArrowRight" ? list[idx + 1] : list[idx - 1];
          if (target) openDetail(target.id);
        }
      }
    });
  }

  function renderAllCases() {
    const root = $("#cases-root");
    const ordered = DATA.slice().sort((a, b) => a.year - b.year);
    root.innerHTML = ordered.map(renderCase).join("");
    $("#count-total").textContent = ordered.length;
  }

  /* ============================================================
     FILTROS
     ============================================================ */
  function renderFilters() {
    const eraGroup  = $('[data-filter-group="era"]');
    const typeGroup = $('[data-filter-group="type"]');

    const make = (group, key, label) => {
      const b = document.createElement("button");
      b.className = "chip";
      b.type = "button";
      b.dataset.group = group;
      b.dataset.key = key;
      b.textContent = label;
      if (state[group] === key) b.classList.add("is-active");
      b.addEventListener("click", () => {
        state[group] = key;
        updateChipStates();
        applyFilters();
      });
      return b;
    };

    eraGroup.appendChild(make("era", "all", "Todas"));
    ERAS.forEach(e => eraGroup.appendChild(make("era", e, e)));

    typeGroup.appendChild(make("type", "all", "Todos"));
    TYPES.forEach(t => typeGroup.appendChild(make("type", t, t)));
  }

  function updateChipStates() {
    $$(".chip").forEach(chip => {
      chip.classList.toggle("is-active", state[chip.dataset.group] === chip.dataset.key);
    });
  }

  function applyFilters() {
    let visible = 0;
    $$(".case").forEach(c => {
      const okEra  = state.era  === "all" || state.era  === c.dataset.era;
      const okType = state.type === "all" || state.type === c.dataset.type;
      const ok = okEra && okType;
      c.classList.toggle("is-dimmed", !ok);
      if (ok) visible++;
    });
    $("#count-visible").textContent = visible;
    $("#scroll-area").classList.toggle("is-empty", visible === 0);
  }

  function resetFilters() {
    state.era = "all";
    state.type = "all";
    updateChipStates();
    applyFilters();
  }

  /* ============================================================
     SCROLL-SPY del índice de eras
     ============================================================ */
  function setupScrollSpy() {
    const cases = $$(".case");
    if (!cases.length) return;

    const eraToCases = new Map();
    cases.forEach(c => {
      const era = c.dataset.era;
      if (!eraToCases.has(era)) eraToCases.set(era, []);
      eraToCases.get(era).push(c);
    });

    let activeEra = null;
    function setActive(era) {
      if (era === activeEra) return;
      activeEra = era;
      $$(".era-link").forEach(l => {
        l.classList.toggle("is-active", l.dataset.eraTarget === era);
      });
    }

    // Observer: la era activa es la del primer caso visible
    const io = new IntersectionObserver((entries) => {
      // recoger todas las entradas que actualmente intersectan
      const visibleCases = $$(".case").filter(c => {
        const r = c.getBoundingClientRect();
        return r.bottom > window.innerHeight * 0.2 && r.top < window.innerHeight * 0.6;
      });
      if (visibleCases.length) {
        // tomar el primero por posición vertical
        visibleCases.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        setActive(visibleCases[0].dataset.era);
      }
    }, {
      rootMargin: "-20% 0px -40% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1]
    });
    cases.forEach(c => io.observe(c));

    // Clicks en el índice → scroll al primer caso visible de esa era (respetando filtros)
    $$(".era-link").forEach(link => {
      link.addEventListener("click", () => {
        const era = link.dataset.eraTarget;
        // priorizar casos no filtrados (no dimmed)
        const list = (eraToCases.get(era) || []);
        const target = list.find(c => !c.classList.contains("is-dimmed")) || list[0];
        if (!target) return;
        const top = window.scrollY + target.getBoundingClientRect().top - 60;
        window.scrollTo({ top, behavior: "smooth" });
        // en mobile, cerrar el drawer izquierdo si está abierto
        $("#col-left").classList.remove("is-open");
      });
    });

    // pulso inicial
    setTimeout(() => {
      const firstCase = cases[0];
      if (firstCase) setActive(firstCase.dataset.era);
    }, 100);
  }

  /* ============================================================
     DRAWER (menú + filtros)
     ============================================================ */
  function setupDrawer() {
    const drawer = $("#drawer");
    const overlay = $("#drawer-overlay");

    function open() {
      drawer.classList.add("is-open");
      overlay.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      drawer.classList.remove("is-open");
      overlay.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    $("#open-menu").addEventListener("click", open);
    $("#close-menu").addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });

    $("#reset-filters").addEventListener("click", resetFilters);
  }

  /* ============================================================
     UTIL: escape
     ============================================================ */
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function escapeAttr(s) { return escapeHtml(s); }

  /* ============================================================
     LIGHTBOX — visor de imagen ampliada
     ============================================================ */
  function setupLightbox() {
    const overlay = $("#lightbox-overlay");
    const box = $("#lightbox");
    const img = $("#lightbox-img");
    const caption = $("#lightbox-caption");
    const closeBtn = $("#lightbox-close");
    let lastFocus = null;

    function open(srcEl) {
      const src = srcEl.dataset.full || srcEl.getAttribute("src");
      const alt = srcEl.getAttribute("alt") || "";
      lastFocus = document.activeElement;
      img.src = src;
      img.alt = alt;

      // Caption: prefer figcaption sibling, fallback to alt
      let cap = "";
      const fig = srcEl.closest("figure");
      if (fig && fig.nextElementSibling && fig.nextElementSibling.classList.contains("ph__caption")) {
        cap = fig.nextElementSibling.innerHTML;
      } else if (alt) {
        cap = alt;
      }
      caption.innerHTML = cap;

      box.classList.add("is-open");
      overlay.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      box.classList.remove("is-open");
      overlay.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      img.src = "";
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    box.addEventListener("click", (e) => {
      // click fuera de la imagen cierra
      if (e.target === box || e.target.classList.contains("lightbox__figure")) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("is-open")) close();
    });

    // delegación: cualquier imagen .ph__img abre el lightbox
    document.addEventListener("click", (e) => {
      const target = e.target.closest(".ph__img, [data-lightbox]");
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      open(target);
    });

    // accesibilidad teclado en figuras con imagen
    document.querySelectorAll(".ph--has-image").forEach((fig) => {
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Ampliar imagen");
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const im = fig.querySelector(".ph__img");
          if (im) open(im);
        }
      });
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    renderAllCases();
    renderFilters();
    applyFilters();
    setupDrawer();
    setupDetail();
    setupScrollSpy();
    setupLightbox();
  });
})();
