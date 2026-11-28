#!/usr/bin/env bash
# Собрать и выложить english.midhey.ru (как остальные сайты на VPS: Caddy раздаёт статику напрямую).
#
#   ./deploy.sh            — проверить, собрать и выложить
#   ./deploy.sh --no-build — выложить то, что уже лежит в dist/
#   ./deploy.sh --caddy    — дополнительно залить deploy/english.caddy и перезагрузить Caddy
#
# На сервере нет доступа к npm, поэтому сборка идёт здесь, а на сервер уходит готовая статика.
set -euo pipefail

SERVER="${SERVER:-agent@185.219.43.237}"
REMOTE_DIR=/srv/sites/english
NODE_DIR="${NODE_DIR:-${NVM_HOME:-$HOME/AppData/Local/nvm}/v22.22.2}"

export MSYS_NO_PATHCONV=1 MSYS2_ARG_CONV_EXCL='*'
[ -d "$NODE_DIR" ] && export PATH="$NODE_DIR:$PATH"

cd "$(dirname "$0")"

BUILD=1
CADDY=0
for arg in "$@"; do
  case "$arg" in
    --no-build) BUILD=0 ;;
    --caddy) CADDY=1 ;;
    *) echo "неизвестный аргумент: $arg" >&2; exit 2 ;;
  esac
done

if [ "$BUILD" = 1 ]; then
  echo "== check & build"
  npm run check
  npm run build
fi

[ -f dist/index.html ] || { echo "dist/index.html нет — сначала собери" >&2; exit 1; }

echo "== upload → $SERVER:$REMOTE_DIR/public"
tar -C dist -cf - . | ssh -o BatchMode=yes "$SERVER" "set -e
  mkdir -p $REMOTE_DIR && cd $REMOTE_DIR
  rm -rf public.new && mkdir public.new && tar -x -C public.new
  rm -rf public.old; [ -d public ] && mv public public.old; mv public.new public; rm -rf public.old"

if [ "$CADDY" = 1 ]; then
  echo "== caddy config"
  ssh -o BatchMode=yes "$SERVER" "cat > /srv/sites/caddy/conf/sites/english.caddy" < deploy/english.caddy
  ssh -o BatchMode=yes "$SERVER" "/srv/sites/caddy/reload.sh"
fi

echo "== готово: https://english.midhey.ru/"
