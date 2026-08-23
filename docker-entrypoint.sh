#!/bin/sh
set -e

if [ "$ROLE" = "worker" ]; then
  exec npm run worker
else
  npx prisma migrate deploy
  exec npm start
fi
