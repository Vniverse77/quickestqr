#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="/opt/quickestqr/.env"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Hata: $ENV_FILE bulunamadi." >&2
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

if grep -q '^ADMIN_PASSWORD_HASH=' "$ENV_FILE"; then
  sed -i "s|^ADMIN_PASSWORD_HASH=.*|ADMIN_PASSWORD_HASH=${HASH}|" "$ENV_FILE"
else
  printf "\nADMIN_PASSWORD_HASH=%s\n" "$HASH" >> "$ENV_FILE"
fi

chmod 600 "$ENV_FILE"
systemctl restart quickestqr.service
echo "Admin parolasi guncellendi ve quickestqr.service yeniden baslatildi."
