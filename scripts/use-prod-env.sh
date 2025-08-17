#!/bin/sh
# Use this locally to copy production env example to .env.local (for local dev only)
cp .env.production.example .env.local
echo "Copied .env.production.example -> .env.local"
