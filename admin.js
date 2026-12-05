(function () {
  "use strict";

  const THEME_KEY = "quickestqr-theme";
  const THEME_LABELS = { light: "Açık", dark: "Koyu" };
  const GROUP_LABELS = {
    food: "Mutfak",
    drinks: "İçecekler",
    cocktails: "Kokteyller",
    bar: "Bar & Şarap",
  };

  const state = {
    categories: [],
    items: [],
    campaigns: [],
    settings: {},
    activeTab: "items",
    selectedCatIds: new Set(),
    pendingDeleteCats: [],
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    themeToggle: $("admin-theme-toggle"),
    themeLabel: $("admin-theme-label"),
    logoutBtn: $("logout-btn"),
    loginView: $("login-view"),
    loginForm: $("login-form"),
    loginUser: $("login-user"),
    loginPass: $("login-pass"),
    loginError: $("login-error"),
    loginStatusNote: $("login-status-note"),
    dashboardView: $("dashboard-view"),

    statItems: $("stat-items"),
    statCats: $("stat-cats"),
    statCamps: $("stat-camps"),

    adminTabs: $("admin-tabs"),
    itemSearch: $("admin-item-search"),
    catFilter: $("admin-cat-filter"),
    removeFilteredCat: $("remove-filtered-cat"),
    itemsList: $("admin-items-list"),
    eventsList: $("admin-events-list"),
    campaignsList: $("admin-campaigns-list"),
    categoriesList: $("admin-categories-list"),
    catSearch: $("admin-cat-search"),
    catGroupFilter: $("admin-cat-group-filter"),
    catStatusFilter: $("admin-cat-status-filter"),
    catBulkBar: $("cat-bulk-bar"),
    catBulkCount: $("cat-bulk-count"),
    catSelectAll: $("cat-select-all"),
    reviewsList: $("admin-reviews-list"),

    // Modals
    itemModal: $("item-editor-modal"),
    itemForm: $("item-editor-form"),
    bulkModal: $("bulk-price-modal"),
    bulkForm: $("bulk-price-form"),
    bulkPreview: $("bulk-preview"),
    campModal: $("campaign-editor-modal"),
    campForm: $("campaign-editor-form"),
    catModal: $("cat-editor-modal"),
    catForm: $("cat-editor-form"),
    catDeleteModal: $("cat-delete-modal"),
    catDeleteTitle: $("cat-delete-title"),
    catDeleteSummary: $("cat-delete-summary"),

    toast: $("toast"),
  };

  /* ---- Theme (Light / Dark only) ---- */
  function getTheme() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      if (v === "light" || v === "dark") return v;
    } catch {}
    if (document.documentElement.getAttribute("data-theme") === "dark") return "dark";
    if (document.documentElement.getAttribute("data-theme") === "light") return "light";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(mode) {
    const safeMode = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", safeMode);
    try {
      localStorage.setItem(THEME_KEY, safeMode);
    } catch {}
    els.themeLabel.textContent = THEME_LABELS[safeMode];
    els.themeToggle.setAttribute("aria-pressed", String(safeMode === "dark"));
  }

  els.themeToggle.addEventListener("click", () => {
    applyTheme(getTheme() === "dark" ? "light" : "dark");
  });
  applyTheme(getTheme());

  /* ---- Toast & API Helper ---- */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 401 && url !== "/api/v77/login") {
        showLoginView();
      }
      throw new Error(data.error || `İstek hatası (${res.status})`);
    }
    return data;
  }

  function normalizeText(s) {
    return String(s || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c");
  }

  /* ---- Direct Phone Image Upload (auto-resize + WebP/JPEG compression) ---- */
  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Dosya okunamadı"));
      reader.readAsDataURL(file);
    });
  }

  async function prepareImageDataUrl(file) {
    const MAX_DIM = 1200;
    try {
      let src = null;
      let w = 0;
      let h = 0;
      let shouldCloseBitmap = false;
      if (typeof createImageBitmap === "function") {
        src = await createImageBitmap(file);
        w = src.width;
        h = src.height;
        shouldCloseBitmap = true;
      } else {
        const rawUrl = await fileToDataUrl(file);
        src = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error("Görsel çözümlenemedi"));
          img.src = rawUrl;
        });
        w = src.naturalWidth || src.width;
        h = src.naturalHeight || src.height;
      }
      if (!w || !h) throw new Error("Geçersiz görsel boyutu");
      const scale = Math.min(1, MAX_DIM / Math.max(w, h));
      const tw = Math.max(1, Math.round(w * scale));
      const th = Math.max(1, Math.round(h * scale));
      const canvas = document.createElement("canvas");
      canvas.width = tw;
      canvas.height = th;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(src, 0, 0, tw, th);
      if (shouldCloseBitmap && typeof src.close === "function") src.close();

      let out = canvas.toDataURL("image/webp", 0.84);
      if (!out.startsWith("data:image/webp")) {
        out = canvas.toDataURL("image/jpeg", 0.86);
      }
      return out;
    } catch {
      // Fallback for already-valid PNG/JPEG/WebP files if canvas fails
      const rawUrl = await fileToDataUrl(file);
      if (/^data:image\/(png|jpeg|jpg|webp);base64,/.test(rawUrl)) {
        return rawUrl;
      }
      throw new Error("Bu görsel formatı desteklenmiyor. PNG, JPEG veya WebP seçin.");
    }
  }

  function setupImageUploader({ inputId, fileId, pickBtnId, clearBtnId, previewWrapId, previewImgId, statusId }) {
    const urlInput = $(inputId);
    const fileInput = $(fileId);
    const pickBtn = $(pickBtnId);
    const clearBtn = $(clearBtnId);
    const previewWrap = $(previewWrapId);
    const previewImg = $(previewImgId);
    const statusEl = $(statusId);

    const syncPreview = () => {
      const val = urlInput.value.trim();
      if (val) {
        previewImg.src = val;
        previewWrap.hidden = false;
      } else {
        previewImg.removeAttribute("src");
        previewWrap.hidden = true;
      }
    };

    previewImg.addEventListener("error", () => {
      if (!urlInput.value.trim()) previewWrap.hidden = true;
    });

    urlInput.addEventListener("input", syncPreview);

    clearBtn.addEventListener("click", () => {
      urlInput.value = "";
      fileInput.value = "";
      statusEl.textContent = "";
      syncPreview();
    });

    pickBtn.addEventListener("click", () => {
      fileInput.value = "";
      fileInput.click();
    });

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      pickBtn.disabled = true;
      statusEl.textContent = "Görsel optimize edilip yükleniyor...";
      try {
        const dataUrl = await prepareImageDataUrl(file);
        const res = await api("/api/v77/upload", {
          method: "POST",
          body: JSON.stringify({ dataUrl }),
        });
        urlInput.value = res.url;
        syncPreview();
        const kb = Math.max(1, Math.round((res.size || 0) / 1024));
        statusEl.textContent = `Yüklendi (${kb} KB) — Kaydet'e basın`;
        showToast("Görsel sunucuya yüklendi");
      } catch (err) {
        statusEl.textContent = "";
        showToast(err.message || "Görsel yüklenemedi");
      } finally {
        pickBtn.disabled = false;
        fileInput.value = "";
      }
    });

    return {
      syncPreview,
      clearStatus: () => {
        statusEl.textContent = "";
      },
    };
  }

  const itemImgUploader = setupImageUploader({
    inputId: "edit-item-img",
    fileId: "edit-item-img-file",
    pickBtnId: "edit-item-img-pick",
    clearBtnId: "edit-item-img-clear",
    previewWrapId: "edit-item-img-preview-wrap",
    previewImgId: "edit-item-img-preview",
    statusId: "edit-item-img-status",
  });

  const campImgUploader = setupImageUploader({
    inputId: "edit-camp-img",
    fileId: "edit-camp-img-file",
    pickBtnId: "edit-camp-img-pick",
    clearBtnId: "edit-camp-img-clear",
    previewWrapId: "edit-camp-img-preview-wrap",
    previewImgId: "edit-camp-img-preview",
    statusId: "edit-camp-img-status",
  });

  function showLoginView() {
    els.loginView.hidden = false;
    els.dashboardView.hidden = true;
    els.logoutBtn.hidden = true;
  }

  function showDashboardView() {
    els.loginView.hidden = true;
    els.dashboardView.hidden = false;
    els.logoutBtn.hidden = false;
  }

  /* ---- Auth ---- */
  els.loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.loginError.hidden = true;
    try {
      await api("/api/v77/login", {
        method: "POST",
        body: JSON.stringify({
          username: els.loginUser.value.trim(),
          password: els.loginPass.value,
        }),
      });
      els.loginPass.value = "";
      showDashboardView();
      await loadBootstrap();
      showToast("Giriş yapıldı");
    } catch (err) {
      els.loginError.textContent = err.message;
      els.loginError.hidden = false;
    }
  });

  els.logoutBtn.addEventListener("click", async () => {
    await api("/api/v77/logout", { method: "POST" }).catch(() => {});
    showLoginView();
    showToast("Çıkış yapıldı");
  });

  /* ---- Tabs ---- */
  els.adminTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".admin-tab");
    if (!btn) return;
    state.activeTab = btn.dataset.tab;
    els.adminTabs.querySelectorAll(".admin-tab").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    ["items", "events", "campaigns", "categories", "settings"].forEach((t) => {
      $(`tab-${t}`).hidden = t !== state.activeTab;
    });
  });

  /* ---- Bootstrap & Render ---- */
  async function loadBootstrap() {
    const data = await api("/api/v77/bootstrap");
    state.categories = data.categories || [];
    state.items = data.items || [];
    state.campaigns = data.campaigns || [];
    state.settings = data.settings || {};

    const validCatIds = new Set(state.categories.map((c) => c.id));
    for (const id of [...state.selectedCatIds]) {
      if (!validCatIds.has(id)) state.selectedCatIds.delete(id);
    }

    renderStats();
    populateCategorySelects();
    renderItems();
    renderCampaigns();
    renderCategories();
    renderSettingsForms();
  }

  function renderStats() {
    els.statItems.textContent = String(state.items.length);
    els.statCats.textContent = String(state.categories.length);
    els.statCamps.textContent = String(state.campaigns.filter((c) => c.is_active).length);
  }

  function populateCategorySelects() {
    const curFilter = els.catFilter.value;
    els.catFilter.innerHTML = '<option value="">Tüm Kategoriler</option>';
    $("bulk-cat").innerHTML = `<option value="">Tüm Menü (${state.items.length} ürün)</option>`;
    $("edit-item-cat").innerHTML = "";

    for (const c of state.categories) {
      const opt1 = document.createElement("option");
      opt1.value = String(c.id);
      opt1.textContent = c.title;
      els.catFilter.appendChild(opt1);

      const opt2 = opt1.cloneNode(true);
      $("bulk-cat").appendChild(opt2);

      const opt3 = opt1.cloneNode(true);
      $("edit-item-cat").appendChild(opt3);
    }
    const stillExists = state.categories.some((c) => String(c.id) === curFilter);
    els.catFilter.value = stillExists ? curFilter : "";
    syncFilteredCatAction();
  }

  function syncFilteredCatAction() {
    if (!els.removeFilteredCat) return;
    const catId = els.catFilter.value ? Number(els.catFilter.value) : null;
    const cat = catId ? state.categories.find((c) => c.id === catId) : null;
    els.removeFilteredCat.hidden = !cat;
    if (cat) {
      els.removeFilteredCat.title = `"${cat.title}" kategorisini gizle veya komple sil`;
    }
  }

  function categoryTitleById(id) {
    const found = state.categories.find((c) => c.id === id);
    return found ? found.title : "Kategori";
  }

  /* ---- Render Items (Inline Fast Price Editing) ---- */
  function renderItems() {
    const q = normalizeText(els.itemSearch.value.trim());
    const catId = els.catFilter.value ? Number(els.catFilter.value) : null;

    const filtered = state.items.filter((it) => {
      if (catId && it.category_id !== catId) return false;
      if (!q) return true;
      const catTitle = normalizeText(categoryTitleById(it.category_id));
      return (
        normalizeText(it.name).includes(q) ||
        normalizeText(it.description).includes(q) ||
        catTitle.includes(q)
      );
    });

    els.itemsList.innerHTML = "";
    if (!filtered.length) {
      els.itemsList.innerHTML = '<p class="admin-muted">Eşleşen ürün bulunamadı.</p>';
      return;
    }

    const frag = document.createDocumentFragment();
    for (const it of filtered.slice(0, 150)) {
      const row = document.createElement("article");
      row.className = "admin-row" + (it.is_available ? "" : " is-dimmed");

      row.innerHTML = `
        <div class="row-main">
          <div class="row-meta">
            <span></span>
            <span class="pill-badge ${it.is_available ? "" : "pill-muted"}">${it.is_available ? "Aktif" : "Tükendi / Gizli"}</span>
          </div>
          <h3 class="row-title"></h3>
          <p class="row-sub"></p>
        </div>
        <div class="row-controls">
          <div class="inline-price-group">
            <input type="number" class="inline-price-input" step="0.01" min="0" value="${Number(it.price_numeric).toFixed(2)}" aria-label="Fiyat (TL)">
            <button type="button" class="small-btn small-btn-accent" data-act="save-price">Kaydet</button>
          </div>
          <button type="button" class="small-btn" data-act="toggle-avail">${it.is_available ? "Tükendi Yap" : "Aktif Et"}</button>
          <button type="button" class="small-btn" data-act="edit">Düzenle</button>
          <button type="button" class="small-btn small-btn-danger" data-act="delete">Sil</button>
        </div>
      `;

      row.querySelector(".row-meta span").textContent = categoryTitleById(it.category_id);
      row.querySelector(".row-title").textContent = it.name;
      row.querySelector(".row-sub").textContent = it.description || "Açıklama yok";

      const priceInput = row.querySelector(".inline-price-input");
      const savePrice = async () => {
        const val = Number(priceInput.value);
        if (!Number.isFinite(val) || val < 0) return showToast("Geçerli bir fiyat girin");
        try {
          const updated = await api(`/api/v77/items/${it.id}`, {
            method: "PATCH",
            body: JSON.stringify({ price_numeric: val }),
          });
          it.price_numeric = updated.price_numeric;
          priceInput.value = Number(updated.price_numeric).toFixed(2);
          showToast(`${it.name}: ₺${Number(updated.price_numeric).toFixed(2)} kaydedildi`);
        } catch (err) {
          showToast(err.message);
        }
      };

      row.querySelector('[data-act="save-price"]').addEventListener("click", savePrice);
      priceInput.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          savePrice();
        }
      });

      row.querySelector('[data-act="toggle-avail"]').addEventListener("click", async () => {
        try {
          const updated = await api(`/api/v77/items/${it.id}`, {
            method: "PATCH",
            body: JSON.stringify({ is_available: !it.is_available }),
          });
          it.is_available = updated.is_available;
          renderItems();
          showToast(it.is_available ? "Ürün tekrar menüde aktif" : "Ürün tükendi olarak gizlendi");
        } catch (err) {
          showToast(err.message);
        }
      });

      row.querySelector('[data-act="edit"]').addEventListener("click", () => openItemModal(it));

      row.querySelector('[data-act="delete"]').addEventListener("click", async () => {
        if (!confirm(`"${it.name}" ürününü silmek istediğinize emin misiniz?`)) return;
        try {
          await api(`/api/v77/items/${it.id}`, { method: "DELETE" });
          state.items = state.items.filter((x) => x.id !== it.id);
          renderStats();
          renderItems();
          showToast("Ürün silindi");
        } catch (err) {
          showToast(err.message);
        }
      });

      frag.appendChild(row);
    }

    if (filtered.length > 150) {
      const note = document.createElement("p");
      note.className = "admin-hint";
      note.textContent = `İlk 150 sonuç gösteriliyor (toplam ${filtered.length}). Kategori seçerek veya arayarak daraltabilirsiniz.`;
      frag.appendChild(note);
    }
    els.itemsList.appendChild(frag);
  }

  els.itemSearch.addEventListener("input", renderItems);
  els.catFilter.addEventListener("change", () => {
    syncFilteredCatAction();
    renderItems();
  });
  els.removeFilteredCat.addEventListener("click", () => {
    const catId = Number(els.catFilter.value);
    const cat = state.categories.find((c) => c.id === catId);
    if (cat) openCatDeleteModal([cat]);
  });

  /* ---- Item Add/Edit Modal ---- */
  function openItemModal(item) {
    $("item-editor-title").textContent = item ? "Ürünü Düzenle" : "Yeni Ürün Ekle";
    $("edit-item-id").value = item ? String(item.id) : "";
    $("edit-item-name").value = item ? item.name : "";
    $("edit-item-cat").value = item
      ? String(item.category_id)
      : els.catFilter.value || (state.categories[0] ? String(state.categories[0].id) : "");
    $("edit-item-price").value = item ? Number(item.price_numeric).toFixed(2) : "";
    $("edit-item-desc").value = item ? item.description || "" : "";
    $("edit-item-img").value = item ? item.image_url || "" : "";
    itemImgUploader.clearStatus();
    itemImgUploader.syncPreview();
    $("edit-item-avail").checked = item ? Boolean(item.is_available) : true;
    els.itemModal.showModal();
  }

  $("open-new-item").addEventListener("click", () => openItemModal(null));
  $("item-editor-close").addEventListener("click", () => els.itemModal.close());
  $("item-editor-cancel").addEventListener("click", () => els.itemModal.close());

  els.itemForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = $("edit-item-id").value;
    const payload = {
      name: $("edit-item-name").value.trim(),
      category_id: Number($("edit-item-cat").value),
      price_numeric: Number($("edit-item-price").value),
      description: $("edit-item-desc").value.trim(),
      image_url: $("edit-item-img").value.trim(),
      is_available: $("edit-item-avail").checked,
    };
    try {
      if (id) {
        await api(`/api/v77/items/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
        showToast("Ürün güncellendi");
      } else {
        await api("/api/v77/items", { method: "POST", body: JSON.stringify(payload) });
        showToast("Yeni ürün eklendi");
      }
      els.itemModal.close();
      await loadBootstrap();
    } catch (err) {
      showToast(err.message);
    }
  });

  /* ---- Bulk Price Modal ---- */
  $("open-bulk-price").addEventListener("click", () => {
    els.bulkPreview.hidden = true;
    els.bulkPreview.innerHTML = "";
    els.bulkModal.showModal();
  });
  $("bulk-close").addEventListener("click", () => els.bulkModal.close());

  async function runBulkPrice(dryRun) {
    const payload = {
      categoryId: $("bulk-cat").value ? Number($("bulk-cat").value) : null,
      percent: Number($("bulk-percent").value),
      roundTo: Number($("bulk-round").value),
      dryRun,
    };
    const res = await api("/api/v77/items/bulk-price", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (dryRun) {
      els.bulkPreview.hidden = false;
      els.bulkPreview.innerHTML = `<strong>${res.affectedCount} ürün etkilenecek (örnek):</strong>`;
      for (const s of res.sample || []) {
        const line = document.createElement("div");
        line.textContent = `${s.name}: ₺${s.oldPrice.toFixed(2)} → ₺${s.newPrice.toFixed(2)}`;
        els.bulkPreview.appendChild(line);
      }
    } else {
      els.bulkModal.close();
      await loadBootstrap();
      showToast(`${res.affectedCount} ürünün fiyatı güncellendi`);
    }
  }

  $("bulk-preview-btn").addEventListener("click", () => {
    runBulkPrice(true).catch((err) => showToast(err.message));
  });

  els.bulkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!confirm("Seçili ürünlerin fiyatlarını topluca güncellemek istediğinize emin misiniz?")) return;
    runBulkPrice(false).catch((err) => showToast(err.message));
  });

  /* ---- Events & Campaigns (Pop-ups) ---- */
  function renderPromoList(container, list, emptyMsg) {
    container.innerHTML = "";
    if (!list.length) {
      container.innerHTML = `<p class="admin-muted">${emptyMsg}</p>`;
      return;
    }

    for (const c of list) {
      const row = document.createElement("article");
      row.className = "admin-row" + (c.is_active ? "" : " is-dimmed");
      row.innerHTML = `
        <div class="row-main">
          <div class="row-meta">
            <span class="pill-badge"></span>
            <span class="pill-badge pill-muted" data-date-slot hidden></span>
            <span class="pill-badge ${c.is_active ? "" : "pill-muted"}">${c.is_active ? "Aktif" : "Pasif"}</span>
            <span class="pill-badge ${c.show_popup ? "" : "pill-muted"}">${c.show_popup ? "Açılış Pop-up Açık" : "Pop-up Kapalı"}</span>
          </div>
          <h3 class="row-title"></h3>
          <p class="row-sub"></p>
        </div>
        <div class="row-controls">
          <button type="button" class="small-btn" data-act="toggle-active">${c.is_active ? "Pasif Yap" : "Aktif Et"}</button>
          <button type="button" class="small-btn" data-act="toggle-popup">${c.show_popup ? "Pop-up Kapat" : "Pop-up Aç"}</button>
          <button type="button" class="small-btn" data-act="edit">Düzenle</button>
          <button type="button" class="small-btn small-btn-danger" data-act="delete">Sil</button>
        </div>
      `;
      row.querySelector(".row-meta .pill-badge").textContent =
        c.badge || (c.kind === "event" ? "Etkinlik" : "Kampanya");
      const dateSlot = row.querySelector("[data-date-slot]");
      if (c.event_date) {
        dateSlot.hidden = false;
        dateSlot.textContent = c.event_date;
      }
      row.querySelector(".row-title").textContent = c.title;
      row.querySelector(".row-sub").textContent = c.subtitle || c.body || "";

      row.querySelector('[data-act="toggle-active"]').addEventListener("click", async () => {
        try {
          await api(`/api/v77/campaigns/${c.id}`, {
            method: "PATCH",
            body: JSON.stringify({ is_active: !c.is_active }),
          });
          await loadBootstrap();
          showToast("Durum güncellendi");
        } catch (err) {
          showToast(err.message);
        }
      });

      row.querySelector('[data-act="toggle-popup"]').addEventListener("click", async () => {
        try {
          await api(`/api/v77/campaigns/${c.id}`, {
            method: "PATCH",
            body: JSON.stringify({ show_popup: !c.show_popup }),
          });
          await loadBootstrap();
          showToast("Pop-up ayarı güncellendi");
        } catch (err) {
          showToast(err.message);
        }
      });

      row.querySelector('[data-act="edit"]').addEventListener("click", () => openCampModal(c, c.kind || "campaign"));

      row.querySelector('[data-act="delete"]').addEventListener("click", async () => {
        if (!confirm(`"${c.title}" kaydını silmek istiyor musunuz?`)) return;
        try {
          await api(`/api/v77/campaigns/${c.id}`, { method: "DELETE" });
          await loadBootstrap();
          showToast("Silindi");
        } catch (err) {
          showToast(err.message);
        }
      });

      container.appendChild(row);
    }
  }

  function renderCampaigns() {
    const events = state.campaigns.filter((c) => c.kind === "event");
    const campaigns = state.campaigns.filter((c) => c.kind !== "event");
    renderPromoList(
      els.eventsList,
      events,
      "Henüz etkinlik eklenmemiş. Maç, derbi veya canlı müzik günleri için '+ Yeni Etkinlik' ile pop-up oluşturabilirsiniz."
    );
    renderPromoList(els.campaignsList, campaigns, "Henüz kampanya eklenmemiş.");
  }

  function populateCampTargetOptions(selectedItemId = "", filterQuery = "") {
    const catGroup = $("camp-target-cats");
    if (catGroup) {
      catGroup.innerHTML = "";
      for (const c of state.categories) {
        const opt = document.createElement("option");
        opt.value = `cat:${c.slug}`;
        opt.textContent = c.title;
        catGroup.appendChild(opt);
      }
    }

    const itemSel = $("edit-camp-item-id");
    if (!itemSel) return;
    const q = (filterQuery || "").toLocaleLowerCase("tr-TR").trim();
    const catTitleById = new Map(state.categories.map((c) => [c.id, c.title]));
    itemSel.innerHTML = "";

    const matches = state.items.filter((it) => {
      if (selectedItemId && String(it.id) === String(selectedItemId)) return true;
      if (!q) return true;
      const catTitle = (catTitleById.get(it.category_id) || "").toLocaleLowerCase("tr-TR");
      return (it.name || "").toLocaleLowerCase("tr-TR").includes(q) || catTitle.includes(q);
    });

    if (!matches.length) {
      const empty = document.createElement("option");
      empty.value = "";
      empty.textContent = "Eşleşen ürün bulunamadı";
      itemSel.appendChild(empty);
      return;
    }

    for (const it of matches) {
      const opt = document.createElement("option");
      opt.value = String(it.id);
      const catTitle = catTitleById.get(it.category_id) || "";
      const priceTxt = `₺${Number(it.price_numeric || 0).toFixed(2)}`;
      opt.textContent = `${it.name}${catTitle ? ` — ${catTitle}` : ""} (${priceTxt})`;
      itemSel.appendChild(opt);
    }
    if (selectedItemId) {
      itemSel.value = String(selectedItemId);
    }
  }

  function syncCampItemPickerVisibility() {
    const picker = $("camp-item-picker");
    if (!picker) return;
    picker.hidden = $("edit-camp-cta-target").value !== "item";
  }

  $("edit-camp-cta-target").addEventListener("change", () => {
    syncCampItemPickerVisibility();
    if ($("edit-camp-cta-target").value === "item" && !$("edit-camp-item-id").options.length) {
      populateCampTargetOptions();
    }
  });

  $("edit-camp-item-search").addEventListener("input", () => {
    const curSelected = $("edit-camp-item-id").value;
    populateCampTargetOptions(curSelected, $("edit-camp-item-search").value);
  });

  function openCampModal(camp, defaultKind = "campaign") {
    const kind = camp ? camp.kind || "campaign" : defaultKind;
    $("camp-editor-title").textContent = camp
      ? kind === "event"
        ? "Etkinliği Düzenle"
        : "Kampanyayı Düzenle"
      : kind === "event"
        ? "Yeni Etkinlik Pop-up"
        : "Yeni Kampanya Pop-up";
    $("edit-camp-id").value = camp ? String(camp.id) : "";
    $("edit-camp-kind").value = kind;
    $("edit-camp-date").value = camp ? camp.event_date || "" : "";
    $("edit-camp-badge").value = camp ? camp.badge || (kind === "event" ? "Etkinlik" : "Kampanya") : kind === "event" ? "Etkinlik" : "Kampanya";
    $("edit-camp-order").value = camp ? String(camp.sort_order ?? 0) : "0";
    $("edit-camp-title").value = camp ? camp.title || "" : "";
    $("edit-camp-subtitle").value = camp ? camp.subtitle || "" : "";
    $("edit-camp-body").value = camp ? camp.body || "" : "";
    $("edit-camp-img").value = camp ? camp.image_url || "" : "";
    campImgUploader.clearStatus();
    campImgUploader.syncPreview();
    $("edit-camp-cta-label").value = camp ? camp.cta_label || "" : "";

    const rawTarget = camp ? String(camp.cta_target || "") : "";
    const isItemTarget = rawTarget.startsWith("item:");
    const selectedItemId = isItemTarget ? rawTarget.slice(5) : "";
    $("edit-camp-item-search").value = "";
    populateCampTargetOptions(selectedItemId, "");
    $("edit-camp-cta-target").value = isItemTarget ? "item" : rawTarget;
    syncCampItemPickerVisibility();

    $("edit-camp-active").checked = camp ? Boolean(camp.is_active) : true;
    $("edit-camp-popup").checked = camp ? Boolean(camp.show_popup) : true;
    els.campModal.showModal();
  }

  $("open-new-event").addEventListener("click", () => openCampModal(null, "event"));
  $("open-new-campaign").addEventListener("click", () => openCampModal(null, "campaign"));
  $("camp-editor-close").addEventListener("click", () => els.campModal.close());
  $("camp-editor-cancel").addEventListener("click", () => els.campModal.close());

  els.campForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = $("edit-camp-id").value;
    const targetMode = $("edit-camp-cta-target").value;
    let ctaTarget = targetMode;
    if (targetMode === "item") {
      const pickedId = $("edit-camp-item-id").value;
      if (!pickedId) {
        showToast("Lütfen hedef ürün seçin");
        return;
      }
      ctaTarget = `item:${pickedId}`;
    }
    const payload = {
      kind: $("edit-camp-kind").value === "event" ? "event" : "campaign",
      event_date: $("edit-camp-date").value.trim(),
      badge: $("edit-camp-badge").value.trim(),
      sort_order: Number($("edit-camp-order").value) || 0,
      title: $("edit-camp-title").value.trim(),
      subtitle: $("edit-camp-subtitle").value.trim(),
      body: $("edit-camp-body").value.trim(),
      image_url: $("edit-camp-img").value.trim(),
      cta_label: $("edit-camp-cta-label").value.trim(),
      cta_target: ctaTarget,
      is_active: $("edit-camp-active").checked,
      show_popup: $("edit-camp-popup").checked,
    };
    try {
      if (id) {
        await api(`/api/v77/campaigns/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
        showToast("Güncellendi");
      } else {
        await api("/api/v77/campaigns", { method: "POST", body: JSON.stringify(payload) });
        showToast(payload.kind === "event" ? "Yeni etkinlik eklendi" : "Yeni kampanya eklendi");
      }
      els.campModal.close();
      await loadBootstrap();
    } catch (err) {
      showToast(err.message);
    }
  });

  /* ---- Categories ---- */
  function getCategoryItemCounts() {
    const counts = new Map();
    for (const it of state.items) counts.set(it.category_id, (counts.get(it.category_id) || 0) + 1);
    return counts;
  }

  function getFilteredCategories() {
    const q = normalizeText((els.catSearch?.value || "").trim());
    const group = els.catGroupFilter?.value || "";
    const status = els.catStatusFilter?.value || "";
    return state.categories.filter((c) => {
      if (group && c.group_key !== group) return false;
      if (status === "active" && !c.is_active) return false;
      if (status === "hidden" && c.is_active) return false;
      if (!q) return true;
      return normalizeText(c.title).includes(q) || normalizeText(GROUP_LABELS[c.group_key] || "").includes(q);
    });
  }

  function updateCatBulkBar(filteredCats, counts) {
    const selectedCount = state.selectedCatIds.size;
    els.catBulkBar.hidden = selectedCount === 0;
    if (selectedCount > 0) {
      let totalItems = 0;
      for (const id of state.selectedCatIds) totalItems += counts.get(id) || 0;
      els.catBulkCount.textContent = `${selectedCount} kategori seçildi (${totalItems} ürün)`;
    }
    const allVisibleSelected =
      filteredCats.length > 0 && filteredCats.every((c) => state.selectedCatIds.has(c.id));
    els.catSelectAll.checked = allVisibleSelected;
  }

  function renderCategories() {
    els.categoriesList.innerHTML = "";
    const counts = getCategoryItemCounts();
    const filtered = getFilteredCategories();
    updateCatBulkBar(filtered, counts);

    if (!filtered.length) {
      els.categoriesList.innerHTML = '<p class="admin-muted">Eşleşen kategori bulunamadı.</p>';
      return;
    }

    const frag = document.createDocumentFragment();
    for (const c of filtered) {
      const itemCount = counts.get(c.id) || 0;
      const row = document.createElement("article");
      row.className = "admin-row" + (c.is_active ? "" : " is-dimmed");
      row.innerHTML = `
        <div class="cat-row-check-wrap">
          <input type="checkbox" class="cat-select-check" aria-label="Kategoriyi seç">
          <div class="row-main">
            <div class="row-meta">
              <span class="pill-badge">${GROUP_LABELS[c.group_key] || c.group_key}</span>
              <span class="pill-badge ${c.is_active ? "" : "pill-muted"}">${c.is_active ? "Görünür" : "Gizli"}</span>
              <span>Sıra: ${c.sort_order}</span>
              <span>${itemCount} ürün</span>
            </div>
            <h3 class="row-title"></h3>
          </div>
        </div>
        <div class="row-controls">
          <button type="button" class="small-btn" data-act="toggle-active">${c.is_active ? "Gizle" : "Göster"}</button>
          <button type="button" class="small-btn" data-act="edit">Düzenle</button>
          <button type="button" class="small-btn small-btn-danger" data-act="delete">Kaldır / Sil</button>
        </div>
      `;
      row.querySelector(".row-title").textContent = c.title;

      const check = row.querySelector(".cat-select-check");
      check.checked = state.selectedCatIds.has(c.id);
      check.addEventListener("change", () => {
        if (check.checked) state.selectedCatIds.add(c.id);
        else state.selectedCatIds.delete(c.id);
        updateCatBulkBar(filtered, counts);
      });

      row.querySelector('[data-act="toggle-active"]').addEventListener("click", async () => {
        try {
          await api(`/api/v77/categories/${c.id}`, {
            method: "PATCH",
            body: JSON.stringify({ is_active: !c.is_active }),
          });
          await loadBootstrap();
          showToast(c.is_active ? `"${c.title}" menüden gizlendi` : `"${c.title}" tekrar görünür yapıldı`);
        } catch (err) {
          showToast(err.message);
        }
      });

      row.querySelector('[data-act="edit"]').addEventListener("click", () => openCatModal(c));
      row.querySelector('[data-act="delete"]').addEventListener("click", () => openCatDeleteModal([c]));
      frag.appendChild(row);
    }
    els.categoriesList.appendChild(frag);
  }

  function openCatDeleteModal(cats) {
    if (!cats.length) return;
    state.pendingDeleteCats = cats;
    const counts = getCategoryItemCounts();
    let totalItems = 0;
    els.catDeleteSummary.innerHTML = "";
    for (const c of cats) {
      const cnt = counts.get(c.id) || 0;
      totalItems += cnt;
      const line = document.createElement("div");
      line.textContent = `• ${c.title} (${cnt} ürün)`;
      els.catDeleteSummary.appendChild(line);
    }
    const totalLine = document.createElement("strong");
    totalLine.textContent = `Toplam: ${cats.length} kategori · ${totalItems} ürün`;
    els.catDeleteSummary.appendChild(totalLine);

    els.catDeleteTitle.textContent =
      cats.length === 1 ? "Kategoriyi Kaldır" : `${cats.length} Kategoriyi Kaldır`;
    const anyActive = cats.some((c) => c.is_active);
    $("cat-delete-hide-btn").hidden = !anyActive;
    els.catDeleteModal.showModal();
  }

  async function runCategoryBulkAction(action, ids) {
    if (!ids.length) return;
    const res = await api("/api/v77/categories/bulk", {
      method: "POST",
      body: JSON.stringify({ action, ids }),
    });
    if (action === "delete") {
      for (const id of ids) state.selectedCatIds.delete(id);
    }
    await loadBootstrap();
    if (action === "delete") {
      showToast(`${res.affectedCount} kategori ve ${res.deletedItemsCount || 0} ürün kalıcı olarak silindi`);
    } else if (action === "hide") {
      showToast(`${res.affectedCount} kategori menüden gizlendi`);
    } else {
      showToast(`${res.affectedCount} kategori tekrar görünür yapıldı`);
    }
  }

  els.catSearch.addEventListener("input", renderCategories);
  els.catGroupFilter.addEventListener("change", renderCategories);
  els.catStatusFilter.addEventListener("change", renderCategories);

  els.catSelectAll.addEventListener("change", () => {
    const filtered = getFilteredCategories();
    if (els.catSelectAll.checked) {
      for (const c of filtered) state.selectedCatIds.add(c.id);
    } else {
      for (const c of filtered) state.selectedCatIds.delete(c.id);
    }
    renderCategories();
  });

  $("cat-bulk-hide").addEventListener("click", () => {
    runCategoryBulkAction("hide", [...state.selectedCatIds]).catch((err) => showToast(err.message));
  });
  $("cat-bulk-show").addEventListener("click", () => {
    runCategoryBulkAction("show", [...state.selectedCatIds]).catch((err) => showToast(err.message));
  });
  $("cat-bulk-delete").addEventListener("click", () => {
    const selectedCats = state.categories.filter((c) => state.selectedCatIds.has(c.id));
    if (selectedCats.length) openCatDeleteModal(selectedCats);
  });
  $("cat-bulk-clear").addEventListener("click", () => {
    state.selectedCatIds.clear();
    renderCategories();
  });

  $("cat-delete-close").addEventListener("click", () => els.catDeleteModal.close());
  $("cat-delete-cancel").addEventListener("click", () => els.catDeleteModal.close());
  $("cat-delete-hide-btn").addEventListener("click", async () => {
    const ids = state.pendingDeleteCats.map((c) => c.id);
    els.catDeleteModal.close();
    try {
      await runCategoryBulkAction("hide", ids);
    } catch (err) {
      showToast(err.message);
    }
  });
  $("cat-delete-confirm-btn").addEventListener("click", async () => {
    const ids = state.pendingDeleteCats.map((c) => c.id);
    els.catDeleteModal.close();
    try {
      await runCategoryBulkAction("delete", ids);
    } catch (err) {
      showToast(err.message);
    }
  });

  function openCatModal(cat) {
    $("cat-editor-title").textContent = cat ? "Kategoriyi Düzenle" : "Yeni Kategori Ekle";
    $("edit-cat-id").value = cat ? String(cat.id) : "";
    $("edit-cat-title").value = cat ? cat.title : "";
    $("edit-cat-group").value = cat ? cat.group_key : "food";
    $("edit-cat-order").value = cat ? String(cat.sort_order ?? 0) : String(state.categories.length);
    $("edit-cat-active").checked = cat ? Boolean(cat.is_active) : true;
    els.catModal.showModal();
  }

  $("open-new-category").addEventListener("click", () => openCatModal(null));
  $("cat-editor-close").addEventListener("click", () => els.catModal.close());
  $("cat-editor-cancel").addEventListener("click", () => els.catModal.close());

  els.catForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = $("edit-cat-id").value;
    const payload = {
      title: $("edit-cat-title").value.trim(),
      group_key: $("edit-cat-group").value,
      sort_order: Number($("edit-cat-order").value) || 0,
      is_active: $("edit-cat-active").checked,
    };
    try {
      if (id) {
        await api(`/api/v77/categories/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
        showToast("Kategori güncellendi");
      } else {
        await api("/api/v77/categories", { method: "POST", body: JSON.stringify(payload) });
        showToast("Kategori eklendi");
      }
      els.catModal.close();
      await loadBootstrap();
    } catch (err) {
      showToast(err.message);
    }
  });

  /* ---- Settings (Wi-Fi, Venue, About, Google Reviews) ---- */
  function renderSettingsForms() {
    const wifi = state.settings.wifi || {};
    $("set-wifi-ssid").value = wifi.ssid || "ChopsBJK";
    $("set-wifi-pass").value = wifi.password || "Chops2009";
    $("set-wifi-note").value = wifi.note || "";

    const venue = state.settings.venue || {};
    $("set-venue-name").value = venue.name || "";
    $("set-venue-sub").value = venue.subtitle || "";
    $("set-venue-address").value = venue.address || "";
    $("set-venue-phone").value = venue.phone || "";
    $("set-venue-hours").value = venue.hours || "";
    $("set-venue-hours-en").value = venue.hoursEn || "";
    $("set-venue-maps-url").value = venue.mapsUrl || "";
    $("set-venue-maps-embed").value = venue.mapsEmbedUrl || "";

    const payments = state.settings.payments || {};
    $("set-pay-methods").value = (payments.methods || []).join("\n");
    $("set-pay-note").value = payments.note || "";

    const about = state.settings.about || {};
    $("set-about-title").value = about.title || "";
    $("set-about-desc").value = about.description || "";
    $("set-about-highlights").value = (about.highlights || []).join("\n");

    const reviews = state.settings.reviews || { rating: 4.2, googleUrl: "", items: [] };
    $("set-rev-rating").value = reviews.rating ?? 4.2;
    $("set-rev-url").value = reviews.googleUrl || "";
    $("set-rev-tripadvisor").value = reviews.tripadvisorUrl || "";
    $("set-rev-eksi").value = reviews.eksiUrl || "";
    renderReviewsList(reviews.items || []);
  }

  function renderReviewsList(items) {
    els.reviewsList.innerHTML = "";
    if (!items.length) {
      els.reviewsList.innerHTML = '<p class="admin-muted">Kayıtlı yorum yok.</p>';
      return;
    }
    items.forEach((r, idx) => {
      const row = document.createElement("div");
      row.className = "admin-row";
      row.innerHTML = `
        <div class="row-main">
          <div class="row-meta"><strong></strong> <span>${"★".repeat(Math.round(r.rating || 5))}</span></div>
          <p class="row-sub"></p>
        </div>
        <div class="row-controls">
          <button type="button" class="small-btn small-btn-danger" data-act="del">Sil</button>
        </div>
      `;
      row.querySelector("strong").textContent = r.author || "Misafir";
      row.querySelector(".row-sub").textContent = r.text || "";
      row.querySelector('[data-act="del"]').addEventListener("click", async () => {
        try {
          const reviews = { ...(state.settings.reviews || {}), items: items.filter((_, i) => i !== idx) };
          await api("/api/v77/settings/reviews", { method: "PUT", body: JSON.stringify(reviews) });
          state.settings.reviews = reviews;
          renderReviewsList(reviews.items);
          showToast("Yorum silindi");
        } catch (err) {
          showToast(err.message);
        }
      });
      els.reviewsList.appendChild(row);
    });
  }

  $("form-wifi").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const wifi = {
        ssid: $("set-wifi-ssid").value.trim(),
        password: $("set-wifi-pass").value.trim(),
        note: $("set-wifi-note").value.trim(),
      };
      await api("/api/v77/settings/wifi", { method: "PUT", body: JSON.stringify(wifi) });
      state.settings.wifi = wifi;
      showToast("Wi-Fi bilgileri kaydedildi");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("form-payments").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const payments = {
        methods: $("set-pay-methods")
          .value.split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        note: $("set-pay-note").value.trim(),
      };
      await api("/api/v77/settings/payments", { method: "PUT", body: JSON.stringify(payments) });
      state.settings.payments = payments;
      showToast("Ödeme seçenekleri kaydedildi");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("form-venue").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const venue = {
        ...(state.settings.venue || {}),
        name: $("set-venue-name").value.trim(),
        subtitle: $("set-venue-sub").value.trim(),
        address: $("set-venue-address").value.trim(),
        phone: $("set-venue-phone").value.trim(),
        hours: $("set-venue-hours").value.trim(),
        hoursEn: $("set-venue-hours-en").value.trim(),
        mapsUrl: $("set-venue-maps-url").value.trim(),
        mapsEmbedUrl: $("set-venue-maps-embed").value.trim(),
      };
      await api("/api/v77/settings/venue", { method: "PUT", body: JSON.stringify(venue) });
      state.settings.venue = venue;
      showToast("Mekan ve harita bilgileri kaydedildi");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("form-about").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const about = {
        title: $("set-about-title").value.trim(),
        description: $("set-about-desc").value.trim(),
        highlights: $("set-about-highlights")
          .value.split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      await api("/api/v77/settings/about", { method: "PUT", body: JSON.stringify(about) });
      state.settings.about = about;
      showToast("Hakkımızda bilgisi kaydedildi");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("form-reviews-meta").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const reviews = {
        ...(state.settings.reviews || { items: [] }),
        rating: Number($("set-rev-rating").value) || 4.2,
        googleUrl: $("set-rev-url").value.trim(),
        tripadvisorUrl: $("set-rev-tripadvisor").value.trim(),
        eksiUrl: $("set-rev-eksi").value.trim(),
      };
      await api("/api/v77/settings/reviews", { method: "PUT", body: JSON.stringify(reviews) });
      state.settings.reviews = reviews;
      showToast("Puan ve platform linkleri kaydedildi");
    } catch (err) {
      showToast(err.message);
    }
  });

  $("form-add-review").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const current = state.settings.reviews || { rating: 4.2, googleUrl: "", items: [] };
      const nextItem = {
        id: "rev-" + Date.now(),
        author: $("new-rev-author").value.trim(),
        rating: Number($("new-rev-stars").value) || 5,
        date: "Google Yorumu",
        text: $("new-rev-text").value.trim(),
      };
      const reviews = { ...current, items: [nextItem, ...(current.items || [])] };
      await api("/api/v77/settings/reviews", { method: "PUT", body: JSON.stringify(reviews) });
      state.settings.reviews = reviews;
      $("new-rev-author").value = "";
      $("new-rev-text").value = "";
      renderReviewsList(reviews.items);
      showToast("Google yorumu eklendi");
    } catch (err) {
      showToast(err.message);
    }
  });

  /* ---- Init ---- */
  async function init() {
    try {
      const me = await api("/api/v77/me");
      if (!me.configured) {
        els.loginStatusNote.textContent =
          "Sunucuda ADMIN_PASSWORD_HASH ve SESSION_SECRET henüz ayarlanmamış (.env dosyasını yapılandırın).";
      }
      if (me.authenticated) {
        showDashboardView();
        await loadBootstrap();
      } else {
        showLoginView();
      }
    } catch {
      els.loginStatusNote.textContent =
        "Admin paneli PostgreSQL backend sunucusuna bağlanamadı (statik önizleme modundasınız).";
      showLoginView();
    }
  }

  init();
})();
