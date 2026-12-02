# QuickestQR — Chops Bistro Beşiktaş

System-theme-aware digital QR menu and PostgreSQL-backed admin platform for **Chops Bistro Beşiktaş (Cafe & Pub)**.

## Features
- **System Theme First:** Automatically follows OS `prefers-color-scheme` (`light` / `dark`) with a manual `Sistem / Açık / Koyu` switcher.
- **Native-like Mobile Back Button:** History API (`pushState` / `popstate`) SPA navigation — pressing phone Back closes open modals, search sheet, drawers, pop-ups, or focused categories instead of exiting the site.
- **Fast Mobile Search:** Dedicated full-screen mobile search sheet with quick chips, Turkish normalization, and typo tolerance.
- **Campaign Pop-ups:** Managed from the Admin Panel (`Kampanyalar`), shown automatically once per session on menu open.
- **About · Wi-Fi · Map · Google Reviews:** Quick Wi-Fi copy (`ChopsBJK`), embedded Google Maps & directions, and collapsible Google Reviews inside About.
- **Mobile-Ready Admin Panel (`/admin`):**
  - Inline instant price editing for price fluctuations
  - Bulk percentage price updater (`%` + 1₺ / 5₺ / 10₺ rounding + preview)
  - Product & category CRUD + instant out-of-stock toggle
  - Campaign pop-up editor
  - Wi-Fi, Venue/Map, About & Google Reviews editor
- **PostgreSQL + Node.js (zero-framework server):** Single npm dependency (`pg`), auto-seeds all 50 categories and 337 items on first start. Also degrades gracefully to static `data/menu.json` on GitHub Pages.

## Debian Server Deployment (Docker Compose + PostgreSQL + Cloudflare Tunnel)

1. Clone the repository on your Debian server (e.g. `/opt/quickestqr`):
   ```bash
   git clone https://github.com/Vniverse77/quickestqr.git /opt/quickestqr
   cd /opt/quickestqr
   cp .env.example .env
   ```
2. Generate a strong admin password hash and session secret:
   ```bash
   node server/hash-password.mjs
   openssl rand -hex 32
   ```
3. Edit `.env` and fill in `POSTGRES_PASSWORD`, `ADMIN_PASSWORD_HASH`, and `SESSION_SECRET` (leave `COOKIE_SECURE=true` behind Cloudflare Tunnel HTTPS).
4. Start PostgreSQL and the app container (listens only on `127.0.0.1:8795`):
   ```bash
   docker compose up -d --build
   ```
5. Verify health locally on the server:
   ```bash
   curl -s http://127.0.0.1:8795/api/health
   ```
6. In **Cloudflare Zero Trust → Tunnels → Published applications**, map:
   - Public hostname: `quickestqr.vniverse77.com`
   - Service: `http://localhost:8795`
