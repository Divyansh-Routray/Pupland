#!/bin/bash
# Turns src/ and styles/ into the three small files the page loads. Run it after every change:  bash scripts/build.sh
set -e
cd "$(dirname "$0")/.."
[ -d node_modules/three ] || npm install
B="npx esbuild --bundle --minify --target=es2022 --log-level=warning --legal-comments=none"
$B src/fair.js --loader:.webp=dataurl --format=iife --outfile=build/fair.js
$B src/app.js --format=iife --outfile=build/app.js
$B styles/style.css --external:*.woff2 --external:*.png --external:*.svg --outfile=build/style.css
ls -l build
