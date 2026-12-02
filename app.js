(function () {
  "use strict";

  const FALLBACK_SETTINGS = {
    venue: {
      name: "Chops Bistro Beşiktaş",
      subtitle: "Cafe & Pub",
      address: "Cihannüma Mah., Barbaros Bulvarı No: 67, 34353 Beşiktaş / İstanbul",
      phone: "+90 212 258 31 79",
      hours: "Her gün 09:00 – 02:00",
      coverImage: "https://menu.quickly.com.tr/media/chops-cafe-pub-besiktas/cover.png",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Chops+Bistro+Besiktas+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Chops%20Cafe%20%26%20Pub%20Barbaros%20Bulvar%C4%B1%20No%2067%20Be%C5%9Fikta%C5%9F%20%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    wifi: {
      ssid: "ChopsBJK",
      password: "Chops2009",
      note: "Ücretsiz misafir Wi-Fi ağı",
    },
    about: {
      title: "Chops Bistro Beşiktaş Hakkında",
      description:
        "Barbaros Bulvarı üzerinde, Beşiktaş'ın enerjisini sıcak bir bistro ve pub atmosferiyle buluşturan Chops; kahvaltıdan el yapımı burgerlere, özel imza kokteyllerden maç yayını keyfine kadar günün her saati yanınızda.",
      highlights: [
        "Barbaros Bulvarı'nda merkezi konum",
        "Geniş ekranlarla canlı maç yayınları",
        "İmza kokteyller ve zengin pub menüsü",
        "Ücretsiz yüksek hızlı Wi-Fi (ChopsBJK)",
      ],
    },
    reviews: {
      rating: 4.2,
      reviewCountLabel: "Google Yorumları",
      googleUrl:
        "https://www.google.com/maps/search/?api=1&query=Chops+Bistro+Besiktas+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
      items: [
        {
          id: "rev-1",
          author: "Emre K.",
          rating: 5,
          date: "Google Yorumu",
          text: "Beşiktaş Çarşı'nın karmaşasından bir adım uzakta, arkadaşlarla rahatça oturup sohbet edebileceğiniz çok keyifli bir pub ortamı. Çalışanlar ilgili ve güler yüzlü.",
        },
        {
          id: "rev-2",
          author: "Selin A.",
          rating: 5,
          date: "Google Yorumu",
          text: "Maç günlerinde atmosferi harika oluyor. Atıştırmalık tabakları ve burgerleri taze, porsiyonlar doyurucu.",
        },
        {
          id: "rev-3",
          author: "Mert D.",
          rating: 4,
          date: "Google Yorumu",
          text: "Barbaros Bulvarı üzerinde ulaşımı çok kolay. Kokteylleri ve bira çeşitliliği Beşiktaş ortalamasının üzerinde, fiyat/performans dengesi gayet iyi.",
        },
      ],
    },
  };

  const FALLBACK_CAMPAIGNS = [
    {
      id: 1,
      title: "Chops'ta Akşam & Maç Keyfi",
      subtitle: "İmza kokteyller ve paylaşmalık pub tabakları sizi bekliyor",
      body: "Güncel kampanyalar ve maç günü fırsatları burada yayınlanır. Kampanyaları Admin Panel üzerinden dilediğiniz zaman güncelleyebilirsiniz.",
      badge: "Öne Çıkan",
      image_url: "",
      cta_label: "Kokteylleri Keşfet",
      cta_target: "group:cocktails",
      is_active: true,
      show_popup: true,
    },
  ];

  const THEME_KEY = "quickestqr-theme";
  const TRAY_KEY = "quickestqr-tray";
  const CAMPAIGN_SEEN_KEY = "quickestqr-campaign-seen-v1";

  const state = {
    data: null,
    settings: FALLBACK_SETTINGS,
    campaigns: [],
    campaignIndex: 0,
    group: "all",
    activeCategory: null,
    query: "",
    tray: loadTray(),
    modalItem: null,
    mapLoaded: false,
    itemsById: new Map(),
    categoriesById: new Map(),
  };

  const els = {
    brandHome: document.getElementById("brand-home"),
    brandName: document.getElementById("brand-name"),
    mobileSearchBtn: document.getElementById("mobile-search-btn"),
    campaignTrigger: document.getElementById("campaign-trigger"),
    aboutToggle: document.getElementById("about-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    trayToggle: document.getElementById("tray-toggle"),
    trayCount: document.getElementById("tray-count"),

    heroCoverImg: document.getElementById("hero-cover-img"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    heroAddressShort: document.getElementById("hero-address-short"),
    heroPhone: document.getElementById("hero-phone"),
    heroStats: document.getElementById("hero-stats"),
    heroWifiSsid: document.getElementById("hero-wifi-ssid"),
    wifiQuickBtn: document.getElementById("wifi-quick-btn"),
    mapQuickBtn: document.getElementById("map-quick-btn"),
    campaignQuickBtn: document.getElementById("campaign-quick-btn"),

    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    groupTabs: document.getElementById("group-tabs"),
    catRail: document.getElementById("cat-rail"),
    activeCatBar: document.getElementById("active-cat-bar"),
    activeCatBack: document.getElementById("active-cat-back"),
    activeCatName: document.getElementById("active-cat-name"),

    loadingState: document.getElementById("loading-state"),
    emptyState: document.getElementById("empty-state"),
    resetFilters: document.getElementById("reset-filters"),
    menuSections: document.getElementById("menu-sections"),

    footerVenueName: document.getElementById("footer-venue-name"),
    footerAboutBtn: document.getElementById("footer-about-btn"),

    // Mobile search sheet
    searchSheet: document.getElementById("search-sheet"),
    searchSheetBack: document.getElementById("search-sheet-back"),
    sheetSearchInput: document.getElementById("sheet-search-input"),
    sheetSearchClear: document.getElementById("sheet-search-clear"),
    quickTerms: document.getElementById("quick-terms"),
    sheetResultMeta: document.getElementById("sheet-result-meta"),
    sheetResults: document.getElementById("sheet-results"),

    // Item modal
    itemModal: document.getElementById("item-modal"),
    modalClose: document.getElementById("modal-close"),
    modalMedia: document.getElementById("modal-media"),
    modalImg: document.getElementById("modal-img"),
    modalCat: document.getElementById("modal-cat"),
    modalTitle: document.getElementById("modal-title"),
    modalPrice: document.getElementById("modal-price"),
    modalDesc: document.getElementById("modal-desc"),
    modalAddBtn: document.getElementById("modal-add-btn"),

    // Campaign modal
    campaignModal: document.getElementById("campaign-modal"),
    campaignClose: document.getElementById("campaign-close"),
    campaignMedia: document.getElementById("campaign-media"),
    campaignImg: document.getElementById("campaign-img"),
    campaignBadge: document.getElementById("campaign-badge"),
    campaignTitle: document.getElementById("campaign-title"),
    campaignSubtitle: document.getElementById("campaign-subtitle"),
    campaignText: document.getElementById("campaign-text"),
    campaignCta: document.getElementById("campaign-cta"),
    campaignDismiss: document.getElementById("campaign-dismiss"),
    campaignPager: document.getElementById("campaign-pager"),

    // About / Wi-Fi / Map / Reviews drawer
    aboutDrawer: document.getElementById("about-drawer"),
    aboutBackdrop: document.getElementById("about-backdrop"),
    aboutClose: document.getElementById("about-close"),
    wifiNote: document.getElementById("wifi-note"),
    wifiSsid: document.getElementById("wifi-ssid"),
    wifiPassword: document.getElementById("wifi-password"),
    copyWifiBtn: document.getElementById("copy-wifi-btn"),
    aboutVenueTitle: document.getElementById("about-venue-title"),
    aboutVenueDesc: document.getElementById("about-venue-desc"),
    aboutHighlights: document.getElementById("about-highlights"),
    aboutHours: document.getElementById("about-hours"),
    aboutPhone: document.getElementById("about-phone"),
    aboutAddress: document.getElementById("about-address"),
    aboutMapIframe: document.getElementById("about-map-iframe"),
    aboutMapsLink: document.getElementById("about-maps-link"),
    reviewsRating: document.getElementById("reviews-rating"),
    reviewsSummarySub: document.getElementById("reviews-summary-sub"),
    reviewsList: document.getElementById("reviews-list"),
    reviewsGoogleLink: document.getElementById("reviews-google-link"),

    // Tray drawer
    trayDrawer: document.getElementById("tray-drawer"),
    trayBackdrop: document.getElementById("tray-backdrop"),
    trayClose: document.getElementById("tray-close"),
    trayItems: document.getElementById("tray-items"),
    trayTotal: document.getElementById("tray-total"),
    trayClear: document.getElementById("tray-clear"),

    toast: document.getElementById("toast"),
  };

  /* ========================================================
     1. System Theme (Rule #1 — Auto System + Manual Cycle)
     ======================================================== */
  const THEME_ICONS = {
    system:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M8 20h8M12 16v4"></path></svg>',
    light:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>',
    dark:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path></svg>',
  };

  const THEME_LABELS = { system: "Sistem", light: "Açık", dark: "Koyu" };

  function getStoredTheme() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      if (val === "light" || val === "dark") return val;
    } catch {}
    return "system";
  }

  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      document.documentElement.setAttribute("data-theme", mode);
      try {
        localStorage.setItem(THEME_KEY, mode);
      } catch {}
    } else {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.removeItem(THEME_KEY);
      } catch {}
    }
    const label = THEME_LABELS[mode] || THEME_LABELS.system;
    els.themeIcon.innerHTML = THEME_ICONS[mode] || THEME_ICONS.system;
    els.themeLabel.textContent = label;
    els.themeToggle.setAttribute("aria-label", `Tema değiştir: ${label}`);
    els.themeToggle.title = `Tema: ${label}`;
  }

  els.themeToggle.addEventListener("click", () => {
    const order = ["system", "light", "dark"];
    const cur = getStoredTheme();
    const next = order[(order.indexOf(cur) + 1) % order.length];
    applyTheme(next);
  });

  applyTheme(getStoredTheme());

  /* ========================================================
     2. Toast & Clipboard Helpers
     ======================================================== */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  async function copyWifiPassword() {
    const pwd = state.settings?.wifi?.password || "Chops2009";
    const ssid = state.settings?.wifi?.ssid || "ChopsBJK";
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(pwd);
      } else {
        const ta = document.createElement("textarea");
        ta.value = pwd;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`Wi-Fi şifresi kopyalandı (${ssid})`);
    } catch {
      showToast(`Wi-Fi: ${ssid} · Şifre: ${pwd}`);
    }
  }

  /* ========================================================
     3. Text Normalization & Fuzzy Turkish Search
     ======================================================== */
  function normalizeText(str) {
    return String(str || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function levenshteinSmall(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    const prev = new Array(b.length + 1);
    const curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function scoreItemMatch(item, catTitle, rawQuery) {
    const q = normalizeText(rawQuery).trim();
    if (!q) return 0;
    const tokens = q.split(/\s+/).filter(Boolean);
    const nameNorm = normalizeText(item.name);
    const descNorm = normalizeText(item.description);
    const catNorm = normalizeText(catTitle);
    const words = (nameNorm + " " + catNorm).split(/[^a-z0-9]+/).filter((w) => w.length >= 3);

    let score = 0;
    if (nameNorm === q) score += 100;
    else if (nameNorm.startsWith(q)) score += 60;
    else if (nameNorm.includes(q)) score += 40;

    for (const tok of tokens) {
      if (nameNorm.includes(tok)) {
        score += 25;
      } else if (catNorm.includes(tok)) {
        score += 14;
      } else if (descNorm.includes(tok)) {
        score += 10;
      } else if (tok.length >= 4) {
        // Typo tolerance (1 edit distance)
        let fuzzyHit = false;
        for (const w of words) {
          if (levenshteinSmall(tok, w) <= 1) {
            fuzzyHit = true;
            break;
          }
        }
        if (fuzzyHit) {
          score += 8;
        } else {
          return 0;
        }
      } else {
        return 0;
      }
    }
    return score;
  }

  function classifyCategory(title, explicitGroup) {
    if (explicitGroup && ["food", "drinks", "cocktails", "bar"].includes(explicitGroup)) {
      return explicitGroup;
    }
    const t = String(title || "").toLocaleLowerCase("tr-TR");
    if (t.includes("kokteyl") || t.includes("cocktail") || t.includes("mocktail")) return "cocktails";
    if (
      t.includes("bira") ||
      t.includes("beer") ||
      t.includes("şarap") ||
      t.includes("wine") ||
      t.includes("viski") ||
      t.includes("whisky") ||
      t.includes("whiskey") ||
      t.includes("votka") ||
      t.includes("vodka") ||
      t.includes("cin") ||
      t.includes("gin") ||
      t.includes("tekila") ||
      t.includes("tequila") ||
      t.includes("rom") ||
      t.includes("rum") ||
      t.includes("rakı") ||
      t.includes("raki") ||
      t.includes("likör") ||
      t.includes("liqueur") ||
      t.includes("shot") ||
      t.includes("konyak") ||
      t.includes("cognac") ||
      t.includes("alkol")
    ) {
      return "bar";
    }
    if (
      t.includes("kahve") ||
      t.includes("coffee") ||
      t.includes("çay") ||
      t.includes("tea") ||
      t.includes("içecek") ||
      t.includes("beverage") ||
      t.includes("meşrubat") ||
      t.includes("soft") ||
      t.includes("limonata") ||
      t.includes("milkshake") ||
      t.includes("smoothie") ||
      t.includes("frozen") ||
      t.includes("frappe") ||
      t.includes("sıcak") ||
      t.includes("soğuk") ||
      t.includes("soda") ||
      t.includes("enerji")
    ) {
      return "drinks";
    }
    return "food";
  }

  /* ========================================================
     4. SPA History API (Natural Phone Back Button Behavior)
     ======================================================== */
  const BASE_STATE = {
    app: "quickestqr",
    overlay: null,
    itemId: null,
    group: "all",
    category: null,
  };

  function currentHistoryState() {
    const s = history.state;
    if (s && s.app === "quickestqr") return s;
    return { ...BASE_STATE };
  }

  function initHistoryState() {
    const cur = currentHistoryState();
    history.replaceState(cur, "");
  }

  function pushViewState(patch) {
    const cur = currentHistoryState();
    const next = { ...cur, ...patch, app: "quickestqr" };
    // Avoid pushing identical consecutive state
    if (
      cur.overlay === next.overlay &&
      cur.itemId === next.itemId &&
      cur.group === next.group &&
      cur.category === next.category
    ) {
      return;
    }
    history.pushState(next, "");
    syncUIWithState(next);
  }

  function goBackOrReset(fallbackPatch) {
    const cur = currentHistoryState();
    if (cur.overlay || cur.category || cur.group !== "all") {
      history.back();
      return;
    }
    const next = { ...BASE_STATE, ...(fallbackPatch || {}) };
    history.replaceState(next, "");
    syncUIWithState(next);
  }

  function syncUIWithState(s) {
    const target = s && s.app === "quickestqr" ? s : BASE_STATE;

    // 1. Sync group & category selection without full page reload
    const groupChanged = state.group !== (target.group || "all");
    const catChanged = state.activeCategory !== (target.category || null);
    state.group = target.group || "all";
    state.activeCategory = target.category || null;

    els.groupTabs.querySelectorAll(".group-tab").forEach((b) => {
      const active = b.dataset.group === state.group;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    if (state.data && (groupChanged || catChanged)) {
      renderMenu();
    }

    // 2. Sync overlays
    const overlay = target.overlay || null;

    // Search sheet
    const wantSearch = overlay === "search";
    els.searchSheet.hidden = !wantSearch;
    if (wantSearch) {
      requestAnimationFrame(() => els.sheetSearchInput.focus());
      renderSearchSheet(els.sheetSearchInput.value);
    }

    // Tray drawer
    const wantTray = overlay === "tray";
    els.trayDrawer.hidden = !wantTray;
    els.trayToggle.setAttribute("aria-expanded", String(wantTray));

    // About drawer
    const wantAbout = overlay === "about";
    els.aboutDrawer.hidden = !wantAbout;
    if (wantAbout) ensureMapLoaded();

    // Item detail modal
    if (overlay === "item" && target.itemId) {
      const found = state.itemsById.get(String(target.itemId));
      if (found) {
        populateItemModal(found.item, found.categoryTitle);
        if (!els.itemModal.open) els.itemModal.showModal();
      }
    } else if (els.itemModal.open) {
      els.itemModal.close();
    }

    // Campaign modal
    if (overlay === "campaign" && state.campaigns.length) {
      renderCampaignModal();
      if (!els.campaignModal.open) els.campaignModal.showModal();
    } else if (els.campaignModal.open) {
      els.campaignModal.close();
    }
  }

  window.addEventListener("popstate", (ev) => {
    syncUIWithState(ev.state || BASE_STATE);
  });

  initHistoryState();

  /* ========================================================
     5. Tray (Local Selection Estimate)
     ======================================================== */
  function loadTray() {
    try {
      const raw = localStorage.getItem(TRAY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveTray() {
    try {
      localStorage.setItem(TRAY_KEY, JSON.stringify(state.tray));
    } catch {}
  }

  function formatTRY(num) {
    const n = Number(num) || 0;
    return "₺" + n.toFixed(2);
  }

  function addToTray(item) {
    const id = String(item.id);
    if (state.tray[id]) {
      state.tray[id].qty += 1;
    } else {
      state.tray[id] = {
        id,
        name: item.name,
        priceNum: Number(item.priceNum) || 0,
        price: item.price || formatTRY(item.priceNum),
        qty: 1,
      };
    }
    saveTray();
    renderTray();
    showToast(`${item.name} listeye eklendi`);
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

  renderTray();

  /* ========================================================
     6. Product Detail Modal
     ======================================================== */
  function populateItemModal(item, categoryTitle) {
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
  }

  function openItemModal(item) {
    pushViewState({ overlay: "item", itemId: String(item.id) });
  }

  els.modalClose.addEventListener("click", () => goBackOrReset({ overlay: null, itemId: null }));
  els.itemModal.addEventListener("cancel", (e) => {
    e.preventDefault();
    goBackOrReset({ overlay: null, itemId: null });
  });
  els.itemModal.addEventListener("click", (e) => {
    if (e.target === els.itemModal) goBackOrReset({ overlay: null, itemId: null });
  });
  els.modalAddBtn.addEventListener("click", () => {
    if (state.modalItem) {
      addToTray(state.modalItem);
      goBackOrReset({ overlay: null, itemId: null });
    }
  });

  /* ========================================================
     7. Campaigns Pop-up
     ======================================================== */
  function renderCampaignModal() {
    if (!state.campaigns.length) return;
    const camp = state.campaigns[state.campaignIndex] || state.campaigns[0];
    els.campaignBadge.textContent = camp.badge || "Kampanya";
    els.campaignTitle.textContent = camp.title || "";
    els.campaignSubtitle.textContent = camp.subtitle || "";
    els.campaignSubtitle.hidden = !camp.subtitle;
    els.campaignText.textContent = camp.body || "";
    els.campaignText.hidden = !camp.body;

    if (camp.image_url) {
      els.campaignMedia.hidden = false;
      els.campaignImg.src = camp.image_url;
      els.campaignImg.alt = camp.title || "Kampanya";
    } else {
      els.campaignMedia.hidden = true;
    }

    if (camp.cta_label && camp.cta_target) {
      els.campaignCta.hidden = false;
      els.campaignCta.textContent = camp.cta_label;
    } else {
      els.campaignCta.hidden = true;
    }

    if (state.campaigns.length > 1) {
      els.campaignPager.hidden = false;
      els.campaignPager.innerHTML = "";
      state.campaigns.forEach((c, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pager-dot" + (idx === state.campaignIndex ? " is-active" : "");
        dot.setAttribute("aria-label", `Kampanya ${idx + 1}`);
        dot.addEventListener("click", () => {
          state.campaignIndex = idx;
          renderCampaignModal();
        });
        els.campaignPager.appendChild(dot);
      });
    } else {
      els.campaignPager.hidden = true;
    }
  }

  function markCampaignSeen() {
    try {
      sessionStorage.setItem(CAMPAIGN_SEEN_KEY, "1");
    } catch {}
  }

  function closeCampaignPopup() {
    markCampaignSeen();
    goBackOrReset({ overlay: null });
  }

  els.campaignClose.addEventListener("click", closeCampaignPopup);
  els.campaignDismiss.addEventListener("click", closeCampaignPopup);
  els.campaignModal.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeCampaignPopup();
  });
  els.campaignModal.addEventListener("click", (e) => {
    if (e.target === els.campaignModal) closeCampaignPopup();
  });

  els.campaignCta.addEventListener("click", () => {
    const camp = state.campaigns[state.campaignIndex];
    markCampaignSeen();
    if (!camp || !camp.cta_target) {
      goBackOrReset({ overlay: null });
      return;
    }
    const target = String(camp.cta_target);
    if (target.startsWith("group:")) {
      const grp = target.slice(6);
      history.replaceState({ ...BASE_STATE, group: grp, overlay: null }, "");
      syncUIWithState(currentHistoryState());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (target === "about") {
      history.replaceState({ ...BASE_STATE, overlay: "about" }, "");
      syncUIWithState(currentHistoryState());
    } else if (target.startsWith("http://") || target.startsWith("https://")) {
      window.open(target, "_blank", "noopener,noreferrer");
      goBackOrReset({ overlay: null });
    } else {
      goBackOrReset({ overlay: null });
    }
  });

  els.campaignTrigger.addEventListener("click", () => {
    state.campaignIndex = 0;
    pushViewState({ overlay: "campaign" });
  });
  if (els.campaignQuickBtn) {
    els.campaignQuickBtn.addEventListener("click", () => {
      state.campaignIndex = 0;
      pushViewState({ overlay: "campaign" });
    });
  }

  /* ========================================================
     8. About / Wi-Fi / Map / Google Reviews
     ======================================================== */
  function ensureMapLoaded() {
    if (state.mapLoaded) return;
    const url = state.settings?.venue?.mapsEmbedUrl || FALLBACK_SETTINGS.venue.mapsEmbedUrl;
    if (url) {
      els.aboutMapIframe.src = url;
      state.mapLoaded = true;
    }
  }

  function renderSettings() {
    const venue = { ...FALLBACK_SETTINGS.venue, ...(state.settings.venue || {}) };
    const wifi = { ...FALLBACK_SETTINGS.wifi, ...(state.settings.wifi || {}) };
    const about = { ...FALLBACK_SETTINGS.about, ...(state.settings.about || {}) };
    const reviews = { ...FALLBACK_SETTINGS.reviews, ...(state.settings.reviews || {}) };

    els.brandName.textContent = venue.name.replace(/\s*Beşiktaş$/i, "") || "Chops Bistro";
    els.heroTitle.textContent = venue.name;
    els.heroEyebrow.textContent = `${venue.subtitle || "Cafe & Pub"} · Dijital Menü`;
    els.footerVenueName.textContent = venue.name;
    if (venue.coverImage) els.heroCoverImg.src = venue.coverImage;
    if (venue.phone) {
      els.heroPhone.href = `tel:${venue.phone.replace(/\s+/g, "")}`;
      els.heroPhone.lastChild.textContent = ` ${venue.phone}`;
      els.aboutPhone.href = `tel:${venue.phone.replace(/\s+/g, "")}`;
      els.aboutPhone.textContent = venue.phone;
    }

    // Wi-Fi
    els.heroWifiSsid.textContent = wifi.ssid || "ChopsBJK";
    els.wifiSsid.textContent = wifi.ssid || "ChopsBJK";
    els.wifiPassword.textContent = wifi.password || "Chops2009";
    els.wifiNote.textContent = wifi.note || "Ücretsiz misafir Wi-Fi ağı";

    // About & Map
    els.aboutVenueTitle.textContent = about.title || `${venue.name} Hakkında`;
    els.aboutVenueDesc.textContent = about.description || "";
    els.aboutHighlights.innerHTML = "";
    for (const h of about.highlights || []) {
      const li = document.createElement("li");
      li.textContent = h;
      els.aboutHighlights.appendChild(li);
    }
    els.aboutHours.textContent = venue.hours || "Her gün 09:00 – 02:00";
    els.aboutAddress.textContent = venue.address || "";
    els.aboutMapsLink.href = venue.mapsUrl || FALLBACK_SETTINGS.venue.mapsUrl;

    // Google Reviews
    const revItems = Array.isArray(reviews.items) ? reviews.items : [];
    els.reviewsRating.textContent = Number(reviews.rating || 4.2).toFixed(1);
    els.reviewsSummarySub.textContent = `${revItems.length} öne çıkan misafir yorumu (açmak için dokunun)`;
    els.reviewsGoogleLink.href = reviews.googleUrl || venue.mapsUrl || FALLBACK_SETTINGS.reviews.googleUrl;
    els.reviewsList.innerHTML = "";
    for (const r of revItems) {
      const card = document.createElement("article");
      card.className = "review-item";
      const starsCount = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
      const stars = "★".repeat(starsCount) + "☆".repeat(5 - starsCount);
      card.innerHTML = `
        <div class="review-head">
          <span class="review-author"></span>
          <span class="review-stars" aria-label="${starsCount} yıldız">${stars}</span>
        </div>
        <p class="review-text"></p>
      `;
      card.querySelector(".review-author").textContent = r.author || "Misafir";
      card.querySelector(".review-text").textContent = r.text || "";
      els.reviewsList.appendChild(card);
    }
  }

  /* ========================================================
     9. Mobile Full-Screen Search Sheet
     ======================================================== */
  function renderSearchSheet(rawQuery) {
    const q = String(rawQuery || "").trim();
    els.sheetSearchClear.hidden = !q;

    if (!q || !state.data) {
      els.quickTerms.hidden = false;
      els.sheetResultMeta.hidden = true;
      els.sheetResults.innerHTML = "";
      return;
    }

    els.quickTerms.hidden = true;
    const matches = [];
    for (const cat of state.data.categories) {
      for (const item of cat.items) {
        const score = scoreItemMatch(item, cat.title, q);
        if (score > 0) matches.push({ score, item, catTitle: cat.title });
      }
    }
    matches.sort((a, b) => b.score - a.score);

    els.sheetResultMeta.hidden = false;
    els.sheetResultMeta.textContent = matches.length
      ? `"${q}" için ${matches.length} sonuç bulundu`
      : `"${q}" için eşleşen ürün bulunamadı`;

    els.sheetResults.innerHTML = "";
    const frag = document.createDocumentFragment();
    for (const m of matches.slice(0, 60)) {
      const card = document.createElement("article");
      card.className = "sheet-result-card";
      card.tabIndex = 0;

      const info = document.createElement("div");
      info.className = "card-info";

      const catP = document.createElement("p");
      catP.className = "sheet-result-cat";
      catP.textContent = m.catTitle;
      info.appendChild(catP);

      const titleH = document.createElement("h3");
      titleH.className = "sheet-result-title";
      titleH.textContent = m.item.name;
      info.appendChild(titleH);

      if (m.item.description) {
        const descP = document.createElement("p");
        descP.className = "sheet-result-desc";
        descP.textContent = m.item.description;
        info.appendChild(descP);
      }

      const foot = document.createElement("div");
      foot.className = "card-footer";
      const price = document.createElement("span");
      price.className = "card-price";
      price.textContent = m.item.price;
      foot.appendChild(price);

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "quick-add";
      addBtn.setAttribute("aria-label", `${m.item.name} listeme ekle`);
      addBtn.innerHTML =
        '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';
      addBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        addToTray(m.item);
      });
      foot.appendChild(addBtn);
      info.appendChild(foot);
      card.appendChild(info);

      const thumb = document.createElement("div");
      thumb.className = "sheet-result-thumb";
      if (m.item.image) {
        const img = document.createElement("img");
        img.src = m.item.image;
        img.alt = m.item.name;
        img.loading = "lazy";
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

      card.addEventListener("click", () => openItemModal(m.item));
      frag.appendChild(card);
    }
    els.sheetResults.appendChild(frag);
  }

  /* ========================================================
     10. Main Menu Rendering
     ======================================================== */
  function getFilteredCategories() {
    if (!state.data) return [];
    const q = state.query.trim();
    const result = [];

    for (const cat of state.data.categories) {
      const grp = classifyCategory(cat.title, cat.group);
      if (state.group !== "all" && grp !== state.group) continue;
      if (state.activeCategory && cat.id !== state.activeCategory) continue;

      const items = q
        ? cat.items
            .map((it) => ({ it, score: scoreItemMatch(it, cat.title, q) }))
            .filter((x) => x.score > 0)
            .sort((a, b) => b.score - a.score)
            .map((x) => x.it)
        : cat.items;

      if (items.length) result.push({ ...cat, items });
    }
    return result;
  }

  function renderMenu() {
    if (!state.data) return;
    const allGroupCats = state.data.categories.filter((c) => {
      const grp = classifyCategory(c.title, c.group);
      return state.group === "all" || grp === state.group;
    });

    // Category pill rail (always lists categories in the current group)
    els.catRail.innerHTML = "";
    const railFrag = document.createDocumentFragment();
    allGroupCats.forEach((cat, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      const isSelected = state.activeCategory
        ? state.activeCategory === cat.id
        : idx === 0 && !state.query;
      pill.className = "cat-pill" + (isSelected ? " is-active" : "");
      pill.innerHTML = `<span class="cat-pill-name"></span><span class="cat-pill-count">${cat.items.length}</span>`;
      pill.querySelector(".cat-pill-name").textContent = cat.title;
      pill.addEventListener("click", () => {
        // Focusing a category pushes a history state so phone Back returns to full menu!
        pushViewState({ category: cat.id, overlay: null });
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      railFrag.appendChild(pill);
    });
    els.catRail.appendChild(railFrag);

    // Active category focus bar
    if (state.activeCategory) {
      const focused = state.categoriesById.get(state.activeCategory);
      els.activeCatBar.hidden = false;
      els.activeCatName.textContent = focused ? focused.title : "";
    } else {
      els.activeCatBar.hidden = true;
    }

    const cats = getFilteredCategories();
    els.menuSections.innerHTML = "";

    if (!cats.length) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    const secFrag = document.createDocumentFragment();
    let imgIndex = 0;

    cats.forEach((cat) => {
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

        card.addEventListener("click", () => openItemModal(item));
        card.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openItemModal(item);
          }
        });
        grid.appendChild(card);
      }

      section.appendChild(grid);
      secFrag.appendChild(section);
    });

    els.menuSections.appendChild(secFrag);
  }

  /* ========================================================
     11. Event Listeners
     ======================================================== */
  els.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    state.query = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    pushViewState({ group: "all", category: null, overlay: null });
    renderMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.groupTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".group-tab");
    if (!btn) return;
    pushViewState({ group: btn.dataset.group, category: null, overlay: null });
  });

  els.activeCatBack.addEventListener("click", () => {
    goBackOrReset({ category: null });
  });

  // Desktop inline search + mobile tap opens full-screen search sheet
  els.searchInput.addEventListener("focus", () => {
    if (window.innerWidth < 768) {
      els.searchInput.blur();
      els.sheetSearchInput.value = state.query;
      pushViewState({ overlay: "search" });
    }
  });

  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    els.searchClear.hidden = !state.query;
    renderMenu();
  });

  els.searchClear.addEventListener("click", () => {
    els.searchInput.value = "";
    state.query = "";
    els.searchClear.hidden = true;
    renderMenu();
    els.searchInput.focus();
  });

  els.mobileSearchBtn.addEventListener("click", () => {
    els.sheetSearchInput.value = state.query;
    pushViewState({ overlay: "search" });
  });

  els.searchSheetBack.addEventListener("click", () => goBackOrReset({ overlay: null }));

  els.sheetSearchInput.addEventListener("input", () => {
    renderSearchSheet(els.sheetSearchInput.value);
  });

  els.sheetSearchClear.addEventListener("click", () => {
    els.sheetSearchInput.value = "";
    renderSearchSheet("");
    els.sheetSearchInput.focus();
  });

  els.quickTerms.addEventListener("click", (e) => {
    const chip = e.target.closest(".term-chip");
    if (!chip) return;
    els.sheetSearchInput.value = chip.dataset.term || "";
    renderSearchSheet(els.sheetSearchInput.value);
  });

  els.resetFilters.addEventListener("click", () => {
    state.query = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    pushViewState({ group: "all", category: null, overlay: null });
    renderMenu();
  });

  // Tray & About overlays
  els.trayToggle.addEventListener("click", () => {
    if (els.trayDrawer.hidden) pushViewState({ overlay: "tray" });
    else goBackOrReset({ overlay: null });
  });
  els.trayBackdrop.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.trayClose.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.trayClear.addEventListener("click", () => {
    state.tray = {};
    saveTray();
    renderTray();
    showToast("Seçim listeniz temizlendi");
  });

  els.aboutToggle.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.mapQuickBtn.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.footerAboutBtn.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.aboutBackdrop.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.aboutClose.addEventListener("click", () => goBackOrReset({ overlay: null }));

  els.wifiQuickBtn.addEventListener("click", copyWifiPassword);
  els.copyWifiBtn.addEventListener("click", copyWifiPassword);

  /* ========================================================
     12. Data Bootstrap (API Primary -> Static JSON Fallback)
     ======================================================== */
  async function loadMenuData() {
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      if (res.ok) {
        const ct = res.headers.get("content-type") || "";
        if (ct.includes("application/json")) {
          return await res.json();
        }
      }
    } catch {
      // Static hosting fallback (e.g. GitHub Pages)
    }

    const staticRes = await fetch("data/menu.json");
    if (!staticRes.ok) throw new Error("Menü verisi yüklenemedi");
    const json = await staticRes.json();
    return {
      ...json,
      settings: FALLBACK_SETTINGS,
      campaigns: FALLBACK_CAMPAIGNS,
    };
  }

  async function init() {
    try {
      const payload = await loadMenuData();
      state.data = payload;
      state.settings = { ...FALLBACK_SETTINGS, ...(payload.settings || {}) };
      state.campaigns = Array.isArray(payload.campaigns) ? payload.campaigns : [];

      state.itemsById.clear();
      state.categoriesById.clear();
      for (const cat of payload.categories || []) {
        state.categoriesById.set(cat.id, cat);
        for (const item of cat.items || []) {
          state.itemsById.set(String(item.id), { item, categoryTitle: cat.title });
        }
      }

      renderSettings();
      if (payload.stats) {
        els.heroStats.textContent = `${payload.stats.categories} kategori · ${payload.stats.items} ürün`;
      }

      els.loadingState.hidden = true;
      renderMenu();

      if (state.campaigns.length > 0) {
        els.campaignTrigger.hidden = false;
        if (els.campaignQuickBtn) els.campaignQuickBtn.hidden = false;
        const popupIdx = state.campaigns.findIndex((c) => c.show_popup !== false);
        let seen = false;
        try {
          seen = sessionStorage.getItem(CAMPAIGN_SEEN_KEY) === "1";
        } catch {}
        if (!seen && popupIdx !== -1) {
          state.campaignIndex = popupIdx;
          setTimeout(() => {
            if (!currentHistoryState().overlay) {
              pushViewState({ overlay: "campaign" });
            }
          }, 450);
        }
      }
    } catch (err) {
      els.loadingState.textContent = "Menü yüklenirken bir sorun oluştu. Lütfen sayfayı yenileyin.";
      console.error(err);
    }
  }

  init();
})();
