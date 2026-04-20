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

// Threshold de oscuridad para considerar un pixel como "fondo".
// PNG bg es ~RGB(5,6,10) sum=21. Tolerancia para antialias de bordes.
// Para PNGs con wordmark/lockup también funciona si la N gold tiene
// luminosidad >> 90 (siempre se cumple en oros del brand kit).
const DARK_THRESHOLD = 90; // sum de R+G+B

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

    if (sum < DARK_THRESHOLD) {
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
  console.log(`     bg sample (0,0): rgb(${bgR},${bgG},${bgB})  threshold sum<${DARK_THRESHOLD}`);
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
