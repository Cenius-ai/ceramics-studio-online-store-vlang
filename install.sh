#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

echo "==> Installing dependencies..."
npm install --no-audit --no-fund

echo "==> Generating Prisma client..."
npx prisma generate

echo "==> Pushing database schema..."
npx prisma db push --skip-generate

echo "==> Seeding database..."
node prisma/seed.js

echo ""
echo "Setup complete. Run the dev server with:"
echo "  npm run dev"
echo ""
echo "The store will be available at http://localhost:3000"
