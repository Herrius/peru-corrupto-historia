/* ============================================================
   Historia Corrupta — lógica del prototipo (bilingüe ES/EN)
   - Render de casos en 3 columnas
   - Scroll-spy en el índice de eras
   - Drawer con filtros (era ∩ tipo)
   ============================================================ */

(function () {
  "use strict";

  /* ============================================================
     LANGUAGE DETECTION
     Trust <html lang> from each HTML file (most portable: works on
     Cloudflare Pages, local server, and file://).
     ============================================================ */
  const LANG = document.documentElement.lang === "en" ? "en" : "es";

  const DATA = window.CORRUPCION_DATA || [];

  /* ============================================================
     UI STRINGS (per language)
     ============================================================ */
  const UI = {
    es: {
      menu: "MENÚ",
      close: "Cerrar",
      closeX: "Cerrar ✕",
      menuTitle: "Menú · Filtros",
      filterEraLabel: "Filtrar por era",
      filterTypeLabel: "Filtrar por tipo de corrupción",
      casesVisible: "casos visibles",
      clearFilters: "Limpiar filtros",
      readFull: "Leer ficha completa",
      prevLabel: "← Anterior",
      nextLabel: "Siguiente →",
      start: "Inicio",
      end: "Fin",
      noMatches: "Ningún caso coincide con los filtros activos.",
      sectionContext: "Contexto y mecánica",
      sectionFacts: "Datos clave",
      sectionActors: "Actores",
      sectionSources: "Fuentes consultadas",
      parallelKickerDefault: "Eco contemporáneo",
      placeholder: "Contenido de ejemplo — reemplazar en",
      noExtended: "Sin contenido extendido aún.",
      allFilter: "Todas",
      allFilterMasc: "Todos",
      enlargeImage: "Ampliar imagen",
      langToggleTo: "EN",
      langToggleAriaLabel: "Switch to English"
    },
    en: {
      menu: "MENU",
      close: "Close",
      closeX: "Close ✕",
      menuTitle: "Menu · Filters",
      filterEraLabel: "Filter by era",
      filterTypeLabel: "Filter by type of corruption",
      casesVisible: "cases visible",
      clearFilters: "Clear filters",
      readFull: "Read full case",
      prevLabel: "← Previous",
      nextLabel: "Next →",
      start: "Start",
      end: "End",
      noMatches: "No cases match the active filters.",
      sectionContext: "Context and mechanics",
      sectionFacts: "Key facts",
      sectionActors: "Actors",
      sectionSources: "Sources consulted",
      parallelKickerDefault: "Contemporary echo",
      placeholder: "Sample content — replace in",
      noExtended: "No extended content yet.",
      allFilter: "All",
      allFilterMasc: "All",
      enlargeImage: "Enlarge image",
      langToggleTo: "ES",
      langToggleAriaLabel: "Cambiar a español"
    }
  };
  const T = UI[LANG];

  /* ============================================================
     ERA / TYPE LABELS per language (keys are logical, stable)
     ============================================================ */
  const ERA_KEYS = [
    "Virreinato",
    "Independencia",
    "Era del Guano",
    "Reconstrucción",
    "República Aristocrática",
    "Militarismo",
    "Transición democrática",
    "Post-Fujimori"
  ];

  const ERA_LABELS = {
    es: {
      "Virreinato": "Virreinato",
      "Independencia": "Independencia",
      "Era del Guano": "Era del Guano",
      "Reconstrucción": "Reconstrucción",
      "República Aristocrática": "Rep. Aristocrática",
      "Militarismo": "Militarismo",
      "Transición democrática": "Transición",
      "Post-Fujimori": "Post-Fujimori"
    },
    en: {
      "Virreinato": "Viceroyalty",
      "Independencia": "Independence",
      "Era del Guano": "Guano Era",
      "Reconstrucción": "Reconstruction",
      "República Aristocrática": "Aristocratic Rep.",
      "Militarismo": "Military Rule",
      "Transición democrática": "Democratic Transition",
      "Post-Fujimori": "Post-Fujimori"
    }
  };
  const ERA_LABELS_FULL = {
    es: ERA_LABELS.es,
    en: {
      "Virreinato": "Viceroyalty",
      "Independencia": "Independence",
      "Era del Guano": "Guano Era",
      "Reconstrucción": "Reconstruction",
      "República Aristocrática": "Aristocratic Republic",
      "Militarismo": "Military Rule",
      "Transición democrática": "Democratic Transition",
      "Post-Fujimori": "Post-Fujimori"
    }
  };

  const TYPE_KEYS = [
    "Cargos vendibles",
    "Contratos públicos",
    "Sobornos políticos",
    "Manipulación judicial",
    "Fraude fiscal",
    "Captura del Estado"
  ];

  const TYPE_LABELS = {
    es: {
      "Cargos vendibles": "Cargos vendibles",
      "Contratos públicos": "Contratos públicos",
      "Sobornos políticos": "Sobornos políticos",
      "Manipulación judicial": "Manipulación judicial",
      "Fraude fiscal": "Fraude fiscal",
      "Captura del Estado": "Captura del Estado"
    },
    en: {
      "Cargos vendibles": "Venal offices",
      "Contratos públicos": "Public contracts",
      "Sobornos políticos": "Political bribery",
      "Manipulación judicial": "Judicial manipulation",
      "Fraude fiscal": "Fiscal fraud",
      "Captura del Estado": "State capture"
    }
  };

  const ERA_RANGE = {
    "Virreinato":              "1532–1821",
    "Independencia":           "1821–1845",
    "Era del Guano":           "1845–1879",
    "Reconstrucción":          "1883–1919",
    "República Aristocrática": "1919–1968",
    "Militarismo":             "1968–1980",
    "Transición democrática":  "1980–2000",
    "Post-Fujimori":           "2000–2021"
  };

  const state = { era: "all", type: "all" };

  /* ---------- helpers ---------- */
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* Path prefix for assets: /en/ is one level deeper, so prepend ../ */
  const ASSET_PREFIX = LANG === "en" ? "../" : "";
  function resolveSrc(src) {
    if (!src) return src;
    if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return src;
    return ASSET_PREFIX + src;
  }

  /* Resolve i18n: returns the translated object for a case (or empty fallback) */
  function tCase(ev) {
    return (ev && ev.i18n && ev.i18n[LANG]) || (ev && ev.i18n && ev.i18n.es) || {};
  }
  /* Resolve i18n for a media/inline item: merge top-level (src/kind) with translated (label/caption/alt) */
  function tMedia(item) {
    if (!item) return null;
    const localized = (item.i18n && item.i18n[LANG]) || (item.i18n && item.i18n.es) || {};
    const merged = Object.assign({}, item, localized);
    if (merged.src) merged.src = resolveSrc(merged.src);
    return merged;
  }
  function eraLabel(era) {
    return (ERA_LABELS[LANG] && ERA_LABELS[LANG][era]) || era;
  }
  function typeLabel(type) {
    return (TYPE_LABELS[LANG] && TYPE_LABELS[LANG][type]) || type;
  }

  /* ============================================================
     RENDER: casos
     ============================================================ */
  function renderPlaceholder(item) {
    if (!item) return "";
    const it = tMedia(item);
    const kind = it.kind || "photo";
    const glyph = it.glyph || (it.label || "").split(" ")[0].slice(0, 4).toUpperCase();
    const hasImage = !!it.src;
    const bgMod = it.bgMode ? ` ph--bg-${it.bgMode}` : "";
    const cls = `ph ph--${kind}${hasImage ? " ph--has-image" : ""}${bgMod}`;
    const altText = it.alt || it.caption || it.label || "";

    const imageLayer = hasImage
      ? `<img class="ph__img" src="${escapeAttr(it.src)}" alt="${escapeAttr(altText)}" />
         <div class="ph__tint"></div>`
      : `<div class="ph__shape"></div>`;

    return `
      <figure class="${cls}" data-glyph="${escapeHtml(glyph)}">
        ${imageLayer}
        <div class="ph__grain"></div>
        <span class="ph__label">${escapeHtml(it.label || "")}</span>
      </figure>
      <figcaption class="ph__caption">${escapeHtml(it.caption || "")}</figcaption>
    `;
  }

  function renderMediaItem(item) {
    return `<div class="media-item">${renderPlaceholder(item)}</div>`;
  }

  function renderCase(ev, index) {
    const tx = tCase(ev);
    const summary = tx.summary || [];
    const summaryParas = summary.map(p => `<p class="case__lede">${escapeHtml(p)}</p>`).join("");
    const inline = ev.inline ? `<div class="case__inline">${renderPlaceholder(ev.inline)}</div>` : "";
    const media = (ev.media || []).map(renderMediaItem).join("");
    const eraRange = ERA_RANGE[ev.era] || "";
    const eraLbl = eraLabel(ev.era);
    const typeLbl = typeLabel(ev.type);
    const title = tx.title || "";

    return `
      <article class="case" data-era="${escapeAttr(ev.era)}" data-type="${escapeAttr(ev.type)}" data-id="${escapeAttr(ev.id)}" data-screen-label="${String(index + 2).padStart(2, "0")} ${ev.year} ${title}">
        <div class="case__center">
          <div class="case__year-ghost">${ev.year}</div>
          <div class="case__eyebrow">${escapeHtml(eraLbl)} · ${escapeHtml(eraRange)}</div>
          <h3 class="case__title">
            <button class="case__title-btn" type="button" data-open-detail="${escapeAttr(ev.id)}">${escapeHtml(title)}</button>
          </h3>
          ${summaryParas}
          ${inline}
          <div class="case__tags">
            <span class="tag">${escapeHtml(eraLbl)}</span>
            <span class="tag tag--type">${escapeHtml(typeLbl)}</span>
          </div>
          <button class="case__readmore" type="button" data-open-detail="${escapeAttr(ev.id)}">
            ${escapeHtml(T.readFull)}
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
    const tx = tCase(ev);
    const extended = tx.extended || [];
    const facts = tx.facts || [];
    const actors = tx.actors || [];
    const sources = tx.sources || [];
    const parallel = tx.parallel || null;
    const title = tx.title || "";
    const eraLbl = eraLabel(ev.era);
    const typeLbl = typeLabel(ev.type);

    const placeholderNote = extended.some(p => p.includes("[PLACEHOLDER]"))
      ? `<p class="placeholder-note">${escapeHtml(T.placeholder)} <code>data.js → ${escapeHtml(ev.id)} → extended/facts/actors/sources</code>.</p>`
      : "";

    const heroMedia = (ev.inline || (ev.media && ev.media[0])) || null;
    const heroHtml = heroMedia ? `<div class="detail__hero">${renderPlaceholder(heroMedia)}</div>` : "";

    const extendedParas = extended.map(p =>
      `<p class="detail__lede">${escapeHtml(p)}</p>`
    ).join("");

    const factsHtml = facts.map(f => `
      <div class="fact-row">
        <div class="fact-row__label">${escapeHtml(f.label)}</div>
        <div class="fact-row__value">${escapeHtml(f.value)}</div>
      </div>
    `).join("");

    const actorsHtml = actors.map(a =>
      `<span class="actor-pill">${escapeHtml(a)}</span>`
    ).join("");

    const sourcesHtml = sources.map(s =>
      `<li>${escapeHtml(s)}</li>`
    ).join("");

    const parallelHtml = parallel ? `
      <aside class="detail__parallel">
        <div class="detail__parallel-kicker">— ${escapeHtml(parallel.kicker || T.parallelKickerDefault)} · ${escapeHtml(parallel.period || "")}</div>
        <h4 class="detail__parallel-title">${escapeHtml(parallel.headline || "")}</h4>
        ${(parallel.body || []).map(p => `<p class="detail__parallel-body">${escapeHtml(p)}</p>`).join("")}
        ${parallel.sources && parallel.sources.length ? `
          <ul class="detail__parallel-sources">
            ${parallel.sources.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
          </ul>` : ""}
      </aside>` : "";

    const eraRange = ERA_RANGE[ev.era] || "";

    return `
      <div class="detail__year">${ev.year}</div>
      <div class="detail__eyebrow">${escapeHtml(eraLbl)} · ${escapeHtml(eraRange)}</div>
      <h2 class="detail__title" id="detail-title">${escapeHtml(title)}</h2>
      <div class="detail__tags">
        <span class="tag">${escapeHtml(eraLbl)}</span>
        <span class="tag tag--type">${escapeHtml(typeLbl)}</span>
      </div>

      ${heroHtml}

      ${placeholderNote}

      <div class="detail__section">
        <h4 class="detail__section-label">${escapeHtml(T.sectionContext)}</h4>
        ${extendedParas || `<p class="detail__lede"><em>${escapeHtml(T.noExtended)}</em></p>`}
      </div>

      ${parallelHtml}

      ${factsHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">${escapeHtml(T.sectionFacts)}</h4>
        <div class="fact-list">${factsHtml}</div>
      </div>` : ""}

      ${actorsHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">${escapeHtml(T.sectionActors)}</h4>
        <div class="actor-list">${actorsHtml}</div>
      </div>` : ""}

      ${sourcesHtml ? `
      <div class="detail__section">
        <h4 class="detail__section-label">${escapeHtml(T.sectionSources)}</h4>
        <ul class="source-list">${sourcesHtml}</ul>
      </div>` : ""}

      <div class="detail__nav" id="detail-nav">
        <button class="detail__nav-btn prev" type="button" data-dir="-1">
          <span class="detail__nav-hint">${escapeHtml(T.prevLabel)}</span>
          <span class="detail__nav-label">—</span>
        </button>
        <button class="detail__nav-btn next" type="button" data-dir="1">
          <span class="detail__nav-hint">${escapeHtml(T.nextLabel)}</span>
          <span class="detail__nav-label">—</span>
        </button>
      </div>
    `;
  }

  function openDetail(id) {
    const ev = DATA.find(d => d.id === id);
    if (!ev) return;
    currentDetailId = id;

    const eraLbl = eraLabel(ev.era);
    const typeLbl = typeLabel(ev.type);

    $("#detail-crumb").innerHTML = `${escapeHtml(eraLbl)} <span class="sep">/</span> ${escapeHtml(typeLbl)}`;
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
    prevBtn.querySelector(".detail__nav-label").textContent = prev ? `${prev.year} · ${tCase(prev).title || ""}` : T.start;
    nextBtn.querySelector(".detail__nav-label").textContent = next ? `${next.year} · ${tCase(next).title || ""}` : T.end;

    prevBtn.onclick = (e) => { e.stopPropagation(); if (prev) openDetail(prev.id); };
    nextBtn.onclick = (e) => { e.stopPropagation(); if (next) openDetail(next.id); };
  }

  function setupDetail() {
    $("#detail-close").addEventListener("click", closeDetail);
    $("#detail-overlay").addEventListener("click", closeDetail);

    // Update close button label
    const closeBtn = $("#detail-close");
    if (closeBtn) {
      const textNode = closeBtn.childNodes[0];
      if (textNode && textNode.nodeType === Node.TEXT_NODE) {
        textNode.nodeValue = T.close + " ";
      }
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-detail]");
      if (btn) {
        e.preventDefault();
        e.stopPropagation();
        openDetail(btn.dataset.openDetail);
      }
    });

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

    eraGroup.appendChild(make("era", "all", T.allFilter));
    ERA_KEYS.forEach(e => eraGroup.appendChild(make("era", e, eraLabel(e))));

    typeGroup.appendChild(make("type", "all", T.allFilterMasc));
    TYPE_KEYS.forEach(t => typeGroup.appendChild(make("type", t, typeLabel(t))));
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
     SCROLL-SPY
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

    const io = new IntersectionObserver((entries) => {
      const visibleCases = $$(".case").filter(c => {
        const r = c.getBoundingClientRect();
        return r.bottom > window.innerHeight * 0.2 && r.top < window.innerHeight * 0.6;
      });
      if (visibleCases.length) {
        visibleCases.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
        setActive(visibleCases[0].dataset.era);
      }
    }, {
      rootMargin: "-20% 0px -40% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1]
    });
    cases.forEach(c => io.observe(c));

    $$(".era-link").forEach(link => {
      link.addEventListener("click", () => {
        const era = link.dataset.eraTarget;
        const list = (eraToCases.get(era) || []);
        const target = list.find(c => !c.classList.contains("is-dimmed")) || list[0];
        if (!target) return;
        const top = window.scrollY + target.getBoundingClientRect().top - 60;
        window.scrollTo({ top, behavior: "smooth" });
        $("#col-left").classList.remove("is-open");
      });
    });

    setTimeout(() => {
      const firstCase = cases[0];
      if (firstCase) setActive(firstCase.dataset.era);
    }, 100);
  }

  /* ============================================================
     DRAWER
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
     LANGUAGE TOGGLE
     ============================================================ */
  function setupLangToggle() {
    const btn = $("#lang-toggle");
    if (!btn) return;
    btn.textContent = T.langToggleTo;
    btn.setAttribute("aria-label", T.langToggleAriaLabel);
    btn.addEventListener("click", () => {
      // Explicit index.html for portability across file://, local servers, and CF Pages
      window.location.href = LANG === "es" ? "en/index.html" : "../index.html";
    });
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
     LIGHTBOX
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
      if (e.target === box || e.target.classList.contains("lightbox__figure")) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("is-open")) close();
    });

    document.addEventListener("click", (e) => {
      const target = e.target.closest(".ph__img, [data-lightbox]");
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      open(target);
    });

    document.querySelectorAll(".ph--has-image").forEach((fig) => {
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", T.enlargeImage);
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
     EMPTY STATE TEXT UPDATE
     ============================================================ */
  function updateStaticText() {
    const emptyEl = $(".empty-state");
    if (emptyEl) emptyEl.textContent = T.noMatches;

    const menuBtn = $("#open-menu");
    if (menuBtn) {
      const textNode = menuBtn.childNodes[0];
      if (textNode && textNode.nodeType === Node.TEXT_NODE) {
        textNode.nodeValue = T.menu + " ";
      }
    }

    const closeMenuBtn = $("#close-menu");
    if (closeMenuBtn) closeMenuBtn.textContent = T.closeX;

    const drawerTitle = $("#drawer-title");
    if (drawerTitle) drawerTitle.textContent = T.menuTitle;

    const filterEraLabel = $('.drawer__section:nth-child(1) .drawer__label');
    if (filterEraLabel) filterEraLabel.textContent = T.filterEraLabel;

    const filterTypeLabel = $('.drawer__section:nth-child(2) .drawer__label');
    if (filterTypeLabel) filterTypeLabel.textContent = T.filterTypeLabel;

    const resetBtn = $("#reset-filters");
    if (resetBtn) resetBtn.textContent = T.clearFilters;

    const countLabel = $(".drawer__count span");
    if (countLabel) {
      countLabel.innerHTML = `<strong id="count-visible">0</strong> / <span id="count-total">0</span> ${T.casesVisible}`;
    }
  }

  /* ============================================================
     INIT
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    updateStaticText();
    setupLangToggle();
    renderAllCases();
    renderFilters();
    applyFilters();
    setupDrawer();
    setupDetail();
    setupScrollSpy();
    setupLightbox();
  });
})();
