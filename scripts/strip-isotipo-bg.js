/**
 * strip-isotipo-bg.js — quita el fondo oscuro de un PNG del brand kit
 * Noventor y guarda una versión con transparencia real.
 *
 * Los PNGs oficiales del brand kit tienen fondo obsidian (~#05060A) que
 * crea un "recuadro" visible cuando se montan sobre fondos que no son
 * EXACTAMENTE ese color. Esta utilidad detecta esos pixels (suma RGB
 * por debajo de un umbral) y les pone alpha=0, dejando solo el logo.
 *
 * Uso:
 *   node scripts/strip-isotipo-bg.js                            (procesa isotipo por default)
 *   node scripts/strip-isotipo-bg.js noventor_horizontal_dark   (procesa el especificado)
 *   node scripts/strip-isotipo-bg.js --all                      (procesa todos los _dark del brand)
 *
 * Output: public/brand/<nombre>_transparent.png
 */

const fs = require("fs");
const path = require("path");
const { PNG } = require("pngjs");

const BRAND_DIR = path.join(__dirname, "..", "public", "brand");

// Permite especificar el nombre por CLI; default = isotipo
const arg = process.argv[2];
const isAll = arg === "--all";
const baseName = arg && !isAll ? arg.replace(/\.png$/, "") : "noventor_isotipo_dark";

// Detección dual:
//   1. Pixel oscuro (sum bajo) → bg sólido
//   2. Pixel grayish (max - min bajo, sin croma) → bg o gradiente residual
// El oro del brand kit tiene croma fuerte (R > G > B con diff > 40), así
// que los pixels gold nunca se eliminan por la regla de croma.
const DARK_SUM_THRESHOLD = 90;       // bg sólido oscuro
const GRAYISH_MAX_SUM    = 380;      // hasta este nivel de brillo, si es grayish también es bg/gradiente
const GRAYISH_DELTA_MAX  = 18;       // si max-min < 18 → grayscale (sin croma)

function strip(name) {
  const src = path.join(BRAND_DIR, `${name}.png`);
  const out = path.join(BRAND_DIR, `${name.replace(/_dark$/, "")}_transparent.png`);

  if (!fs.existsSync(src)) {
    console.error(`  ✗ No existe: ${src}`);
    return;
  }

  const data = fs.readFileSync(src);
  const png = PNG.sync.read(data);
  const { width, height, data: pixels } = png;

  // Sample del color del fondo (esquina superior izquierda) para registro
  const bgR = pixels[0], bgG = pixels[1], bgB = pixels[2];

  let stripped = 0;
  let kept = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const sum = r + g + b;

    // Regla 1 · pixel oscuro sólido = bg
    const isDarkBg = sum < DARK_SUM_THRESHOLD;

    // Regla 2 · pixel grayish (sin croma) y no-brillante = bg o gradiente residual
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const isGrayish = (max - min) < GRAYISH_DELTA_MAX && sum < GRAYISH_MAX_SUM;

    if (isDarkBg || isGrayish) {
      pixels[i + 3] = 0;
      stripped++;
    } else {
      kept++;
    }
  }

  const buffer = PNG.sync.write(png);
  fs.writeFileSync(out, buffer);

  const total = stripped + kept;
  const pct = ((stripped / total) * 100).toFixed(1);

  console.log(`  ✓ ${name}.png`);
  console.log(`     bg sample (0,0): rgb(${bgR},${bgG},${bgB})  thresholds: dark<${DARK_SUM_THRESHOLD}  grayish(maxSum<${GRAYISH_MAX_SUM},Δ<${GRAYISH_DELTA_MAX})`);
  console.log(`     stripped: ${stripped.toLocaleString()} (${pct}%)  ·  kept: ${kept.toLocaleString()}`);
  console.log(`     dim: ${width}×${height}  ·  output: ${(buffer.length / 1024).toFixed(1)} KB`);
  console.log(`     → ${path.basename(out)}`);
  console.log("");
}

console.log("");
console.log("  Strip dark bg → transparente");
console.log("  ─────────────────────────────────────");
console.log("");

if (isAll) {
  const files = fs.readdirSync(BRAND_DIR)
    .filter((f) => f.endsWith("_dark.png"))
    .map((f) => f.replace(/\.png$/, ""));
  files.forEach(strip);
} else {
  strip(baseName);
}
