#!/usr/bin/env bash
set -euo pipefail
umask 077
domain=firecomms-cn.com
name=firecomms-cn-managed
conf=/etc/nginx/conf.d/firecomms-cn.conf
[[ $EUID == 0 && -f $conf ]] || { echo '请在对应的 ECS 上使用 sudo，检查 Nginx 配置路径'; exit 1; }
nginx -t
grep -Eq '^[[:space:]]*server_name[[:space:]]+([^;]*[[:space:]])?firecomms-cn\.com([;[:space:]])' "$conf" || exit 1
systemctl is-active --quiet nginx
backup=$(mktemp -d /root/firecomms-nginx.XXXXXX)
cp -a /etc/nginx "$backup/"
echo "Nginx backup: $backup"
if ! command -v certbot >/dev/null || ! certbot plugins | grep -w nginx >/dev/null; then
  if command -v apt-get >/dev/null; then
    apt-get update
    apt-get install -y certbot python3-certbot-nginx
  elif command -v dnf >/dev/null; then
    dnf install -y certbot python3-certbot-nginx
  else
    echo '请先安装 Certbot 和 nginx 插件'; exit 1
  fi
fi
cb=$(command -v certbot)
args=(--nginx --cert-name "$name" -d "$domain" --server https://acme-v02.api.letsencrypt.org/directory)
if grep -Eq '^[[:space:]]*server_name[^;]*[[:space:]]www\.firecomms-cn\.com[;[:space:]]' "$conf"; then
  args+=(-d www.firecomms-cn.com)
fi
"$cb" certonly "${args[@]}" --dry-run
"$cb" "${args[@]}" --keep-until-expiring --no-redirect
nginx -t
systemctl reload nginx
# Prefer the distribution's existing renewal timer.
timer=
for t in certbot.timer certbot-renew.timer snap.certbot.renew.timer; do
  if systemctl cat "$t" >/dev/null 2>&1; then timer=$t; break; fi
done
if [[ -z $timer ]]; then
  timer=firecomms-renew.timer
  cat >/etc/systemd/system/firecomms-renew.service <<UNIT
[Service]
Type=oneshot
ExecStart=$cb renew --cert-name $name --quiet
UNIT
  cat >/etc/systemd/system/firecomms-renew.timer <<'UNIT'
[Timer]
OnCalendar=*-*-* 03,15:00:00
RandomizedDelaySec=1800
Persistent=true
[Install]
WantedBy=timers.target
UNIT
  systemctl daemon-reload
fi
systemctl enable --now "$timer"
systemctl is-active "$timer"
"$cb" renew --cert-name "$name" --dry-run
curl -fsSI --resolve "$domain:443:127.0.0.1" "https://$domain/"
curl -fsSI "https://$domain/"
