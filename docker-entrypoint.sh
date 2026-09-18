#!/bin/sh
set -e

case "$ROLE" in
  worker)
    exec npm run worker
    ;;
  cron)
    exec sh scripts/cron.sh
    ;;
  *)
    npx prisma migrate deploy
    exec npm start
    ;;
esac
