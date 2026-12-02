#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="/opt/quickestqr/.env"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Hata: $ENV_FILE bulunamadi." >&2
  exit 1
fi

if [[ ! -t 0 ]]; then
  echo "Hata: Etkilesimli terminal (TTY) gerekiyor. Su sekilde calistirin:" >&2
  echo "  ssh -t root@100.99.84.76 /opt/quickestqr/deploy/set-admin-password.sh" >&2
  exit 1
fi

read -r -s -p "Yeni Admin Parolasi (en az 8 karakter): " PW1
echo
read -r -s -p "Parolayi tekrar girin: " PW2
echo

if [[ "$PW1" != "$PW2" ]]; then
  echo "Hata: Parolalar eslesmiyor." >&2
  exit 1
fi

if [[ ${#PW1} -lt 8 ]]; then
  echo "Hata: Parola en az 8 karakter olmalidir." >&2
  exit 1
fi

HASH=$(node /opt/quickestqr/server/hash-password.mjs "$PW1")
unset PW1 PW2

node -e '
const fs = require("node:fs");
const [envFile, hash] = process.argv.slice(1);
let content = fs.readFileSync(envFile, "utf8");
if (/^ADMIN_PASSWORD_HASH=/m.test(content)) {
  content = content.replace(/^ADMIN_PASSWORD_HASH=.*/m, `ADMIN_PASSWORD_HASH=${hash}`);
} else {
  content = content.trimEnd() + `\nADMIN_PASSWORD_HASH=${hash}\n`;
}
fs.writeFileSync(envFile, content, { mode: 0o600 });
' "$ENV_FILE" "$HASH"
unset HASH

chmod 600 "$ENV_FILE"
systemctl restart quickestqr.service
echo "Tamam! Admin parolasi guncellendi (kullanici: vniverse77) ve servis yeniden baslatildi."
