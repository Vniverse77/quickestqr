import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildSessionCookie,
  checkRateLimit,
  clearFailedLogin,
  createSessionToken,
  getAdminSession,
  isAuthConfigured,
  recordFailedLogin,
  verifyCredentials,
} from "./auth.js";
import { initDatabase, pool } from "./db.js";
import { classifyCategory, formatPriceTRY, slugify } from "./defaults.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const UPLOADS_DIR = path.join(ROOT_DIR, "assets", "uploads");
const PORT = Number(process.env.APP_PORT || process.env.PORT || 8795);
const HOST = process.env.HOST || "0.0.0.0";

fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const ALLOWED_STATIC_FILES = new Map([
  ["/", { file: "index.html", mime: "text/html; charset=utf-8" }],
  ["/index.html", { file: "index.html", mime: "text/html; charset=utf-8" }],
  ["/v77", { file: "admin.html", mime: "text/html; charset=utf-8" }],
  ["/v77/", { file: "admin.html", mime: "text/html; charset=utf-8" }],
  ["/styles.css", { file: "styles.css", mime: "text/css; charset=utf-8" }],
  ["/admin.css", { file: "admin.css", mime: "text/css; charset=utf-8" }],
  ["/app.js", { file: "app.js", mime: "application/javascript; charset=utf-8" }],
  ["/admin.js", { file: "admin.js", mime: "application/javascript; charset=utf-8" }],
  ["/data/menu.json", { file: "data/menu.json", mime: "application/json; charset=utf-8" }],
  ["/assets/chops-logo.png", { file: "assets/chops-logo.png", mime: "image/png" }],
  ["/assets/chops-logo-white.png", { file: "assets/chops-logo-white.png", mime: "image/png" }],
  ["/assets/chops-logo-full.png", { file: "assets/chops-logo-full.png", mime: "image/png" }],
  ["/assets/chops-wordmark.png", { file: "assets/chops-wordmark.png", mime: "image/png" }],
  ["/assets/chops-wordmark-white.png", { file: "assets/chops-wordmark-white.png", mime: "image/png" }],
  ["/assets/chops-c-mark.png", { file: "assets/chops-c-mark.png", mime: "image/png" }],
  ["/assets/chops-c-badge.png", { file: "assets/chops-c-badge.png", mime: "image/png" }],
  ["/assets/favicon-32.png", { file: "assets/favicon-32.png", mime: "image/png" }],
  ["/assets/favicon-192.png", { file: "assets/favicon-192.png", mime: "image/png" }],
  ["/assets/apple-touch-icon.png", { file: "assets/apple-touch-icon.png", mime: "image/png" }],
  ["/robots.txt", { file: "robots.txt", mime: "text/plain; charset=utf-8" }],
  ["/sitemap.xml", { file: "sitemap.xml", mime: "application/xml; charset=utf-8" }],
]);

const MENU_MEDIA_MIME = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

function detectImageExt(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "png";
  }
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

function sendJson(res, status, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  res.end(payload);
}

function getClientIp(req) {
  const fwd = req.headers["cf-connecting-ip"] || req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

async function readJsonBody(req, maxBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error("Payload too large"), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error("Invalid JSON body"), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function toSafeNumber(val, fallback = 0) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function applyRounding(value, roundTo) {
  const r = Number(roundTo);
  if (!Number.isFinite(r) || r <= 0) {
    return Math.round(value * 100) / 100;
  }
  return Math.max(0, Math.round(value / r) * r);
}

async function fetchSettingsMap() {
  const { rows } = await pool.query("SELECT key, value FROM site_settings");
  const out = {};
  for (const r of rows) out[r.key] = r.value;
  return out;
}

async function fetchPublicPayload() {
  const [catsRes, itemsRes, campsRes, settings] = await Promise.all([
    pool.query(
      `SELECT id, slug, title, group_key, sort_order
       FROM categories
       WHERE is_active = TRUE
       ORDER BY sort_order ASC, id ASC`
    ),
    pool.query(
      `SELECT id, category_id, name, description, price_numeric, image_url, sort_order
       FROM items
       WHERE is_available = TRUE
       ORDER BY sort_order ASC, id ASC`
    ),
    pool.query(
      `SELECT id, kind, event_date, title, subtitle, body, badge, image_url, cta_label, cta_target, show_popup, starts_at, ends_at, sort_order
       FROM campaigns
       WHERE is_active = TRUE
         AND (starts_at IS NULL OR starts_at <= NOW())
         AND (ends_at IS NULL OR ends_at >= NOW())
       ORDER BY (CASE WHEN kind = 'event' THEN 0 ELSE 1 END) ASC, sort_order ASC, id DESC`
    ),
    fetchSettingsMap(),
  ]);

  const itemsByCat = new Map();
  for (const it of itemsRes.rows) {
    const priceNum = Number(it.price_numeric);
    const formatted = {
      id: String(it.id),
      dbId: it.id,
      categoryId: it.category_id,
      name: it.name,
      description: it.description,
      price: formatPriceTRY(priceNum),
      priceNum,
      image: it.image_url,
    };
    if (!itemsByCat.has(it.category_id)) itemsByCat.set(it.category_id, []);
    itemsByCat.get(it.category_id).push(formatted);
  }

  const categories = catsRes.rows
    .map((c) => ({
      id: c.slug,
      dbId: c.id,
      title: c.title,
      group: c.group_key,
      sortOrder: c.sort_order,
      items: itemsByCat.get(c.id) || [],
    }))
    .filter((c) => c.items.length > 0);

  const totalItems = categories.reduce((acc, c) => acc + c.items.length, 0);

  return {
    restaurant: settings.venue || {},
    settings,
    campaigns: campsRes.rows,
    stats: {
      categories: categories.length,
      items: totalItems,
    },
    categories,
  };
}

async function fetchAdminBootstrap() {
  const [catsRes, itemsRes, campsRes, settings] = await Promise.all([
    pool.query(
      `SELECT id, slug, title, group_key, sort_order, is_active, updated_at
       FROM categories
       ORDER BY sort_order ASC, id ASC`
    ),
    pool.query(
      `SELECT id, category_id, name, description, price_numeric, image_url, is_available, sort_order, updated_at
       FROM items
       ORDER BY category_id ASC, sort_order ASC, id ASC`
    ),
    pool.query(
      `SELECT id, kind, event_date, title, subtitle, body, badge, image_url, cta_label, cta_target, is_active, show_popup, starts_at, ends_at, sort_order, updated_at
       FROM campaigns
       ORDER BY (CASE WHEN kind = 'event' THEN 0 ELSE 1 END) ASC, sort_order ASC, id DESC`
    ),
    fetchSettingsMap(),
  ]);

  return {
    categories: catsRes.rows,
    items: itemsRes.rows.map((it) => ({
      ...it,
      price_numeric: Number(it.price_numeric),
    })),
    campaigns: campsRes.rows,
    settings,
  };
}

function requireAdmin(req, res) {
  if (!isAuthConfigured()) {
    sendJson(res, 503, { error: "Admin authentication is not configured on the server." });
    return null;
  }
  const session = getAdminSession(req);
  if (!session) {
    sendJson(res, 401, { error: "Unauthorized" });
    return null;
  }
  return session;
}

async function handleApi(req, res, url) {
  const pathname = url.pathname;
  const method = req.method || "GET";

  // Health
  if ((method === "GET" || method === "HEAD") && pathname === "/api/health") {
    const { rows } = await pool.query(
      "SELECT (SELECT COUNT(*)::int FROM categories) AS categories, (SELECT COUNT(*)::int FROM items) AS items"
    );
    if (method === "HEAD") {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      return res.end();
    }
    return sendJson(res, 200, { ok: true, ...rows[0] });
  }

  // Public Menu
  if (method === "GET" && pathname === "/api/menu") {
    const payload = await fetchPublicPayload();
    return sendJson(res, 200, payload);
  }

  // Admin Session Check (hidden /api/v77/* namespace)
  if (method === "GET" && pathname === "/api/v77/me") {
    const configured = isAuthConfigured();
    const session = configured ? getAdminSession(req) : null;
    return sendJson(res, 200, {
      configured,
      authenticated: Boolean(session),
      username: session?.u || null,
    });
  }

  // Admin Login
  if (method === "POST" && pathname === "/api/v77/login") {
    if (!isAuthConfigured()) {
      return sendJson(res, 503, { error: "Yönetici kimlik doğrulaması sunucuda yapılandırılmamış." });
    }
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return sendJson(res, 429, {
        error: `Çok fazla hatalı deneme. ${limit.retryAfterSec} saniye sonra tekrar deneyin.`,
      });
    }
    const body = await readJsonBody(req);
    const ok = verifyCredentials(body.username, body.password);
    if (!ok) {
      recordFailedLogin(ip);
      return sendJson(res, 401, { error: "Kullanıcı adı veya parola hatalı." });
    }
    clearFailedLogin(ip);
    const token = createSessionToken(String(body.username).trim());
    return sendJson(
      res,
      200,
      { ok: true, username: String(body.username).trim() },
      { "Set-Cookie": buildSessionCookie(token) }
    );
  }

  // Admin Logout
  if (method === "POST" && pathname === "/api/v77/logout") {
    return sendJson(res, 200, { ok: true }, { "Set-Cookie": buildSessionCookie("", true) });
  }

  // ---- Protected Admin Routes (/api/v77/*) ----
  if (pathname.startsWith("/api/v77/")) {
    const session = requireAdmin(req, res);
    if (!session) return;

    // Bootstrap
    if (method === "GET" && pathname === "/api/v77/bootstrap") {
      const data = await fetchAdminBootstrap();
      return sendJson(res, 200, data);
    }

    // Secure Image Upload (phone camera/gallery -> PNG, JPEG, WebP)
    if (method === "POST" && pathname === "/api/v77/upload") {
      const b = await readJsonBody(req, 8 * 1024 * 1024);
      const dataUrl = String(b.dataUrl || "");
      const m = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
      if (!m) {
        return sendJson(res, 400, { error: "Yalnızca PNG, JPEG veya WebP görselleri yüklenebilir." });
      }
      const buf = Buffer.from(m[2], "base64");
      if (buf.length === 0 || buf.length > 5 * 1024 * 1024) {
        return sendJson(res, 413, { error: "Görsel boyutu en fazla 5 MB olabilir." });
      }
      const ext = detectImageExt(buf);
      if (!ext) {
        return sendJson(res, 400, { error: "Geçersiz görsel dosyası (dosya imzası doğrulanamadı)." });
      }
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
      const fname = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
      await fs.promises.writeFile(path.join(UPLOADS_DIR, fname), buf);
      return sendJson(res, 201, {
        ok: true,
        url: `/assets/uploads/${fname}`,
        size: buf.length,
      });
    }

    // Categories CRUD
    if (method === "POST" && pathname === "/api/v77/categories") {
      const b = await readJsonBody(req);
      const title = String(b.title || "").trim();
      if (!title) return sendJson(res, 400, { error: "Kategori adı zorunludur." });
      const groupKey = ["food", "drinks", "cocktails", "bar"].includes(b.group_key)
        ? b.group_key
        : classifyCategory(title);
      const baseSlug = slugify(title);
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
      const { rows: maxRows } = await pool.query("SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM categories");
      const sortOrder = b.sort_order != null ? toSafeNumber(b.sort_order, maxRows[0].next) : maxRows[0].next;
      const { rows } = await pool.query(
        `INSERT INTO categories (slug, title, group_key, sort_order, is_active)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [uniqueSlug, title, groupKey, sortOrder, b.is_active !== false]
      );
      return sendJson(res, 201, rows[0]);
    }

    // Bulk Category Actions (hide / show / permanent delete with items)
    if (method === "POST" && pathname === "/api/v77/categories/bulk") {
      const b = await readJsonBody(req);
      const action = String(b.action || "").trim();
      if (!["delete", "hide", "show"].includes(action)) {
        return sendJson(res, 400, { error: "Geçersiz kategori işlemi." });
      }
      const rawIds = Array.isArray(b.ids) ? b.ids : [];
      const ids = [...new Set(rawIds.map((x) => Number(x)).filter((n) => Number.isInteger(n) && n > 0))];
      if (!ids.length) {
        return sendJson(res, 400, { error: "En az bir kategori seçmelisiniz." });
      }
      if (ids.length > 200) {
        return sendJson(res, 400, { error: "Tek seferde en fazla 200 kategori işlenebilir." });
      }

      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        if (action === "delete") {
          const { rows: itemCntRows } = await client.query(
            "SELECT COUNT(*)::int AS cnt FROM items WHERE category_id = ANY($1::int[])",
            [ids]
          );
          const deletedItemsCount = itemCntRows[0]?.cnt || 0;
          const { rowCount } = await client.query(
            "DELETE FROM categories WHERE id = ANY($1::int[])",
            [ids]
          );
          await client.query("COMMIT");
          return sendJson(res, 200, {
            ok: true,
            action: "delete",
            affectedCount: rowCount || 0,
            deletedItemsCount,
          });
        }
        const isActive = action === "show";
        const { rowCount } = await client.query(
          "UPDATE categories SET is_active = $1, updated_at = NOW() WHERE id = ANY($2::int[])",
          [isActive, ids]
        );
        await client.query("COMMIT");
        return sendJson(res, 200, {
          ok: true,
          action,
          affectedCount: rowCount || 0,
        });
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }
    }

    const catMatch = pathname.match(/^\/api\/v77\/categories\/(\d+)$/);
    if (catMatch) {
      const id = Number(catMatch[1]);
      if (method === "PATCH") {
        const b = await readJsonBody(req);
        const { rows: existingRows } = await pool.query("SELECT * FROM categories WHERE id = $1", [id]);
        if (!existingRows.length) return sendJson(res, 404, { error: "Kategori bulunamadı." });
        const cur = existingRows[0];
        const title = b.title !== undefined ? String(b.title).trim() || cur.title : cur.title;
        const groupKey = ["food", "drinks", "cocktails", "bar"].includes(b.group_key)
          ? b.group_key
          : cur.group_key;
        const sortOrder = b.sort_order !== undefined ? toSafeNumber(b.sort_order, cur.sort_order) : cur.sort_order;
        const isActive = b.is_active !== undefined ? Boolean(b.is_active) : cur.is_active;
        const { rows } = await pool.query(
          `UPDATE categories
           SET title = $1, group_key = $2, sort_order = $3, is_active = $4, updated_at = NOW()
           WHERE id = $5
           RETURNING *`,
          [title, groupKey, sortOrder, isActive, id]
        );
        return sendJson(res, 200, rows[0]);
      }
      if (method === "DELETE") {
        const { rowCount } = await pool.query("DELETE FROM categories WHERE id = $1", [id]);
        if (!rowCount) return sendJson(res, 404, { error: "Kategori bulunamadı." });
        return sendJson(res, 200, { ok: true });
      }
    }

    // Bulk Price Update (Price Fluctuations)
    if (method === "POST" && pathname === "/api/v77/items/bulk-price") {
      const b = await readJsonBody(req);
      const percent = toSafeNumber(b.percent, NaN);
      if (!Number.isFinite(percent) || percent < -90 || percent > 500) {
        return sendJson(res, 400, { error: "Geçerli bir yüzde değeri girin (-90 ile +500 arası)." });
      }
      const roundTo = [0, 1, 5, 10].includes(Number(b.roundTo)) ? Number(b.roundTo) : 5;
      let categoryId = null;
      if (b.categoryId !== undefined && b.categoryId !== null && b.categoryId !== "") {
        const parsedCat = Number(b.categoryId);
        if (!Number.isInteger(parsedCat) || parsedCat <= 0) {
          return sendJson(res, 400, { error: "Geçersiz kategori kimliği." });
        }
        categoryId = parsedCat;
      }
      const dryRun = Boolean(b.dryRun);

      const { rows } = categoryId
        ? await pool.query(
            "SELECT id, name, price_numeric FROM items WHERE category_id = $1 ORDER BY sort_order, id",
            [categoryId]
          )
        : await pool.query("SELECT id, name, price_numeric FROM items ORDER BY category_id, sort_order, id");

      const factor = 1 + percent / 100;
      const updates = rows.map((r) => {
        const oldPrice = Number(r.price_numeric);
        const newPrice = applyRounding(oldPrice * factor, roundTo);
        return { id: r.id, name: r.name, oldPrice, newPrice };
      });

      if (dryRun) {
        return sendJson(res, 200, {
          dryRun: true,
          affectedCount: updates.length,
          sample: updates.slice(0, 8),
        });
      }

      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        for (const u of updates) {
          await client.query(
            "UPDATE items SET price_numeric = $1, updated_at = NOW() WHERE id = $2",
            [u.newPrice, u.id]
          );
        }
        await client.query("COMMIT");
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }

      return sendJson(res, 200, {
        dryRun: false,
        affectedCount: updates.length,
        sample: updates.slice(0, 8),
      });
    }

    // Items CRUD
    if (method === "POST" && pathname === "/api/v77/items") {
      const b = await readJsonBody(req);
      const name = String(b.name || "").trim();
      const categoryId = Number(b.category_id);
      if (!name || !Number.isInteger(categoryId)) {
        return sendJson(res, 400, { error: "Ürün adı ve kategori seçimi zorunludur." });
      }
      const priceNum = Math.max(0, toSafeNumber(b.price_numeric, 0));
      const description = String(b.description || "").trim();
      const imageUrl = String(b.image_url || "").trim();
      const isAvailable = b.is_available !== false;
      const { rows: maxRows } = await pool.query(
        "SELECT COALESCE(MAX(sort_order), -1) + 1 AS next FROM items WHERE category_id = $1",
        [categoryId]
      );
      const { rows } = await pool.query(
        `INSERT INTO items (category_id, name, description, price_numeric, image_url, is_available, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [categoryId, name, description, priceNum, imageUrl, isAvailable, maxRows[0].next]
      );
      return sendJson(res, 201, { ...rows[0], price_numeric: Number(rows[0].price_numeric) });
    }

    const itemMatch = pathname.match(/^\/api\/v77\/items\/(\d+)$/);
    if (itemMatch) {
      const id = Number(itemMatch[1]);
      if (method === "PATCH") {
        const b = await readJsonBody(req);
        const { rows: existingRows } = await pool.query("SELECT * FROM items WHERE id = $1", [id]);
        if (!existingRows.length) return sendJson(res, 404, { error: "Ürün bulunamadı." });
        const cur = existingRows[0];
        const categoryId =
          b.category_id !== undefined && Number.isInteger(Number(b.category_id))
            ? Number(b.category_id)
            : cur.category_id;
        const name = b.name !== undefined ? String(b.name).trim() || cur.name : cur.name;
        const description = b.description !== undefined ? String(b.description).trim() : cur.description;
        const priceNum =
          b.price_numeric !== undefined
            ? Math.max(0, toSafeNumber(b.price_numeric, Number(cur.price_numeric)))
            : Number(cur.price_numeric);
        const imageUrl = b.image_url !== undefined ? String(b.image_url).trim() : cur.image_url;
        const isAvailable = b.is_available !== undefined ? Boolean(b.is_available) : cur.is_available;
        const sortOrder = b.sort_order !== undefined ? toSafeNumber(b.sort_order, cur.sort_order) : cur.sort_order;
        const { rows } = await pool.query(
          `UPDATE items
           SET category_id = $1, name = $2, description = $3, price_numeric = $4,
               image_url = $5, is_available = $6, sort_order = $7, updated_at = NOW()
           WHERE id = $8
           RETURNING *`,
          [categoryId, name, description, priceNum, imageUrl, isAvailable, sortOrder, id]
        );
        return sendJson(res, 200, { ...rows[0], price_numeric: Number(rows[0].price_numeric) });
      }
      if (method === "DELETE") {
        const { rowCount } = await pool.query("DELETE FROM items WHERE id = $1", [id]);
        if (!rowCount) return sendJson(res, 404, { error: "Ürün bulunamadı." });
        return sendJson(res, 200, { ok: true });
      }
    }

    // Campaigns & Events CRUD
    if (method === "POST" && pathname === "/api/v77/campaigns") {
      const b = await readJsonBody(req);
      const title = String(b.title || "").trim();
      if (!title) return sendJson(res, 400, { error: "Başlık zorunludur." });
      const kind = b.kind === "event" ? "event" : "campaign";
      const { rows } = await pool.query(
        `INSERT INTO campaigns (kind, event_date, title, subtitle, body, badge, image_url, cta_label, cta_target, is_active, show_popup, starts_at, ends_at, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
         RETURNING *`,
        [
          kind,
          String(b.event_date || "").trim(),
          title,
          String(b.subtitle || "").trim(),
          String(b.body || "").trim(),
          String(b.badge || (kind === "event" ? "Etkinlik" : "Kampanya")).trim(),
          String(b.image_url || "").trim(),
          String(b.cta_label || "").trim(),
          String(b.cta_target || "").trim(),
          b.is_active !== false,
          b.show_popup !== false,
          b.starts_at || null,
          b.ends_at || null,
          toSafeNumber(b.sort_order, 0),
        ]
      );
      return sendJson(res, 201, rows[0]);
    }

    const campMatch = pathname.match(/^\/api\/v77\/campaigns\/(\d+)$/);
    if (campMatch) {
      const id = Number(campMatch[1]);
      if (method === "PATCH") {
        const b = await readJsonBody(req);
        const { rows: existingRows } = await pool.query("SELECT * FROM campaigns WHERE id = $1", [id]);
        if (!existingRows.length) return sendJson(res, 404, { error: "Kayıt bulunamadı." });
        const cur = existingRows[0];
        const kind = b.kind === "event" ? "event" : b.kind === "campaign" ? "campaign" : cur.kind || "campaign";
        const { rows } = await pool.query(
          `UPDATE campaigns
           SET kind = $1, event_date = $2, title = $3, subtitle = $4, body = $5, badge = $6, image_url = $7,
               cta_label = $8, cta_target = $9, is_active = $10, show_popup = $11,
               starts_at = $12, ends_at = $13, sort_order = $14, updated_at = NOW()
           WHERE id = $15
           RETURNING *`,
          [
            kind,
            b.event_date !== undefined ? String(b.event_date).trim() : cur.event_date || "",
            b.title !== undefined ? String(b.title).trim() || cur.title : cur.title,
            b.subtitle !== undefined ? String(b.subtitle).trim() : cur.subtitle,
            b.body !== undefined ? String(b.body).trim() : cur.body,
            b.badge !== undefined ? String(b.badge).trim() : cur.badge,
            b.image_url !== undefined ? String(b.image_url).trim() : cur.image_url,
            b.cta_label !== undefined ? String(b.cta_label).trim() : cur.cta_label,
            b.cta_target !== undefined ? String(b.cta_target).trim() : cur.cta_target,
            b.is_active !== undefined ? Boolean(b.is_active) : cur.is_active,
            b.show_popup !== undefined ? Boolean(b.show_popup) : cur.show_popup,
            b.starts_at !== undefined ? b.starts_at || null : cur.starts_at,
            b.ends_at !== undefined ? b.ends_at || null : cur.ends_at,
            b.sort_order !== undefined ? toSafeNumber(b.sort_order, cur.sort_order) : cur.sort_order,
            id,
          ]
        );
        return sendJson(res, 200, rows[0]);
      }
      if (method === "DELETE") {
        const { rowCount } = await pool.query("DELETE FROM campaigns WHERE id = $1", [id]);
        if (!rowCount) return sendJson(res, 404, { error: "Kayıt bulunamadı." });
        return sendJson(res, 200, { ok: true });
      }
    }

    // Settings update (venue, wifi, payments, about, reviews)
    const setMatch = pathname.match(/^\/api\/v77\/settings\/(venue|wifi|payments|about|reviews)$/);
    if (setMatch && method === "PUT") {
      const key = setMatch[1];
      const value = await readJsonBody(req);
      await pool.query(
        `INSERT INTO site_settings (key, value, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [key, JSON.stringify(value)]
      );
      return sendJson(res, 200, { key, value });
    }
  }

  return sendJson(res, 404, { error: "Not found" });
}

function serveStatic(req, res, pathname) {
  const uploadImgMatch = pathname.match(/^\/assets\/uploads\/(\d+-[a-f0-9]{12}\.(?:webp|png|jpg))$/);
  if (uploadImgMatch) {
    const fileName = uploadImgMatch[1];
    const ext = path.extname(fileName).toLowerCase();
    const fullPath = path.join(UPLOADS_DIR, fileName);
    fs.readFile(fullPath, (err, content) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": MENU_MEDIA_MIME[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=604800, immutable",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      });
      res.end(req.method === "HEAD" ? undefined : content);
    });
    return;
  }

  const menuImgMatch = pathname.match(/^\/assets\/menu\/([a-zA-Z0-9._-]+\.(?:webp|png|jpe?g))$/i);
  if (menuImgMatch) {
    const fileName = menuImgMatch[1];
    const ext = path.extname(fileName).toLowerCase();
    const fullPath = path.join(ROOT_DIR, "assets", "menu", fileName);
    fs.readFile(fullPath, (err, content) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": MENU_MEDIA_MIME[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=604800, immutable",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      });
      res.end(req.method === "HEAD" ? undefined : content);
    });
    return;
  }

  const entry = ALLOWED_STATIC_FILES.get(pathname);
  if (!entry) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }
  const fullPath = path.join(ROOT_DIR, entry.file);
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Read Error");
      return;
    }
    const isImage = entry.mime.startsWith("image/");
    const isAdminPage = pathname === "/v77" || pathname === "/v77/";
    const headers = {
      "Content-Type": entry.mime,
      "Cache-Control": isImage ? "public, max-age=604800" : "no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    };
    if (isAdminPage) {
      headers["X-Robots-Tag"] = "noindex, nofollow";
    }
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : content);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    if (req.method === "GET" || req.method === "HEAD") {
      serveStatic(req, res, url.pathname);
      return;
    }
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
  } catch (err) {
    const status = err?.status || 500;
    if (status >= 500) console.error("[server error]", err);
    sendJson(res, status, { error: status >= 500 ? "Sunucu hatası oluştu." : err.message });
  }
});

async function main() {
  await initDatabase();
  server.listen(PORT, HOST, () => {
    console.log(`[quickestqr] listening on http://${HOST}:${PORT}`);
  });
}

process.on("SIGTERM", async () => {
  server.close();
  await pool.end();
  process.exit(0);
});

main().catch((err) => {
  console.error("[fatal]", err);
  process.exit(1);
});
