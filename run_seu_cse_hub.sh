#!/usr/bin/env bash
set -e
APP_DIR=${APP_DIR:-"."}
NODE_CMD=${NODE_CMD:-"npm"}
DOMAIN=${ALLOWED_EMAIL_DOMAIN:-"seu.edu.bd"}
DB_URL=${DATABASE_URL:-"postgresql://postgres:postgres@localhost:5432/seu_cse_hub?schema=public"}
GOOGLE_CLIENT_ID=${GOOGLE_CLIENT_ID:-"replace-me"}
GOOGLE_CLIENT_SECRET=${GOOGLE_CLIENT_SECRET:-"replace-me"}
if [ -z "$NEXTAUTH_SECRET" ]; then
  if command -v openssl >/dev/null 2>&1; then NEXTAUTH_SECRET=$(openssl rand -base64 32); else NEXTAUTH_SECRET="devsecret_$(date +%s)"; fi
fi
cd "$APP_DIR"
if [ ! -f ".env" ]; then
  cat > .env <<EOF
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=$NEXTAUTH_SECRET
GOOGLE_CLIENT_ID=$GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET=$GOOGLE_CLIENT_SECRET
ALLOWED_EMAIL_DOMAIN=$DOMAIN
DATABASE_URL=$DB_URL
EOF
fi
if command -v docker >/dev/null 2>&1; then
  docker ps --format '{{.Names}}' | grep -q '^seu_cse_pg$' || docker run -d --name seu_cse_pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=seu_cse_hub -p 5432:5432 postgres:16
fi
$NODE_CMD install
$NODE_CMD run prisma:generate || npx prisma generate
npx prisma migrate dev --name init --skip-seed || true
if [ -f "prisma/seed.ts" ] || [ -f "prisma/seed.js" ]; then
  if [ "$NODE_CMD" = "pnpm" ]; then pnpm seed || true; elif [ "$NODE_CMD" = "yarn" ]; then yarn seed || true; else npm run seed || true; fi
fi
$NODE_CMD run dev
