(function () {
  "use strict";

  const I18N = {
    tr: {
      skipToMenu: "Menüye geç",
      campaigns: "Etkinlikler",
      campaignsLong: "Etkinlikler",
      about: "Hakkımızda",
      myList: "Sepet",
      digitalMenu: "Menü",
      locationAndAbout: "Hakkımızda",
      searchPlaceholder: "Ne arıyorsunuz? Burger, bira, kokteyl...",
      sheetSearchPlaceholder: "Menüde ara... (burger, bira, tost)",
      groupAll: "Tümü",
      groupFood: "Mutfak",
      groupDrinks: "İçecekler",
      groupCocktails: "Kokteyller",
      groupBar: "Bar & Şarap",
      allCategories: "Tüm kategoriler",
      loading: "Menü yükleniyor...",
      loadError: "Menü yüklenemedi, sayfayı yenileyin.",
      emptyTitle: "Eşleşen ürün yok",
      emptySub: "Başka bir kelime deneyebilir veya filtreyi kapatabilirsiniz.",
      resetFilter: "Filtreyi kapat",
      quickSearches: "Sık arananlar",
      addToList: "Sepete ekle",
      noDesc: "Açıklama eklenmemiş.",
      continueMenu: "Menüye geç",
      aboutHeading: "Chops Cafe&Pub",
      guestWifi: "Misafir Wi-Fi",
      wifiName: "Ağ",
      wifiPass: "Şifre",
      copyWifi: "Şifreyi kopyala",
      paymentsTitle: "Ödeme yöntemleri",
      locationAndMap: "Adres & Harita",
      getDirections: "Yol tarifi al",
      guestReviewsHeading: "Misafir yorumları",
      feedbackTitle: "Nasıl buldunuz?",
      feedbackSub: "Keyfiniz yerindeyse bir iki satır yorumunuzu bekleriz.",
      feedbackInvite: "Yorum bırakmak isterseniz:",
      rateGoogle: "Google'da yaz",
      rateTripadvisor: "TripAdvisor",
      rateEksi: "Ekşi Sözlük",
      readGuestReviews: "Yorumları gör",
      mySelectionList: "Sepet",
      trayEmpty: "Sepetiniz boş.",
      estimatedTotal: "Toplam",
      showToWaiter: "Garsona göster",
      clearList: "Temizle",
      waiterModeTitle: "Siparişiniz",
      waiterModeSub: "Bu ekranı garsona gösterebilirsiniz",
      backToMenu: "Menüye dön",
      footerNote: "Fiyatlara KDV dahildir. Sepetinizi garsona gösterip sipariş verebilirsiniz.",
      footerAbout: "Bilgiler · Wi-Fi · Harita",
      craftedBy: "QuickestQR ·",
      themeSystem: "Sistem",
      themeLight: "Açık",
      themeDark: "Koyu",
      themeAria: "Tema",
      unitCategory: "kategori",
      unitItem: "ürün",
      prevCat: "← Önceki",
      nextCat: "Sonraki →",
      floatingLabel: "Sepete bak",
      toastAdded: (name) => `${name} eklendi`,
      toastCleared: "Sepet temizlendi",
      happyHourDefault: "Happy Hour · 12:00 – 17:00 Fıçı biralarda",
      happyHourLive: "Happy Hour şimdi açık · 12:00 – 17:00 Fıçı biralar",
      happyHourBadge: "Happy Hour 12:00–17:00",
      langSwitchLabel: "English",
      toastWifiCopied: (ssid) => `Şifre kopyalandı (${ssid})`,
      resultsFound: (q, n) => `"${q}" için ${n} sonuç`,
      resultsNone: (q) => `"${q}" bulunamadı`,
      reviewsSub: (n) => `${n} yorum`,
      quickTerms: ["Burger", "Bira", "Kokteyl", "Tost", "Makarna", "Salata", "Kahve", "Tatlı"],
      defaultHours: "Hafta içi 12:00 – 02:00 · Hafta sonu 12:00 – 03:00",
      defaultPaymentsNote: "Kart, nakit ve yemek kartları geçerli.",
      defaultPayments: ["Kart", "Nakit", "Pluxee", "Setcard", "Sodexo"],
      featuredTitle: "En çok tercih edilenler",
      featuredTag: "Seçki",
      aboutTitleEn: "About Chops Cafe&Pub",
      aboutDescEn:
        "Right on Barbaros Boulevard in Beşiktaş — craft burgers, signature cocktails, draft beer Happy Hour from 12:00 to 17:00, and match nights with friends.",
      aboutHighlightsEn: [
        "Daily Draft Beer Happy Hour (12:00 – 17:00)",
        "Open weekdays 12:00–02:00, weekends 12:00–03:00",
        "Cards, cash, Pluxee, Setcard and Sodexo accepted",
        "Free guest Wi-Fi (ChopsBJK)",
      ],
      allergenMap: {
        A: "Gluten",
        C: "Yumurta",
        D: "Balık",
        E: "Yer Fıstığı",
        F: "Soya",
        G: "Süt",
        H: "Kuruyemiş",
        M: "Hardal",
        N: "Susam",
      },
    },
    en: {
      skipToMenu: "Skip to menu",
      campaigns: "Events",
      campaignsLong: "Events",
      about: "Info",
      myList: "Cart",
      digitalMenu: "Menu",
      locationAndAbout: "About Us",
      searchPlaceholder: "Search burgers, beer, cocktails...",
      sheetSearchPlaceholder: "Search menu... (burger, beer, toast)",
      groupAll: "All",
      groupFood: "Kitchen",
      groupDrinks: "Drinks",
      groupCocktails: "Cocktails",
      groupBar: "Bar & Wine",
      allCategories: "All categories",
      loading: "Loading menu...",
      loadError: "Could not load menu. Please refresh.",
      emptyTitle: "Nothing matched",
      emptySub: "Try another word or clear the filter.",
      resetFilter: "Clear filter",
      quickSearches: "Popular searches",
      addToList: "Add to cart",
      noDesc: "No description.",
      continueMenu: "Browse menu",
      aboutHeading: "Chops Cafe&Pub",
      guestWifi: "Guest Wi-Fi",
      wifiName: "Network",
      wifiPass: "Password",
      copyWifi: "Copy password",
      paymentsTitle: "Payment methods",
      locationAndMap: "Address & Map",
      getDirections: "Directions",
      guestReviewsHeading: "Guest reviews",
      feedbackTitle: "How was your visit?",
      feedbackSub: "Had a good time? Drop us a quick note.",
      feedbackInvite: "Leave a review on:",
      rateGoogle: "Review on Google",
      rateTripadvisor: "TripAdvisor",
      rateEksi: "Ekşi Sözlük",
      readGuestReviews: "Read reviews",
      mySelectionList: "Cart",
      trayEmpty: "Your cart is empty.",
      estimatedTotal: "Total",
      showToWaiter: "Show waiter",
      clearList: "Clear",
      waiterModeTitle: "Your order",
      waiterModeSub: "Show this screen to your waiter",
      backToMenu: "Back to menu",
      footerNote: "Prices include VAT. Show your cart to your waiter to order.",
      footerAbout: "Info · Wi-Fi · Map",
      craftedBy: "QuickestQR ·",
      themeSystem: "Auto",
      themeLight: "Light",
      themeDark: "Dark",
      themeAria: "Theme",
      unitCategory: "categories",
      unitItem: "items",
      prevCat: "← Previous",
      nextCat: "Next →",
      floatingLabel: "View cart",
      toastAdded: (name) => `Added ${name}`,
      toastCleared: "Cart cleared",
      happyHourDefault: "Happy Hour · 12:00 – 17:00 Draft beers",
      happyHourLive: "Happy Hour live now · 12:00 – 17:00 Draft beers",
      happyHourBadge: "Happy Hour 12:00–17:00",
      langSwitchLabel: "Türkçe",
      toastWifiCopied: (ssid) => `Password copied (${ssid})`,
      resultsFound: (q, n) => `${n} results for "${q}"`,
      resultsNone: (q) => `No match for "${q}"`,
      reviewsSub: (n) => `${n} reviews`,
      quickTerms: ["Burger", "Beer", "Cocktail", "Toast", "Pasta", "Salad", "Coffee", "Dessert"],
      defaultHours: "Weekdays 12:00 – 02:00 · Weekends 12:00 – 03:00",
      defaultPaymentsNote: "Cards, cash and meal cards accepted.",
      defaultPayments: ["Card", "Cash", "Pluxee", "Setcard", "Sodexo"],
      featuredTitle: "House favorites",
      featuredTag: "Pick",
      aboutTitleEn: "About Chops Cafe&Pub",
      aboutDescEn:
        "Right on Barbaros Boulevard in Beşiktaş — craft burgers, signature cocktails, draft beer Happy Hour from 12:00 to 17:00, and match nights with friends.",
      aboutHighlightsEn: [
        "Daily Draft Beer Happy Hour (12:00 – 17:00)",
        "Open weekdays 12:00–02:00, weekends 12:00–03:00",
        "Cards, cash, Pluxee, Setcard and Sodexo accepted",
        "Free guest Wi-Fi (ChopsBJK)",
      ],
      allergenMap: {
        A: "Gluten",
        C: "Egg",
        D: "Fish",
        E: "Peanut",
        F: "Soy",
        G: "Dairy",
        H: "Tree Nuts",
        M: "Mustard",
        N: "Sesame",
      },
    },
  };

  const FALLBACK_SETTINGS = {
    venue: {
      name: "Chops Cafe&Pub",
      subtitle: "Beşiktaş · İstanbul",
      address: "Cihannüma Mah., Barbaros Bulvarı No: 67, 34353 Beşiktaş / İstanbul",
      phone: "+90 212 258 31 79",
      hours: "Hafta içi 12:00 – 02:00 · Hafta sonu 12:00 – 03:00",
      hoursEn: "Weekdays 12:00 – 02:00 · Weekends 12:00 – 03:00",
      coverImage: "",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Chops+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Chops%20Cafe%20%26%20Pub%20Barbaros%20Bulvar%C4%B1%20No%2067%20Be%C5%9Fikta%C5%9F%20%C4%B0stanbul&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    wifi: {
      ssid: "ChopsBJK",
      password: "Chops2009",
      note: "Ücretsiz misafir Wi-Fi ağı",
    },
    payments: {
      methods: ["Kredi / Banka Kartı", "Nakit", "Pluxee (Sodexo)", "Setcard", "Sodexo"],
      note: "Temassız ödeme ve yemek kartları geçerlidir.",
    },
    about: {
      title: "Chops Cafe&Pub Hakkında",
      description:
        "Barbaros Bulvarı üzerinde, Beşiktaş'ın enerjisini sıcak bir pub atmosferiyle buluşturan Chops Cafe&Pub; 12:00–17:00 arası fıçı biralarda Happy Hour, el yapımı burgerler, özel imza kokteyller ve maç keyfiyle her gün yanınızda.",
      highlights: [
        "Her gün 12:00–17:00 arası Fıçı Biralarda Happy Hour",
        "Hafta içi 12:00–02:00, hafta sonu 12:00–03:00 açık",
        "Kredi/banka kartı, nakit, Pluxee, Setcard ve Sodexo geçerlidir",
        "Ücretsiz yüksek hızlı Wi-Fi (ChopsBJK)",
      ],
    },
    reviews: {
      rating: 4.2,
      googleUrl:
        "https://www.google.com/maps/search/?api=1&query=Chops+Cafe+%26+Pub+Barbaros+Bulvari+67+Besiktas+Istanbul",
      tripadvisorUrl: "https://www.tripadvisor.com.tr/Restaurant_Review-g293974-d7828114-Reviews-Chops_Cafe_Pub-Istanbul.html",
      eksiUrl: "https://eksisozluk.com/chops--1301680",
      items: [
        {
          id: "rev-1",
          author: "Emre K.",
          rating: 5,
          date: "Google",
          text: "Beşiktaş Çarşı'nın karmaşasından bir adım uzakta, arkadaşlarla rahatça oturup sohbet edebileceğiniz çok keyifli bir pub ortamı. Çalışanlar ilgili ve güler yüzlü.",
        },
        {
          id: "rev-2",
          author: "Selin A.",
          rating: 5,
          date: "Google",
          text: "Maç günlerinde atmosferi harika oluyor. Atıştırmalık tabakları ve burgerleri taze, porsiyonlar doyurucu.",
        },
        {
          id: "rev-3",
          author: "Mert D.",
          rating: 4,
          date: "Google",
          text: "Barbaros Bulvarı üzerinde ulaşımı çok kolay. Kokteylleri ve bira çeşitliliği Beşiktaş ortalamasının üzerinde, fiyat/performans dengesi gayet iyi.",
        },
      ],
    },
  };

  const FALLBACK_CAMPAIGNS = [
    {
      id: 1,
      kind: "campaign",
      event_date: "",
      title: "Fıçı Biralarda Happy Hour!",
      subtitle: "Her gün 12:00 – 17:00 arası geçerli",
      body: "Chops Cafe&Pub'da açılıştan saat 17:00'ye kadar fıçı biralarda Happy Hour fırsatını kaçırmayın.",
      badge: "Happy Hour",
      image_url: "",
      cta_label: "Fıçı Biraları Gör",
      cta_target: "group:bar",
      is_active: true,
      show_popup: true,
    },
  ];

  const THEME_KEY = "quickestqr-theme";
  const LANG_KEY = "quickestqr-lang";
  const TRAY_KEY = "quickestqr-tray";
  const CAMPAIGN_SEEN_KEY = "quickestqr-campaign-seen-v1";

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch {}
    const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "tr"];
    for (const l of langs) {
      const code = String(l || "").toLowerCase();
      if (code.startsWith("tr")) return "tr";
      if (code.startsWith("en")) return "en";
    }
    return "en";
  }

  const state = {
    lang: detectInitialLang(),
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

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.tr[key];
  }

  const els = {
    brandHome: document.getElementById("brand-home"),
    brandName: document.getElementById("brand-name"),
    mobileSearchBtn: document.getElementById("mobile-search-btn"),
    campaignTrigger: document.getElementById("campaign-trigger"),
    aboutToggle: document.getElementById("about-toggle"),
    langToggle: document.getElementById("lang-toggle"),
    langLabel: document.getElementById("lang-label"),
    heroLangToggle: document.getElementById("hero-lang-toggle"),
    heroLangLabel: document.getElementById("hero-lang-label"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    trayToggle: document.getElementById("tray-toggle"),
    trayCount: document.getElementById("tray-count"),

    heroCoverImg: document.getElementById("hero-cover-img"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroTitle: document.getElementById("hero-title"),
    happyHourPill: document.getElementById("happy-hour-pill"),
    happyHourText: document.getElementById("happy-hour-text"),
    heroHoursText: document.getElementById("hero-hours-text"),
    heroPhone: document.getElementById("hero-phone"),
    heroPhoneText: document.getElementById("hero-phone-text"),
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
    featuredStrip: document.getElementById("featured-strip"),
    featuredRail: document.getElementById("featured-rail"),
    menuSections: document.getElementById("menu-sections"),
    catSurfNav: document.getElementById("cat-surf-nav"),
    surfPrev: document.getElementById("surf-prev"),
    surfNext: document.getElementById("surf-next"),

    gxGoogleLink: document.getElementById("gx-google-link"),
    gxTripadvisorLink: document.getElementById("gx-tripadvisor-link"),
    gxEksiLink: document.getElementById("gx-eksi-link"),
    gxReadReviewsBtn: document.getElementById("gx-read-reviews-btn"),
    footerPaymentChips: document.getElementById("footer-payment-chips"),

    footerVenueName: document.getElementById("footer-venue-name"),
    footerAboutBtn: document.getElementById("footer-about-btn"),

    floatingTrayBar: document.getElementById("floating-tray-bar"),
    floatingTrayBtn: document.getElementById("floating-tray-btn"),
    floatingTrayCount: document.getElementById("floating-tray-count"),
    floatingTrayLabel: document.getElementById("floating-tray-label"),
    floatingTrayTotal: document.getElementById("floating-tray-total"),

    // Mobile search sheet
    searchSheet: document.getElementById("search-sheet"),
    searchSheetBack: document.getElementById("search-sheet-back"),
    sheetSearchInput: document.getElementById("sheet-search-input"),
    sheetSearchClear: document.getElementById("sheet-search-clear"),
    quickTerms: document.getElementById("quick-terms"),
    quickTermsList: document.getElementById("quick-terms-list"),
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

    // Waiter modal
    waiterModal: document.getElementById("waiter-modal"),
    waiterClose: document.getElementById("waiter-close"),
    waiterDoneBtn: document.getElementById("waiter-done-btn"),
    waiterList: document.getElementById("waiter-list"),
    waiterTotal: document.getElementById("waiter-total"),

    // Campaign modal
    campaignModal: document.getElementById("campaign-modal"),
    campaignShell: document.getElementById("campaign-shell"),
    campaignStoryBars: document.getElementById("campaign-story-bars"),
    campaignClose: document.getElementById("campaign-close"),
    campaignMedia: document.getElementById("campaign-media"),
    campaignImg: document.getElementById("campaign-img"),
    campaignBadge: document.getElementById("campaign-badge"),
    campaignDate: document.getElementById("campaign-date"),
    campaignTitle: document.getElementById("campaign-title"),
    campaignSubtitle: document.getElementById("campaign-subtitle"),
    campaignText: document.getElementById("campaign-text"),
    campaignCta: document.getElementById("campaign-cta"),
    campaignDismiss: document.getElementById("campaign-dismiss"),
    campaignNavRow: document.getElementById("campaign-nav-row"),
    campaignPrev: document.getElementById("campaign-prev"),
    campaignNext: document.getElementById("campaign-next"),
    campaignPager: document.getElementById("campaign-pager"),

    // About / Wi-Fi / Payments / Map / Reviews drawer
    aboutDrawer: document.getElementById("about-drawer"),
    aboutBackdrop: document.getElementById("about-backdrop"),
    aboutClose: document.getElementById("about-close"),
    wifiNote: document.getElementById("wifi-note"),
    wifiSsid: document.getElementById("wifi-ssid"),
    wifiPassword: document.getElementById("wifi-password"),
    copyWifiBtn: document.getElementById("copy-wifi-btn"),
    paymentsNote: document.getElementById("payments-note"),
    aboutPaymentChips: document.getElementById("about-payment-chips"),
    aboutVenueTitle: document.getElementById("about-venue-title"),
    aboutVenueDesc: document.getElementById("about-venue-desc"),
    aboutHighlights: document.getElementById("about-highlights"),
    aboutHours: document.getElementById("about-hours"),
    aboutPhone: document.getElementById("about-phone"),
    aboutAddress: document.getElementById("about-address"),
    aboutMapIframe: document.getElementById("about-map-iframe"),
    aboutMapsLink: document.getElementById("about-maps-link"),
    reviewsDetails: document.getElementById("reviews-details"),
    reviewsRating: document.getElementById("reviews-rating"),
    reviewsSummarySub: document.getElementById("reviews-summary-sub"),
    reviewsList: document.getElementById("reviews-list"),
    reviewsGoogleLink: document.getElementById("reviews-google-link"),
    reviewsTripadvisorLink: document.getElementById("reviews-tripadvisor-link"),
    reviewsEksiLink: document.getElementById("reviews-eksi-link"),

    // Tray drawer
    trayDrawer: document.getElementById("tray-drawer"),
    trayBackdrop: document.getElementById("tray-backdrop"),
    trayClose: document.getElementById("tray-close"),
    trayItems: document.getElementById("tray-items"),
    trayTotal: document.getElementById("tray-total"),
    trayWaiterBtn: document.getElementById("tray-waiter-btn"),
    trayClear: document.getElementById("tray-clear"),

    toast: document.getElementById("toast"),
  };

  /* ========================================================
     1. Language (Auto Browser Locale + Manual Toggle)
     ======================================================== */
  function isHappyHourNow() {
    try {
      const hourStr = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Istanbul",
        hour: "2-digit",
        hour12: false,
      }).format(new Date());
      const h = Number(hourStr);
      return h >= 12 && h < 17;
    } catch {
      const h = new Date().getHours();
      return h >= 12 && h < 17;
    }
  }

  function updateHappyHourUI() {
    if (!els.happyHourPill || !els.happyHourText) return;
    const live = isHappyHourNow();
    els.happyHourPill.classList.toggle("is-live", live);
    els.happyHourText.textContent = live ? t("happyHourLive") : t("happyHourDefault");
  }

  function localizeText(raw, isCategory = false) {
    const s = String(raw || "").replace(/\r?\n/g, " ").replace(/\s{2,}/g, " ").trim();
    if (!s || s.includes("://")) return s;
    const isEn = state.lang === "en";

    const suffixPair = s.match(/^(.*?\s+)(Kadeh|Şişe|Limon|Şeftali)\s*\/\s*(Glass|Bottle|Lemon|Peach)$/i);
    if (suffixPair) {
      return `${suffixPair[1]}${isEn ? suffixPair[3] : suffixPair[2]}`.trim();
    }
    const revSuffix = s.match(/^(.*?\s+)Sugar\s+Free\s*\/\s*Şekersiz$/i);
    if (revSuffix) {
      return `${revSuffix[1]}${isEn ? "Sugar Free" : "Şekersiz"}`.trim();
    }
    const mojitoParen = s.match(/^(.+?)\s+Mojito\s*\(([^)]+)\)$/i);
    if (mojitoParen) {
      return isEn ? `${mojitoParen[2].trim()} Mojito` : `${mojitoParen[1].trim()} Mojito`;
    }
    const slashMatch = s.match(/^(.+?)\s*\/\s*(.+)$/);
    if (slashMatch && !/\d$/.test(slashMatch[1]) && !/^\d/.test(slashMatch[2]) && !slashMatch[2].includes("/")) {
      const left = slashMatch[1].trim();
      const right = slashMatch[2].trim();
      if (left && right) return isEn ? right : left;
    }
    if (isCategory) {
      const dashIdx = s.indexOf("-");
      if (dashIdx > 0 && dashIdx < s.length - 1) {
        const left = s.slice(0, dashIdx).trim();
        const right = s.slice(dashIdx + 1).trim();
        if (left && right) {
          return (isEn ? right : left).replace(/,([^\s])/g, ", $1");
        }
      }
    }
    return s;
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    const switchLabel = t("langSwitchLabel");
    const switchAria = state.lang === "tr" ? "Switch to English" : "Türkçe'ye geç";
    if (els.langLabel) els.langLabel.textContent = switchLabel;
    if (els.langToggle) els.langToggle.setAttribute("aria-label", switchAria);
    if (els.heroLangLabel) els.heroLangLabel.textContent = switchLabel;
    if (els.heroLangToggle) els.heroLangToggle.setAttribute("aria-label", switchAria);

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") node.textContent = val;
    });

    els.searchInput.placeholder = t("searchPlaceholder");
    els.sheetSearchInput.placeholder = t("sheetSearchPlaceholder");
    els.floatingTrayLabel.textContent = t("floatingLabel");

    els.quickTermsList.innerHTML = "";
    for (const term of t("quickTerms")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "term-chip";
      btn.dataset.term = term;
      btn.textContent = term;
      els.quickTermsList.appendChild(btn);
    }

    updateHappyHourUI();
    updateThemeLabel(getStoredTheme());
    renderSettings();
    renderTray();
    if (!els.searchSheet.hidden) {
      renderSearchSheet(els.sheetSearchInput.value);
    }
    if (els.waiterModal.open) {
      renderWaiterModal();
    }
    if (els.campaignModal.open) {
      renderCampaignModal();
    }
    if (state.data) {
      updateStatsLabel();
      renderMenu();
    }
    if (els.itemModal.open && state.modalItem) {
      const entry = state.itemsById.get(String(state.modalItem.id));
      populateItemModal(state.modalItem, entry ? entry.categoryTitle : "");
    }
  }

  function toggleLanguage() {
    state.lang = state.lang === "tr" ? "en" : "tr";
    try {
      localStorage.setItem(LANG_KEY, state.lang);
    } catch {}
    applyLanguage();
  }

  if (els.langToggle) els.langToggle.addEventListener("click", toggleLanguage);
  if (els.heroLangToggle) els.heroLangToggle.addEventListener("click", toggleLanguage);

  /* ========================================================
     2. Theme (Light / Dark only)
     ======================================================== */
  const THEME_ICONS = {
    light:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>',
    dark:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path></svg>',
  };

  function getStoredTheme() {
    try {
      const val = localStorage.getItem(THEME_KEY);
      if (val === "light" || val === "dark") return val;
    } catch {}
    if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
    if (document.documentElement.getAttribute("data-theme") === "light") return "light";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function updateThemeLabel(mode) {
    const safeMode = mode === "dark" ? "dark" : "light";
    const label = safeMode === "dark" ? t("themeDark") : t("themeLight");
    els.themeIcon.innerHTML = THEME_ICONS[safeMode];
    els.themeLabel.textContent = label;
    els.themeToggle.setAttribute("aria-label", `${t("themeAria")}: ${label}`);
    els.themeToggle.setAttribute("aria-pressed", String(safeMode === "dark"));
    els.themeToggle.title = `${t("themeAria")}: ${label}`;
  }

  function applyTheme(mode) {
    const safeMode = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safeMode);
    try {
      localStorage.setItem(THEME_KEY, safeMode);
    } catch {}
    updateThemeLabel(safeMode);
  }

  els.themeToggle.addEventListener("click", () => {
    const cur = getStoredTheme();
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  applyTheme(getStoredTheme());

  /* ========================================================
     3. Toast & Clipboard Helpers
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
      showToast(t("toastWifiCopied")(ssid));
    } catch {
      showToast(`Wi-Fi: ${ssid}`);
    }
  }

  /* ========================================================
     4. Text Normalization & Fuzzy Turkish/English Search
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
    const tStr = String(title || "").toLocaleLowerCase("tr-TR");
    if (
      tStr.includes("kokteyl") ||
      tStr.includes("cocktail") ||
      tStr.includes("coktail") ||
      tStr.includes("coctail") ||
      tStr.includes("mocktail") ||
      tStr.includes("universal") ||
      tStr.includes("evrensel")
    ) {
      return "cocktails";
    }
    if (
      tStr.includes("bira") ||
      tStr.includes("beer") ||
      tStr.includes("şarap") ||
      tStr.includes("wine") ||
      tStr.includes("viski") ||
      tStr.includes("whisky") ||
      tStr.includes("whiskey") ||
      tStr.includes("votka") ||
      tStr.includes("vodka") ||
      tStr.includes("cin") ||
      tStr.includes("gin") ||
      tStr.includes("tekila") ||
      tStr.includes("tequila") ||
      tStr.includes("rom") ||
      tStr.includes("rum") ||
      tStr.includes("rakı") ||
      tStr.includes("raki") ||
      tStr.includes("likör") ||
      tStr.includes("liqueur") ||
      tStr.includes("shot") ||
      tStr.includes("shut") ||
      tStr.includes("konyak") ||
      tStr.includes("cognac") ||
      tStr.includes("alkol") ||
      tStr.includes("kampanyalar") ||
      tStr.includes("special offers")
    ) {
      return "bar";
    }
    if (
      tStr.includes("kahve") ||
      tStr.includes("coffee") ||
      tStr.includes("çay") ||
      tStr.includes("tea") ||
      tStr.includes("içecek") ||
      tStr.includes("beverage") ||
      tStr.includes("meşrubat") ||
      tStr.includes("soft") ||
      tStr.includes("limonata") ||
      tStr.includes("milkshake") ||
      tStr.includes("smoothie") ||
      tStr.includes("frozen") ||
      tStr.includes("frappe") ||
      tStr.includes("sıcak") ||
      tStr.includes("soğuk") ||
      tStr.includes("soda") ||
      tStr.includes("enerji")
    ) {
      return "drinks";
    }
    return "food";
  }

  /* ========================================================
     5. SPA History API (Natural Phone Back Button Behavior)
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
    history.replaceState(currentHistoryState(), "");
  }

  function pushViewState(patch) {
    const cur = currentHistoryState();
    const next = { ...cur, ...patch, app: "quickestqr" };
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

    const overlay = target.overlay || null;

    const wantSearch = overlay === "search";
    els.searchSheet.hidden = !wantSearch;
    if (els.mobileSearchBtn) {
      els.mobileSearchBtn.classList.toggle("is-active", wantSearch);
      els.mobileSearchBtn.setAttribute("aria-expanded", String(wantSearch));
    }
    if (wantSearch) {
      requestAnimationFrame(() => els.sheetSearchInput.focus());
      renderSearchSheet(els.sheetSearchInput.value);
    }

    const wantTray = overlay === "tray";
    els.trayDrawer.hidden = !wantTray;
    els.trayToggle.classList.toggle("is-active", wantTray);
    els.trayToggle.setAttribute("aria-expanded", String(wantTray));

    const wantAbout = overlay === "about";
    els.aboutDrawer.hidden = !wantAbout;
    if (els.aboutToggle) {
      els.aboutToggle.classList.toggle("is-active", wantAbout);
      els.aboutToggle.setAttribute("aria-expanded", String(wantAbout));
    }
    if (els.mapQuickBtn) {
      els.mapQuickBtn.classList.toggle("is-active", wantAbout);
      els.mapQuickBtn.setAttribute("aria-expanded", String(wantAbout));
    }

    const wantCampaign = overlay === "campaign" && state.campaigns.length > 0;
    if (els.campaignTrigger) {
      els.campaignTrigger.classList.toggle("is-active", wantCampaign);
      els.campaignTrigger.setAttribute("aria-expanded", String(wantCampaign));
    }
    if (els.campaignQuickBtn) {
      els.campaignQuickBtn.classList.toggle("is-active", wantCampaign);
      els.campaignQuickBtn.setAttribute("aria-expanded", String(wantCampaign));
    }

    if (overlay === "waiter") {
      renderWaiterModal();
      if (!els.waiterModal.open) els.waiterModal.showModal();
    } else if (els.waiterModal.open) {
      els.waiterModal.close();
    }

    if (overlay === "item" && target.itemId) {
      const found = state.itemsById.get(String(target.itemId));
      if (found) {
        populateItemModal(found.item, found.categoryTitle);
        if (!els.itemModal.open) els.itemModal.showModal();
      }
    } else if (els.itemModal.open) {
      els.itemModal.close();
    }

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
     6. Tray & Waiter Order Mode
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
    showToast(t("toastAdded")(localizeText(item.name)));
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
    els.trayCount.hidden = totalCount === 0;
    els.trayTotal.textContent = formatTRY(totalPrice);
    els.trayWaiterBtn.disabled = !entries.length;
    if (els.trayClear) els.trayClear.disabled = !entries.length;

    // Floating bar
    els.floatingTrayBar.hidden = totalCount === 0;
    document.body.classList.toggle("has-floating-tray", totalCount > 0);
    els.floatingTrayCount.textContent = String(totalCount);
    els.floatingTrayTotal.textContent = formatTRY(totalPrice);

    if (!entries.length) {
      els.trayItems.innerHTML = `<p class="tray-hint">${t("trayEmpty")}</p>`;
      syncAllCardSteppers();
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
          <button type="button" class="qty-btn" data-act="dec" aria-label="-">−</button>
          <span>${e.qty}</span>
          <button type="button" class="qty-btn" data-act="inc" aria-label="+">+</button>
        </div>
      `;
      row.querySelector(".tray-row-name").textContent = localizeText(e.name);
      row.querySelector(".tray-row-price").textContent = `${e.price} × ${e.qty}`;
      row.querySelector('[data-act="dec"]').addEventListener("click", () => updateTrayQty(e.id, -1));
      row.querySelector('[data-act="inc"]').addEventListener("click", () => updateTrayQty(e.id, 1));
      els.trayItems.appendChild(row);
    }
    syncAllCardSteppers();
  }

  /* ---- Dietary & Allergen Clean Parser + Inline Card Stepper ---- */
  function parseDietaryMeta(rawDesc) {
    const src = String(rawDesc || "").trim();
    if (!src) return { text: "", kcal: null, allergens: [] };

    let kcal = null;
    const kcalMatch = src.match(/(\d{2,4})\s*k?cal/i);
    if (kcalMatch) kcal = `${kcalMatch[1]} kcal`;

    const allergens = [];
    const amap = t("allergenMap") || {};
    const codeRegex = /\(([ACDEFGHMN])\)/g;
    let m;
    while ((m = codeRegex.exec(src)) !== null) {
      const label = amap[m[1]];
      if (label && !allergens.includes(label)) allergens.push(label);
    }

    // Strip trailing "| 🌾(A), 🥛(G)" and standalone kcal marker to leave clean appetizing copy
    let cleaned = src
      .replace(/\|[\s\S]*$/, "")
      .replace(/\b\d{2,4}\s*k?cal\b/gi, "")
      .replace(/\s{2,}/g, " ")
      .replace(/[\s,|/-]+$/, "")
      .trim();

    cleaned = localizeText(cleaned, false);

    return { text: cleaned, kcal, allergens };
  }

  function buildThumbFallback() {
    const wrap = document.createElement("div");
    wrap.className = "thumb-fallback";
    wrap.setAttribute("aria-hidden", "true");
    const img = document.createElement("img");
    img.className = "thumb-fallback-img";
    img.src = "assets/chops-c-mark.png";
    img.alt = "";
    wrap.appendChild(img);
    return wrap;
  }

  function renderActionSlot(slot, item) {
    const id = String(item.id);
    const qty = state.tray[id] ? state.tray[id].qty : 0;
    slot.innerHTML = "";
    if (qty > 0) {
      const stepper = document.createElement("div");
      stepper.className = "card-stepper";
      const dec = document.createElement("button");
      dec.type = "button";
      dec.className = "stepper-btn";
      dec.setAttribute("aria-label", `${item.name} −`);
      dec.textContent = "−";
      dec.addEventListener("click", (ev) => {
        ev.stopPropagation();
        updateTrayQty(id, -1);
      });
      const count = document.createElement("span");
      count.className = "stepper-qty";
      count.textContent = String(qty);
      const inc = document.createElement("button");
      inc.type = "button";
      inc.className = "stepper-btn";
      inc.setAttribute("aria-label", `${item.name} +`);
      inc.textContent = "+";
      inc.addEventListener("click", (ev) => {
        ev.stopPropagation();
        addToTray(item);
      });
      stepper.appendChild(dec);
      stepper.appendChild(count);
      stepper.appendChild(inc);
      slot.appendChild(stepper);
    } else {
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "quick-add";
      addBtn.setAttribute("aria-label", `${item.name} +`);
      addBtn.innerHTML =
        '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';
      addBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        addToTray(item);
      });
      slot.appendChild(addBtn);
    }
  }

  function createActionSlot(item) {
    const slot = document.createElement("div");
    slot.className = "card-action-slot";
    slot.dataset.itemId = String(item.id);
    renderActionSlot(slot, item);
    return slot;
  }

  function syncAllCardSteppers() {
    document.querySelectorAll(".card-action-slot[data-item-id]").forEach((slot) => {
      const found = state.itemsById.get(slot.dataset.itemId);
      if (found) renderActionSlot(slot, found.item);
    });
  }

  function renderWaiterModal() {
    const entries = Object.values(state.tray);
    const totalPrice = entries.reduce((sum, e) => sum + e.qty * e.priceNum, 0);
    els.waiterTotal.textContent = formatTRY(totalPrice);
    els.waiterList.innerHTML = "";

    for (const e of entries) {
      const row = document.createElement("div");
      row.className = "waiter-item";
      const left = document.createElement("div");
      const qtySpan = document.createElement("span");
      qtySpan.className = "waiter-qty";
      qtySpan.textContent = `${e.qty}×`;
      const nameSpan = document.createElement("span");
      nameSpan.className = "waiter-name";
      nameSpan.textContent = localizeText(e.name);
      left.appendChild(qtySpan);
      left.appendChild(nameSpan);

      const priceSpan = document.createElement("span");
      priceSpan.className = "waiter-price";
      priceSpan.textContent = formatTRY(e.qty * e.priceNum);

      row.appendChild(left);
      row.appendChild(priceSpan);
      els.waiterList.appendChild(row);
    }
  }

  /* ========================================================
     7. Product Detail Modal
     ======================================================== */
  function populateItemModal(item, categoryTitle) {
    state.modalItem = item;
    const locName = localizeText(item.name);
    const parsedDesc = parseDietaryMeta(item.description);
    const descPieces = [];
    if (parsedDesc.text) descPieces.push(parsedDesc.text);
    if (parsedDesc.kcal) descPieces.push(parsedDesc.kcal);
    if (parsedDesc.allergens.length) descPieces.push(parsedDesc.allergens.join(", "));
    els.modalCat.textContent = localizeText(categoryTitle, true);
    els.modalTitle.textContent = locName;
    els.modalPrice.textContent = item.price;
    els.modalDesc.textContent = descPieces.join(" · ") || t("noDesc");
    if (item.image) {
      els.modalMedia.hidden = false;
      els.modalImg.src = item.image;
      els.modalImg.alt = locName;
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

  // Waiter modal close handlers
  els.waiterClose.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.waiterDoneBtn.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.waiterModal.addEventListener("cancel", (e) => {
    e.preventDefault();
    goBackOrReset({ overlay: null });
  });
  els.waiterModal.addEventListener("click", (e) => {
    if (e.target === els.waiterModal) goBackOrReset({ overlay: null });
  });

  /* ========================================================
     8. Campaigns Pop-up
     ======================================================== */
  function renderCampaignModal() {
    if (!state.campaigns.length) return;
    const camp = state.campaigns[state.campaignIndex] || state.campaigns[0];
    els.campaignBadge.textContent = camp.badge || (camp.kind === "event" ? "Etkinlik" : t("campaigns"));
    if (els.campaignDate) {
      els.campaignDate.textContent = camp.event_date || "";
      els.campaignDate.hidden = !camp.event_date;
    }
    els.campaignTitle.textContent = camp.title || "";
    els.campaignSubtitle.textContent = camp.subtitle || "";
    els.campaignSubtitle.hidden = !camp.subtitle;
    els.campaignText.textContent = camp.body || "";
    els.campaignText.hidden = !camp.body;

    if (camp.image_url) {
      els.campaignMedia.hidden = false;
      els.campaignImg.src = camp.image_url;
      els.campaignImg.alt = camp.title || t("campaigns");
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
      if (els.campaignStoryBars) {
        els.campaignStoryBars.hidden = false;
        els.campaignStoryBars.innerHTML = "";
        state.campaigns.forEach((c, idx) => {
          const bar = document.createElement("button");
          bar.type = "button";
          bar.className =
            "campaign-story-bar" +
            (idx < state.campaignIndex ? " is-done" : idx === state.campaignIndex ? " is-active" : "");
          bar.setAttribute("aria-label", `${t("campaigns")} ${idx + 1}`);
          bar.addEventListener("click", () => {
            if (idx === state.campaignIndex) return;
            const dir = idx > state.campaignIndex ? "next" : "prev";
            state.campaignIndex = idx;
            animateCampaignSlide(dir);
            renderCampaignModal();
          });
          els.campaignStoryBars.appendChild(bar);
        });
      }
      if (els.campaignNavRow) els.campaignNavRow.hidden = false;
      if (els.campaignPrev) {
        els.campaignPrev.setAttribute("aria-label", state.lang === "en" ? "Previous event" : "Önceki etkinlik");
      }
      if (els.campaignNext) {
        els.campaignNext.setAttribute("aria-label", state.lang === "en" ? "Next event" : "Sonraki etkinlik");
      }
      els.campaignPager.hidden = false;
      els.campaignPager.innerHTML = "";
      state.campaigns.forEach((c, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pager-dot" + (idx === state.campaignIndex ? " is-active" : "");
        dot.setAttribute("aria-label", `${t("campaigns")} ${idx + 1}`);
        dot.addEventListener("click", () => {
          if (idx === state.campaignIndex) return;
          const dir = idx > state.campaignIndex ? "next" : "prev";
          state.campaignIndex = idx;
          animateCampaignSlide(dir);
          renderCampaignModal();
        });
        els.campaignPager.appendChild(dot);
      });
    } else {
      if (els.campaignStoryBars) els.campaignStoryBars.hidden = true;
      if (els.campaignNavRow) els.campaignNavRow.hidden = true;
      els.campaignPager.hidden = true;
    }
  }

  function animateCampaignSlide(dir) {
    if (!els.campaignShell) return;
    els.campaignShell.classList.remove("is-sliding-next", "is-sliding-prev");
    void els.campaignShell.offsetWidth;
    els.campaignShell.classList.add(dir === "prev" ? "is-sliding-prev" : "is-sliding-next");
  }

  function stepCampaign(delta) {
    if (state.campaigns.length <= 1) return;
    const len = state.campaigns.length;
    state.campaignIndex = (state.campaignIndex + delta + len) % len;
    animateCampaignSlide(delta >= 0 ? "next" : "prev");
    renderCampaignModal();
  }

  if (els.campaignPrev) {
    els.campaignPrev.addEventListener("click", () => stepCampaign(-1));
  }
  if (els.campaignNext) {
    els.campaignNext.addEventListener("click", () => stepCampaign(1));
  }

  if (els.campaignShell) {
    let touchStartX = 0;
    let touchStartY = 0;
    els.campaignShell.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    els.campaignShell.addEventListener(
      "touchend",
      (e) => {
        if (!touchStartX || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = 0;
        touchStartY = 0;
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepCampaign(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (!els.campaignModal.open || state.campaigns.length <= 1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepCampaign(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepCampaign(-1);
    }
  });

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
    if (target.startsWith("item:")) {
      const itemId = target.slice(5);
      if (state.itemsById.has(itemId)) {
        history.replaceState({ ...BASE_STATE, overlay: "item", itemId }, "");
        syncUIWithState(currentHistoryState());
      } else {
        goBackOrReset({ overlay: null });
      }
    } else if (target.startsWith("cat:")) {
      const slug = target.slice(4);
      history.replaceState({ ...BASE_STATE, category: slug, overlay: null }, "");
      syncUIWithState(currentHistoryState());
      scrollToMenuStart();
    } else if (target.startsWith("group:")) {
      const grp = target.slice(6);
      history.replaceState({ ...BASE_STATE, group: grp, overlay: null }, "");
      syncUIWithState(currentHistoryState());
      scrollToMenuStart();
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
     9. About / Wi-Fi / Payments / Map / Reviews
     ======================================================== */
  function ensureMapLoaded() {
    if (state.mapLoaded) return;
    const url = state.settings?.venue?.mapsEmbedUrl || FALLBACK_SETTINGS.venue.mapsEmbedUrl;
    if (url) {
      els.aboutMapIframe.src = url;
      state.mapLoaded = true;
    }
  }

  function renderPaymentChips(container, methods) {
    container.innerHTML = "";
    for (const m of methods) {
      const chip = document.createElement("span");
      chip.className = "payment-chip";
      chip.textContent = m;
      container.appendChild(chip);
    }
  }

  function renderSettings() {
    const venue = { ...FALLBACK_SETTINGS.venue, ...(state.settings.venue || {}) };
    const wifi = { ...FALLBACK_SETTINGS.wifi, ...(state.settings.wifi || {}) };
    const payments = { ...FALLBACK_SETTINGS.payments, ...(state.settings.payments || {}) };
    const about = { ...FALLBACK_SETTINGS.about, ...(state.settings.about || {}) };
    const reviews = { ...FALLBACK_SETTINGS.reviews, ...(state.settings.reviews || {}) };

    els.brandName.textContent = venue.name || "Chops Cafe&Pub";
    els.heroTitle.textContent = venue.name || "Chops Cafe&Pub";
    els.heroEyebrow.textContent = `${venue.subtitle || "Beşiktaş · İstanbul"} · ${t("digitalMenu")}`;
    els.footerVenueName.textContent = venue.name || "Chops Cafe&Pub";
    if (venue.coverImage) {
      els.heroCoverImg.src = venue.coverImage;
      els.heroCoverImg.hidden = false;
    } else {
      els.heroCoverImg.removeAttribute("src");
      els.heroCoverImg.hidden = true;
    }

    const hoursLabel =
      state.lang === "en"
        ? venue.hoursEn || t("defaultHours")
        : venue.hours || t("defaultHours");
    els.heroHoursText.textContent = hoursLabel;
    els.aboutHours.textContent = hoursLabel;

    if (venue.phone) {
      els.heroPhone.href = `tel:${venue.phone.replace(/\s+/g, "")}`;
      els.heroPhoneText.textContent = venue.phone;
      els.aboutPhone.href = `tel:${venue.phone.replace(/\s+/g, "")}`;
      els.aboutPhone.textContent = venue.phone;
    }

    // Wi-Fi (mask password with asterisks in UI; copy button still copies real password)
    els.heroWifiSsid.textContent = wifi.ssid || "ChopsBJK";
    els.wifiSsid.textContent = wifi.ssid || "ChopsBJK";
    const rawWifiPass = String(wifi.password || "Chops2009");
    els.wifiPassword.textContent = "*".repeat(Math.max(8, Math.min(12, rawWifiPass.length)));
    els.wifiPassword.setAttribute(
      "aria-label",
      state.lang === "en" ? "Hidden Wi-Fi password" : "Gizli Wi-Fi şifresi"
    );
    els.wifiNote.textContent =
      state.lang === "en" ? "Free guest Wi-Fi network" : wifi.note || "Ücretsiz misafir Wi-Fi ağı";

    // Payments
    const payMethods =
      state.lang === "en"
        ? t("defaultPayments")
        : Array.isArray(payments.methods) && payments.methods.length
          ? payments.methods
          : t("defaultPayments");
    els.paymentsNote.textContent =
      state.lang === "en" ? t("defaultPaymentsNote") : payments.note || t("defaultPaymentsNote");
    renderPaymentChips(els.aboutPaymentChips, payMethods);
    renderPaymentChips(els.footerPaymentChips, payMethods);

    // About & Map (full TR/EN parity)
    els.aboutVenueTitle.textContent =
      state.lang === "en" ? t("aboutTitleEn") : about.title || `${venue.name} Hakkında`;
    els.aboutVenueDesc.textContent =
      state.lang === "en" ? t("aboutDescEn") : about.description || "";
    const hlList = state.lang === "en" ? t("aboutHighlightsEn") : about.highlights || [];
    els.aboutHighlights.innerHTML = "";
    for (const h of hlList) {
      const li = document.createElement("li");
      li.textContent = h;
      els.aboutHighlights.appendChild(li);
    }
    els.aboutAddress.textContent = venue.address || "";
    els.aboutMapsLink.href = venue.mapsUrl || FALLBACK_SETTINGS.venue.mapsUrl;

    // Reviews & Feedback links (Google, TripAdvisor, Ekşi Sözlük)
    const revItems = Array.isArray(reviews.items) ? reviews.items : [];
    const googleUrl = reviews.googleUrl || venue.mapsUrl || FALLBACK_SETTINGS.reviews.googleUrl;
    const tripUrl = reviews.tripadvisorUrl !== undefined ? reviews.tripadvisorUrl : FALLBACK_SETTINGS.reviews.tripadvisorUrl;
    const eksiUrl = reviews.eksiUrl !== undefined ? reviews.eksiUrl : FALLBACK_SETTINGS.reviews.eksiUrl;

    els.reviewsRating.textContent = Number(reviews.rating || 4.2).toFixed(1);
    els.reviewsSummarySub.textContent = t("reviewsSub")(revItems.length);
    els.reviewsGoogleLink.href = googleUrl;
    els.gxGoogleLink.href = googleUrl;

    els.reviewsTripadvisorLink.hidden = !tripUrl;
    els.gxTripadvisorLink.hidden = !tripUrl;
    if (tripUrl) {
      els.reviewsTripadvisorLink.href = tripUrl;
      els.gxTripadvisorLink.href = tripUrl;
    }

    els.reviewsEksiLink.hidden = !eksiUrl;
    els.gxEksiLink.hidden = !eksiUrl;
    if (eksiUrl) {
      els.reviewsEksiLink.href = eksiUrl;
      els.gxEksiLink.href = eksiUrl;
    }

    els.reviewsList.innerHTML = "";
    for (const r of revItems) {
      const card = document.createElement("article");
      card.className = "review-item";
      const starsCount = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
      const stars = "★".repeat(starsCount) + "☆".repeat(5 - starsCount);
      card.innerHTML = `
        <div class="review-head">
          <span class="review-author"></span>
          <span class="review-stars" aria-label="${starsCount} / 5">${stars}</span>
        </div>
        <p class="review-text"></p>
      `;
      card.querySelector(".review-author").textContent = r.author || "Misafir";
      card.querySelector(".review-text").textContent = r.text || "";
      els.reviewsList.appendChild(card);
    }
  }

  function updateStatsLabel() {
    if (!state.data) return;
    const catCount = state.data.stats
      ? state.data.stats.categories
      : (state.data.categories || []).length;
    const itemCount = state.data.stats
      ? state.data.stats.items
      : (state.data.categories || []).reduce((acc, c) => acc + (c.items || []).length, 0);
    els.heroStats.textContent = `${catCount} ${t("unitCategory")} · ${itemCount} ${t("unitItem")}`;
  }

  /* ========================================================
     10. Mobile Full-Screen Search Sheet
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
      ? t("resultsFound")(q, matches.length)
      : t("resultsNone")(q);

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
      catP.textContent = localizeText(m.catTitle, true);
      info.appendChild(catP);

      const titleH = document.createElement("h3");
      titleH.className = "sheet-result-title";
      titleH.textContent = localizeText(m.item.name);
      info.appendChild(titleH);

      if (m.item.description) {
        const parsedResDesc = parseDietaryMeta(m.item.description);
        if (parsedResDesc.text) {
          const descP = document.createElement("p");
          descP.className = "sheet-result-desc";
          descP.textContent = parsedResDesc.text;
          info.appendChild(descP);
        }
      }

      const foot = document.createElement("div");
      foot.className = "card-footer";
      const price = document.createElement("span");
      price.className = "card-price";
      price.textContent = m.item.price;
      foot.appendChild(price);

      foot.appendChild(createActionSlot(m.item));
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
          thumb.innerHTML = "";
          thumb.appendChild(buildThumbFallback());
        };
        thumb.appendChild(img);
      } else {
        thumb.appendChild(buildThumbFallback());
      }
      card.appendChild(thumb);

      card.addEventListener("click", () => openItemModal(m.item));
      frag.appendChild(card);
    }
    els.sheetResults.appendChild(frag);
  }

  /* ========================================================
     11. Main Menu Rendering + Category Surf Navigation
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

  function renderCategorySurfBar(allGroupCats) {
    if (!state.activeCategory || allGroupCats.length < 2) {
      els.catSurfNav.hidden = true;
      return;
    }
    const idx = allGroupCats.findIndex((c) => c.id === state.activeCategory);
    if (idx === -1) {
      els.catSurfNav.hidden = true;
      return;
    }
    const prevCat = allGroupCats[(idx - 1 + allGroupCats.length) % allGroupCats.length];
    const nextCat = allGroupCats[(idx + 1) % allGroupCats.length];

    els.catSurfNav.hidden = false;
    els.surfPrev.innerHTML = `<span class="surf-dir">${t("prevCat")}</span><span class="surf-name"></span>`;
    els.surfPrev.querySelector(".surf-name").textContent = localizeText(prevCat.title, true);
    els.surfPrev.onclick = () => {
      pushViewState({ category: prevCat.id, overlay: null });
      scrollToMenuStart();
    };

    els.surfNext.innerHTML = `<span class="surf-dir">${t("nextCat")}</span><span class="surf-name"></span>`;
    els.surfNext.querySelector(".surf-name").textContent = localizeText(nextCat.title, true);
    els.surfNext.onclick = () => {
      pushViewState({ category: nextCat.id, overlay: null });
      scrollToMenuStart();
    };
  }

  let scrollSpyObserver = null;

  function setupScrollSpy() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }
    if (state.activeCategory || state.query.trim()) return;
    if (typeof IntersectionObserver === "undefined") return;

    const sections = els.menuSections.querySelectorAll(".menu-section[id]");
    if (sections.length < 2) return;

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          const pills = els.catRail.querySelectorAll(".cat-pill");
          let matched = null;
          pills.forEach((p) => {
            const active = p.dataset.catId === id;
            p.classList.toggle("is-active", active);
            p.setAttribute("aria-pressed", String(active));
            if (active) matched = p;
          });
          if (matched) {
            matched.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
          break;
        }
      },
      { rootMargin: "-160px 0px -68% 0px", threshold: 0 }
    );

    sections.forEach((s) => scrollSpyObserver.observe(s));
  }

  function renderFeaturedStrip() {
    if (!els.featuredStrip || !state.data) return;
    const show = state.group === "all" && !state.activeCategory && !state.query.trim();
    if (!show) {
      els.featuredStrip.hidden = true;
      return;
    }

    // Pick up to 8 diverse visual highlights across signature pub/bistro categories
    const preferredPatterns = [
      /burger/i,
      /aperatif|snacks/i,
      /şef|chef/i,
      /imza|signature/i,
      /fıçı|draft/i,
      /makarna|pasta/i,
      /tatlı|dessert/i,
      /salata|salad/i,
    ];
    const picks = [];
    const usedIds = new Set();

    for (const rx of preferredPatterns) {
      const cat = state.data.categories.find((c) => rx.test(c.title));
      if (!cat) continue;
      // Skip soup for pub highlight showcase; pick platter/crispy chicken in snacks
      const candidate =
        cat.items.find(
          (it) =>
            it.image &&
            !usedIds.has(it.id) &&
            !/çorba|soup/i.test(it.name) &&
            (/aperatif|snacks/i.test(cat.title) ? /tabağı|basket|çıtır|tavuk|patates/i.test(it.name) : true)
        ) ||
        cat.items.find((it) => it.image && !usedIds.has(it.id)) ||
        cat.items[0];
      if (candidate && !usedIds.has(candidate.id)) {
        usedIds.add(candidate.id);
        picks.push({ item: candidate, catTitle: cat.title });
      }
    }

    if (!picks.length) {
      els.featuredStrip.hidden = true;
      return;
    }

    els.featuredStrip.hidden = false;
    els.featuredRail.innerHTML = "";
    const frag = document.createDocumentFragment();

    for (const p of picks) {
      const card = document.createElement("article");
      card.className = "featured-card";
      card.tabIndex = 0;

      const media = document.createElement("div");
      media.className = "featured-media";
      if (p.item.image) {
        const img = document.createElement("img");
        img.src = p.item.image;
        img.alt = p.item.name;
        img.loading = "lazy";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        img.onerror = () => {
          media.innerHTML = "";
          media.appendChild(buildThumbFallback());
        };
        media.appendChild(img);
      } else {
        media.appendChild(buildThumbFallback());
      }
      const tag = document.createElement("span");
      tag.className = "featured-tag";
      tag.textContent = localizeText(p.catTitle, true);
      media.appendChild(tag);
      card.appendChild(media);

      const body = document.createElement("div");
      body.className = "featured-body";

      const title = document.createElement("h3");
      title.className = "featured-name";
      title.textContent = localizeText(p.item.name);
      body.appendChild(title);

      const foot = document.createElement("div");
      foot.className = "card-footer";
      const price = document.createElement("span");
      price.className = "card-price";
      price.textContent = p.item.price;
      foot.appendChild(price);
      foot.appendChild(createActionSlot(p.item));
      body.appendChild(foot);

      card.appendChild(body);
      card.addEventListener("click", () => openItemModal(p.item));
      frag.appendChild(card);
    }

    els.featuredRail.appendChild(frag);
  }

  function scrollToMenuStart() {
    const controls = document.getElementById("controls");
    const menu = document.getElementById("menu-content");
    if (!controls || !menu) return;
    const topbarH = document.getElementById("topbar")?.offsetHeight || 60;
    const targetY = Math.max(0, menu.getBoundingClientRect().top + window.scrollY - topbarH - controls.offsetHeight - 8);
    if (window.scrollY > targetY + 12) {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }

  function renderMenu() {
    if (!state.data) return;
    renderFeaturedStrip();
    const allGroupCats = state.data.categories.filter((c) => {
      const grp = classifyCategory(c.title, c.group);
      return state.group === "all" || grp === state.group;
    });

    els.catRail.innerHTML = "";
    const railFrag = document.createDocumentFragment();
    let activePillEl = null;

    allGroupCats.forEach((cat, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.dataset.catId = cat.id;
      const isSelected = state.activeCategory
        ? state.activeCategory === cat.id
        : false;
      pill.className = "cat-pill" + (isSelected ? " is-active" : "");
      pill.setAttribute("aria-pressed", String(isSelected));
      pill.innerHTML = `<span class="cat-pill-name"></span><span class="cat-pill-count">${cat.items.length}</span>`;
      pill.querySelector(".cat-pill-name").textContent = localizeText(cat.title, true);
      pill.addEventListener("click", () => {
        const nextCat = state.activeCategory === cat.id ? null : cat.id;
        pushViewState({ category: nextCat, overlay: null });
        scrollToMenuStart();
      });
      if (isSelected) activePillEl = pill;
      railFrag.appendChild(pill);
    });
    els.catRail.appendChild(railFrag);

    if (activePillEl && state.activeCategory) {
      activePillEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    if (state.activeCategory) {
      const focused = state.categoriesById.get(state.activeCategory);
      els.activeCatBar.hidden = false;
      els.activeCatName.textContent = focused ? localizeText(focused.title, true) : "";
    } else {
      els.activeCatBar.hidden = true;
    }

    renderCategorySurfBar(allGroupCats);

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
      header.innerHTML = `<h2 class="section-title"></h2><span class="section-count">${cat.items.length} ${t("unitItem")}</span>`;
      const titleH2 = header.querySelector(".section-title");
      titleH2.textContent = localizeText(cat.title, true);
      if (/fıçı|draft\s*beer/i.test(cat.title)) {
        const hh = document.createElement("span");
        hh.className = "section-hh-badge";
        hh.textContent = t("happyHourBadge");
        titleH2.appendChild(hh);
      }
      section.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "items-grid";

      for (const item of cat.items) {
        const card = document.createElement("article");
        card.className = "menu-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        const locItemName = localizeText(item.name);
        card.setAttribute("aria-label", `${locItemName}, ${item.price}`);

        const info = document.createElement("div");
        info.className = "card-info";

        const titleEl = document.createElement("h3");
        titleEl.className = "card-title";
        titleEl.textContent = locItemName;
        info.appendChild(titleEl);

        if (item.description) {
          const parsed = parseDietaryMeta(item.description);
          if (parsed.text) {
            const descEl = document.createElement("p");
            descEl.className = "card-desc";
            descEl.textContent = parsed.text;
            info.appendChild(descEl);
          }
          if (parsed.kcal || parsed.allergens.length) {
            const badges = document.createElement("div");
            badges.className = "card-badges";
            if (parsed.kcal) {
              const kp = document.createElement("span");
              kp.className = "meta-pill meta-pill-kcal";
              kp.textContent = parsed.kcal;
              badges.appendChild(kp);
            }
            for (const al of parsed.allergens.slice(0, 3)) {
              const ap = document.createElement("span");
              ap.className = "meta-pill";
              ap.textContent = al;
              badges.appendChild(ap);
            }
            info.appendChild(badges);
          }
        }

        const footer = document.createElement("div");
        footer.className = "card-footer";
        const priceEl = document.createElement("span");
        priceEl.className = "card-price";
        priceEl.textContent = item.price;
        footer.appendChild(priceEl);
        footer.appendChild(createActionSlot(item));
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
            thumb.innerHTML = "";
            thumb.appendChild(buildThumbFallback());
          };
          thumb.appendChild(img);
        } else {
          thumb.appendChild(buildThumbFallback());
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
    setupScrollSpy();
  }

  /* ========================================================
     12. Event Listeners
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
    scrollToMenuStart();
  });

  els.activeCatBack.addEventListener("click", () => {
    goBackOrReset({ category: null });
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

  // Tray & Waiter Mode
  els.trayToggle.addEventListener("click", () => {
    if (els.trayDrawer.hidden) pushViewState({ overlay: "tray" });
    else goBackOrReset({ overlay: null });
  });
  els.floatingTrayBtn.addEventListener("click", () => pushViewState({ overlay: "tray" }));
  els.trayWaiterBtn.addEventListener("click", () => {
    if (Object.keys(state.tray).length) pushViewState({ overlay: "waiter" });
  });
  els.trayBackdrop.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.trayClose.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.trayClear.addEventListener("click", () => {
    state.tray = {};
    saveTray();
    renderTray();
    showToast(t("toastCleared"));
  });

  // About / Reviews
  els.aboutToggle.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.mapQuickBtn.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.footerAboutBtn.addEventListener("click", () => pushViewState({ overlay: "about" }));
  els.gxReadReviewsBtn.addEventListener("click", () => {
    pushViewState({ overlay: "about" });
    els.reviewsDetails.open = true;
    requestAnimationFrame(() => {
      els.reviewsDetails.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  els.aboutBackdrop.addEventListener("click", () => goBackOrReset({ overlay: null }));
  els.aboutClose.addEventListener("click", () => goBackOrReset({ overlay: null }));

  if (els.happyHourPill) {
    els.happyHourPill.addEventListener("click", () => {
      if (!state.data) return;
      const draftCat = state.data.categories.find((c) => /fıçı|draft\s*beer/i.test(c.title));
      if (draftCat) {
        pushViewState({ group: "bar", category: draftCat.id, overlay: null });
      } else {
        pushViewState({ group: "bar", category: null, overlay: null });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  els.wifiQuickBtn.addEventListener("click", copyWifiPassword);
  els.copyWifiBtn.addEventListener("click", copyWifiPassword);

  /* ========================================================
     13. Data Bootstrap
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
    } catch {}

    const staticRes = await fetch("data/menu.json");
    if (!staticRes.ok) throw new Error("Menu load failed");
    const json = await staticRes.json();
    return {
      ...json,
      settings: FALLBACK_SETTINGS,
      campaigns: FALLBACK_CAMPAIGNS,
    };
  }

  async function init() {
    applyLanguage();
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
      updateStatsLabel();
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
      els.loadingState.textContent = t("loadError");
      console.error(err);
    }
  }

  init();
})();
