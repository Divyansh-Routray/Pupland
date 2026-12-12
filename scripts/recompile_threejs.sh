#/bin/bash

npm i three lenis esbuild
npx esbuild src/fair.js --bundle --format=iife --minify > threejs_compiled.js
