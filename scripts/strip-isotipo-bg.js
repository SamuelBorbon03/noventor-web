/**
 * strip-isotipo-bg.js — quita el fondo oscuro del PNG del isotipo Noventor
 * y guarda una versión con transparencia real.
 *
 * El PNG oficial del brand kit tiene fondo obsidian (~#05060A) que
 * crea un "recuadro" visible cuando se monta sobre fondos que no son
 * EXACTAMENTE ese color. Esta utilidad detecta esos pixels (suma RGB
 * por debajo de un umbral) y les pone alpha=0, dejando la N flotando.
 *
 * Output: public/brand/noventor_isotipo_transparent.png
 *
 * Uso: node scripts/strip-isotipo-bg.js
 */

const fs = require("fs");
const path = require("path");
const { PNG } = require("pngjs");

const SRC = path.join(__dirname, "..", "public", "brand", "noventor_isotipo_dark.png");
const OUT = path.join(__dirname, "..", "public", "brand", "noventor_isotipo_transparent.png");

// Threshold de oscuridad para considerar un pixel como "fondo".
// PNG bg es ~RGB(5,6,10) sum=21. Usamos tolerancia para incluir
// pixels antialias en los bordes.
const DARK_THRESHOLD = 60; // sum de R+G+B

console.log("");
console.log("  Strip isotipo bg → transparente");
console.log("  ─────────────────────────────────────");
console.log(`  Input:  ${SRC}`);
console.log(`  Output: ${OUT}`);
console.log("");

const data = fs.readFileSync(SRC);
const png = PNG.sync.read(data);
const { width, height, data: pixels } = png;

let stripped = 0;
let kept = 0;

for (let i = 0; i < pixels.length; i += 4) {
  const r = pixels[i];
  const g = pixels[i + 1];
  const b = pixels[i + 2];
  const sum = r + g + b;

  if (sum < DARK_THRESHOLD) {
    // Pixel oscuro → fondo. Alpha = 0.
    pixels[i + 3] = 0;
    stripped++;
  } else {
    kept++;
  }
}

const buffer = PNG.sync.write(png);
fs.writeFileSync(OUT, buffer);

const total = stripped + kept;
const pct = ((stripped / total) * 100).toFixed(1);

console.log(`  ✓ Pixels stripped (alpha=0): ${stripped.toLocaleString()} (${pct}%)`);
console.log(`  ✓ Pixels conservados:        ${kept.toLocaleString()}`);
console.log(`  ✓ Dimensiones: ${width}×${height}`);
console.log(`  ✓ Tamaño output: ${(buffer.length / 1024).toFixed(1)} KB`);
console.log("");
