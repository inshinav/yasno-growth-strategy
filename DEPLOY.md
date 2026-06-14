# Деплой — inshinlab.com/yasno-growth-strategy/

Статический Vite-сайт в подпапке VPS (как `yasno` и `Yasno-growth-bot`).
Сервер: VPS inshinlab.com, nginx, `root /var/www/html`, конфиг
`/etc/nginx/sites-available/inshinlab.com`. Серверные команды запускает владелец
(Claude Code не ходит по SSH на прод); агент готовит команды и проверяет curl-ом.

## 1. Сборка (из bash; base — абсолютный, для вложенной подпапки)

```bash
cd /c/Users/Alex/yasno-growth-strategy
MSYS_NO_PATHCONV=1 npx vite build --base=/yasno-growth-strategy/
# артефакт: dist/  (отзеркален в _deploy/yasno-growth-strategy/ для заливки)
```

> ГОТЧА: не задавать base через `VITE_BASE_PATH=/...` в git-bash — MSYS подменяет
> путь. Поэтому либо флаг `--base` с `MSYS_NO_PATHCONV=1` (как выше), либо PowerShell
> (`$env:VITE_BASE_PATH='/yasno-growth-strategy/'; npm run build`).

## 2. Заливка на сервер (scp)

```bash
# папка yasno-growth-strategy кладётся целиком в /var/www/html/
scp -r C:/Users/Alex/yasno-growth-strategy/_deploy/yasno-growth-strategy root@kewvvegxjv:/var/www/html/
```

## 3. nginx — SPA-fallback (.htaccess nginx игнорирует)

В `/etc/nginx/sites-available/inshinlab.com`, после строки `root /var/www/html;`, добавить:

```nginx
location /yasno-growth-strategy/ {
    try_files $uri $uri/ /yasno-growth-strategy/index.html;
}
```

## 4. Права + перезагрузка nginx

```bash
chmod -R a+rX /var/www/html/yasno-growth-strategy   # scp кладёт под root 600/700 → www-data ловит 403/404
nginx -t && systemctl reload nginx
```

## 5. Проверка (curl)

```bash
curl -sI  https://inshinlab.com/yasno-growth-strategy/                | head -n1   # ожидаем 200
curl -s   https://inshinlab.com/yasno-growth-strategy/ | grep -o '/yasno-growth-strategy/assets/[^"]*' | head
curl -sI  https://inshinlab.com/yasno-growth-strategy/assets/$(ls _deploy/yasno-growth-strategy/assets | grep '\.js$' | head -n1) | head -n1  # 200
```
