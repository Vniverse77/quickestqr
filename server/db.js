import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";
import { DEFAULT_CAMPAIGNS, DEFAULT_SETTINGS, classifyCategory, slugify } from "./defaults.js";

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

function parsePriceNumber(val) {
  if (typeof val === "number" && Number.isFinite(val)) return val;
  const raw = String(val ?? "").replace(/[^\d.,]/g, "").trim();
  if (!raw) return 0;
  // Handle both "340.00" and "1.250,50"
  if (raw.includes(",") && raw.includes(".")) {
    return Number(raw.replace(/\./g, "").replace(",", ".")) || 0;
  }
  if (raw.includes(",") && !raw.includes(".")) {
    return Number(raw.replace(",", ".")) || 0;
  }
  return Number(raw) || 0;
}

export async function waitForDatabase(retries = 20, delayMs = 1000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query("SELECT 1");
      return;
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

export async function initDatabase() {
  await waitForDatabase();
  const schemaSql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  await pool.query(schemaSql);

  // Seed default site_settings if missing
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await pool.query(
      `INSERT INTO site_settings (key, value)
       VALUES ($1, $2::jsonb)
       ON CONFLICT (key) DO NOTHING`,
      [key, JSON.stringify(value)]
    );
  }

  // Seed menu from data/menu.json if categories table is empty
  const { rows: catCountRows } = await pool.query("SELECT COUNT(*)::int AS cnt FROM categories");
  if (catCountRows[0].cnt === 0) {
    const menuPath = path.join(ROOT_DIR, "data", "menu.json");
    if (fs.existsSync(menuPath)) {
      const raw = JSON.parse(fs.readFileSync(menuPath, "utf8"));
      const categories = Array.isArray(raw.categories) ? raw.categories : [];
      const client = await pool.connect();
      try {
        await client.query("BEGIN");
        const usedSlugs = new Set();
        for (let cIdx = 0; cIdx < categories.length; cIdx++) {
          const cat = categories[cIdx];
          let slug = cat.id ? String(cat.id) : slugify(cat.title);
          if (usedSlugs.has(slug)) slug = `${slug}-${cIdx + 1}`;
          usedSlugs.add(slug);

          const groupKey = classifyCategory(cat.title);
          const { rows: insertedCat } = await client.query(
            `INSERT INTO categories (slug, title, group_key, sort_order, is_active)
             VALUES ($1, $2, $3, $4, TRUE)
             RETURNING id`,
            [slug, String(cat.title || "Kategori"), groupKey, cIdx]
          );
          const catId = insertedCat[0].id;
          const items = Array.isArray(cat.items) ? cat.items : [];
          for (let iIdx = 0; iIdx < items.length; iIdx++) {
            const it = items[iIdx];
            const priceNum =
              typeof it.priceNum === "number" && Number.isFinite(it.priceNum)
                ? it.priceNum
                : parsePriceNumber(it.price);
            await client.query(
              `INSERT INTO items (external_id, category_id, name, description, price_numeric, image_url, is_available, sort_order)
               VALUES ($1, $2, $3, $4, $5, $6, TRUE, $7)
               ON CONFLICT (external_id) DO NOTHING`,
              [
                it.id ? String(it.id) : null,
                catId,
                String(it.name || ""),
                String(it.description || ""),
                priceNum,
                String(it.image || ""),
                iIdx,
              ]
            );
          }
        }
        await client.query("COMMIT");
        console.log(`[seed] Imported ${categories.length} categories from data/menu.json`);
      } catch (err) {
        await client.query("ROLLBACK");
        throw err;
      } finally {
        client.release();
      }
    }
  }

  // Seed default campaign if campaigns table is empty
  const { rows: campCountRows } = await pool.query("SELECT COUNT(*)::int AS cnt FROM campaigns");
  if (campCountRows[0].cnt === 0) {
    for (const c of DEFAULT_CAMPAIGNS) {
      await pool.query(
        `INSERT INTO campaigns (kind, event_date, title, subtitle, body, badge, image_url, cta_label, cta_target, is_active, show_popup, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
        [
          c.kind || "campaign",
          c.event_date || "",
          c.title,
          c.subtitle,
          c.body,
          c.badge,
          c.image_url,
          c.cta_label,
          c.cta_target,
          c.is_active,
          c.show_popup,
          c.sort_order,
        ]
      );
    }
  }
}
