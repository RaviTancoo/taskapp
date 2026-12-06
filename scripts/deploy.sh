#!/usr/bin/env bash
set -euo pipefail

APP_DIR=/var/www/taskapp
BRANCH="${1:-main}"

cd "$APP_DIR"
echo ">>> Deploying branch $BRANCH at $(date)"
PREVIOUS=$(git rev-parse HEAD)

git fetch --all --tags --prune
git checkout "$BRANCH"
git reset --hard "origin/$BRANCH"

npm ci --omit=dev
pm2 startOrReload ecosystem.config.js --env production --update-env
pm2 save

sleep 3
if curl --fail --silent http://127.0.0.1:3000/health > /dev/null; then
  echo ">>> Deploy OK: now running $(git rev-parse --short HEAD)"
else
  echo ">>> Health check FAILED - rolling back to ${PREVIOUS:0:7}"
  git reset --hard "$PREVIOUS"
  npm ci --omit=dev
  pm2 startOrReload ecosystem.config.js --env production --update-env
  exit 1
fi