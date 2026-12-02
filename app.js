(function () {
  "use strict";

  const THEME_KEY = "quickestqr-theme";
  const TRAY_KEY = "quickestqr-tray";

  const state = {
    data: null,
    group: "all",
    query: "",
    activeCatId: null,
    modalItem: null,
    tray: loadTray(),
  };

  const els = {
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    trayToggle: document.getElementById("tray-toggle"),
    trayCount: document.getElementById("tray-count"),
    trayDrawer: document.getElementById("tray-drawer"),
    trayBackdrop: document.getElementById("tray-backdrop"),
    trayClose: document.getElementById("tray-close"),
    trayItems: document.getElementById("tray-items"),
    trayTotal: document.getElementById("tray-total"),
    trayClear: document.getElementById("tray-clear"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    groupTabs: document.getElementById("group-tabs"),
    catRail: document.getElementById("cat-rail"),
    menuSections: document.getElementById("menu-sections"),
    loadingState: document.getElementById("loading-state"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    menuStats: document.getElementById("menu-stats"),
    itemModal: document.getElementById("item-modal"),
    modalClose: document.getElementById("modal-close"),
    modalMedia: document.getElementById("modal-media"),
    modalImg: document.getElementById("modal-img"),
    modalCat: document.getElementById("modal-cat"),
    modalTitle: document.getElementById("modal-title"),
    modalPrice: document.getElementById("modal-price"),
    modalDesc: document.getElementById("modal-desc"),
    modalAddBtn: document.getElementById("modal-add-btn"),
  };

  /* ---- 1. System-First Theme Engine (System -> Light -> Dark) ---- */
  const THEME_MODES = ["system", "light", "dark"];
  const THEME_ICONS = {
    system: '<rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path>',
    light: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>',
    dark: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>',
  };
  const THEME_LABELS = { system: "Sistem", light: "Açık", dark: "Koyu" };

  function getThemeMode() {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  }

  function applyTheme(mode) {
    if (mode === "system") {
      document.documentElement.removeAttribute("data-theme");
      localStorage.removeItem(THEME_KEY);
    } else {
      document.documentElement.setAttribute("data-theme", mode);
      localStorage.setItem(THEME_KEY, mode);
    }
    els.themeIcon.innerHTML = THEME_ICONS[mode];
    els.themeLabel.textContent = THEME_LABELS[mode];
    els.themeToggle.title = "Tema: " + THEME_LABELS[mode];
  }

  els.themeToggle.addEventListener("click", () => {
    const current = getThemeMode();
    const next = THEME_MODES[(THEME_MODES.indexOf(current) + 1) % THEME_MODES.length];
    applyTheme(next);
  });

  applyTheme(getThemeMode());

  /* ---- 2. Category Grouping Helper ---- */
  function classifyCategory(title) {
    const t = title.toLowerCase();
    if (
      t.includes("kokteyl") ||
      t.includes("cocktail") ||
      t.includes("coctail") ||
      t.includes("coktail") ||
      t.includes("universal") ||
      t.includes("shaker")
    ) {
      return "cocktails";
    }
    if (
      t.includes("sıcak içecek") ||
      t.includes("soğuk içecek") ||
      t.includes("milkshake") ||
      t.includes("frozen")
    ) {
      return "soft";
    }
    if (
      t.includes("bira") ||
      t.includes("viski") ||
      t.includes("whiskey") ||
      t.includes("votka") ||
      t.includes("vodka") ||
      t.includes("şarap") ||
      t.includes("wine") ||
      t.includes("cin") ||
      t.includes("gin") ||
      t.includes("tekila") ||
      t.includes("tequila") ||
      t.includes("rom") ||
      t.includes("rum") ||
      t.includes("likör") ||
      t.includes("rakı") ||
      t.includes("raki")
    ) {
      return "bar";
    }
    return "food";
  }

  function formatTRY(num) {
    return "₺" + Number(num || 0).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function normalizeText(s) {
    return (s || "")
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  /* ---- 3. Tray / Selection List ---- */
  function loadTray() {
    try {
      return JSON.parse(localStorage.getItem(TRAY_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveTray() {
    localStorage.setItem(TRAY_KEY, JSON.stringify(state.tray));
  }

  function addToTray(item) {
    const existing = state.tray[item.id];
    if (existing) {
      existing.qty += 1;
    } else {
      state.tray[item.id] = {
        id: item.id,
        name: item.name,
        priceNum: Number(item.priceNum) || 0,
        price: item.price,
        qty: 1,
      };
    }
    saveTray();
    renderTray();
  }

  function updateTrayQty(id, delta) {
    const entry = state.tray[id];
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) delete state.tray[id];
    saveTray();
    renderTray();
  }

  function renderTray() {
    const entries = Object.values(state.tray);
    const totalCount = entries.reduce((sum, e) => sum + e.qty, 0);
    const totalPrice = entries.reduce((sum, e) => sum + e.qty * e.priceNum, 0);
    els.trayCount.textContent = String(totalCount);
    els.trayTotal.textContent = formatTRY(totalPrice);

    if (!entries.length) {
      els.trayItems.innerHTML = '<p class="tray-hint">Henüz ürün eklemediniz.</p>';
      return;
    }

    els.trayItems.innerHTML = "";
    for (const e of entries) {
      const row = document.createElement("div");
      row.className = "tray-row";
      row.innerHTML = `
        <div class="tray-row-info">
          <div class="tray-row-name"></div>
          <div class="tray-row-price"></div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-act="dec" aria-label="Azalt">−</button>
          <span>${e.qty}</span>
          <button type="button" class="qty-btn" data-act="inc" aria-label="Artır">+</button>
        </div>
      `;
      row.querySelector(".tray-row-name").textContent = e.name;
      row.querySelector(".tray-row-price").textContent = `${e.price} × ${e.qty}`;
      row.querySelector('[data-act="dec"]').addEventListener("click", () => updateTrayQty(e.id, -1));
      row.querySelector('[data-act="inc"]').addEventListener("click", () => updateTrayQty(e.id, 1));
      els.trayItems.appendChild(row);
    }
  }

  function setTrayOpen(open) {
    els.trayDrawer.hidden = !open;
    els.trayToggle.setAttribute("aria-expanded", String(open));
  }

  els.trayToggle.addEventListener("click", () => setTrayOpen(els.trayDrawer.hidden));
  els.trayBackdrop.addEventListener("click", () => setTrayOpen(false));
  els.trayClose.addEventListener("click", () => setTrayOpen(false));
  els.trayClear.addEventListener("click", () => {
    state.tray = {};
    saveTray();
    renderTray();
  });

  /* ---- 4. Modal ---- */
  function openModal(item, categoryTitle) {
    state.modalItem = item;
    els.modalCat.textContent = categoryTitle;
    els.modalTitle.textContent = item.name;
    els.modalPrice.textContent = item.price;
    els.modalDesc.textContent = item.description || "Açıklama bulunmuyor.";
    if (item.image) {
      els.modalMedia.hidden = false;
      els.modalImg.src = item.image;
      els.modalImg.alt = item.name;
    } else {
      els.modalMedia.hidden = true;
    }
    els.itemModal.showModal();
  }

  els.modalClose.addEventListener("click", () => els.itemModal.close());
  els.itemModal.addEventListener("click", (e) => {
    if (e.target === els.itemModal) els.itemModal.close();
  });
  els.modalAddBtn.addEventListener("click", () => {
    if (state.modalItem) {
      addToTray(state.modalItem);
      els.itemModal.close();
    }
  });

  /* ---- 5. Render Menu ---- */
  function getFilteredCategories() {
    if (!state.data) return [];
    const q = normalizeText(state.query.trim());
    const result = [];
    for (const cat of state.data.categories) {
      const grp = classifyCategory(cat.title);
      if (state.group !== "all" && grp !== state.group) continue;
      const items = q
        ? cat.items.filter(
            (it) =>
              normalizeText(it.name).includes(q) ||
              normalizeText(it.description).includes(q) ||
              normalizeText(cat.title).includes(q)
          )
        : cat.items;
      if (items.length) result.push({ ...cat, items });
    }
    return result;
  }

  function render() {
    const cats = getFilteredCategories();
    els.catRail.innerHTML = "";
    els.menuSections.innerHTML = "";

    if (!cats.length) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    const railFrag = document.createDocumentFragment();
    const secFrag = document.createDocumentFragment();
    let imgIndex = 0;

    cats.forEach((cat, idx) => {
      const pill = document.createElement("a");
      pill.href = "#" + cat.id;
      pill.className = "cat-pill" + (idx === 0 ? " is-active" : "");
      pill.dataset.catId = cat.id;
      pill.innerHTML = `<span class="cat-pill-name"></span><span class="cat-pill-count">${cat.items.length}</span>`;
      pill.querySelector(".cat-pill-name").textContent = cat.title;
      pill.addEventListener("click", () => {
        els.catRail.querySelectorAll(".cat-pill").forEach((el) => el.classList.remove("is-active"));
        pill.classList.add("is-active");
      });
      railFrag.appendChild(pill);

      const section = document.createElement("section");
      section.className = "menu-section";
      section.id = cat.id;

      const header = document.createElement("div");
      header.className = "section-header";
      header.innerHTML = `<h2 class="section-title"></h2><span class="section-count">${cat.items.length} ürün</span>`;
      header.querySelector(".section-title").textContent = cat.title;
      section.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "items-grid";

      for (const item of cat.items) {
        const card = document.createElement("article");
        card.className = "menu-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `${item.name}, ${item.price}`);

        const info = document.createElement("div");
        info.className = "card-info";

        const titleEl = document.createElement("h3");
        titleEl.className = "card-title";
        titleEl.textContent = item.name;
        info.appendChild(titleEl);

        if (item.description) {
          const descEl = document.createElement("p");
          descEl.className = "card-desc";
          descEl.textContent = item.description;
          info.appendChild(descEl);
        }

        const footer = document.createElement("div");
        footer.className = "card-footer";
        const priceEl = document.createElement("span");
        priceEl.className = "card-price";
        priceEl.textContent = item.price;
        footer.appendChild(priceEl);

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "quick-add";
        addBtn.setAttribute("aria-label", `${item.name} listeme ekle`);
        addBtn.innerHTML =
          '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';
        addBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          addToTray(item);
        });
        footer.appendChild(addBtn);
        info.appendChild(footer);
        card.appendChild(info);

        const thumb = document.createElement("div");
        thumb.className = "card-thumb";
        if (item.image) {
          const img = document.createElement("img");
          img.src = item.image;
          img.alt = item.name;
          img.width = 108;
          img.height = 108;
          img.loading = imgIndex < 12 ? "eager" : "lazy";
          if (imgIndex < 6) img.fetchPriority = "high";
          imgIndex += 1;
          img.decoding = "async";
          img.referrerPolicy = "no-referrer";
          img.onerror = () => {
            thumb.innerHTML = '<div class="thumb-fallback" aria-hidden="true">C</div>';
          };
          thumb.appendChild(img);
        } else {
          thumb.innerHTML = '<div class="thumb-fallback" aria-hidden="true">C</div>';
        }
        card.appendChild(thumb);

        card.addEventListener("click", () => openModal(item, cat.title));
        card.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openModal(item, cat.title);
          }
        });
        grid.appendChild(card);
      }

      section.appendChild(grid);
      secFrag.appendChild(section);
    });

    els.catRail.appendChild(railFrag);
    els.menuSections.appendChild(secFrag);
  }

  /* ---- 6. Filters & Events ---- */
  els.groupTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".group-tab");
    if (!btn) return;
    state.group = btn.dataset.group;
    els.groupTabs.querySelectorAll(".group-tab").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    render();
  });

  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    els.searchClear.hidden = !state.query;
    render();
  });

  els.searchClear.addEventListener("click", () => {
    els.searchInput.value = "";
    state.query = "";
    els.searchClear.hidden = true;
    render();
    els.searchInput.focus();
  });

  els.resetFilters.addEventListener("click", () => {
    els.searchInput.value = "";
    state.query = "";
    state.group = "all";
    els.searchClear.hidden = true;
    els.groupTabs.querySelectorAll(".group-tab").forEach((b) => {
      const active = b.dataset.group === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    render();
  });

  /* ---- 7. Boot ---- */
  async function init() {
    renderTray();
    try {
      const res = await fetch("data/menu.json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      state.data = await res.json();
      const totalItems = state.data.categories.reduce((s, c) => s + c.items.length, 0);
      els.menuStats.textContent = `${state.data.categories.length} kategori · ${totalItems} ürün`;
      els.loadingState.hidden = true;
      render();
    } catch (err) {
      els.loadingState.textContent = "Menü verisi yüklenemedi. Lütfen sayfayı yenileyin.";
      console.error(err);
    }
  }

  init();
})();
