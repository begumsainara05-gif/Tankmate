import { existsSync, readFileSync } from "node:fs";

// Validate only assets actually referenced by app.json. Splash artwork is
// intentionally not configured; Expo renders the approved solid backgrounds.
const expected = [
  { path: "assets/icons/icon.png", width: 1024, height: 1024 },
  { path: "assets/icons/adaptive-foreground.png", width: 1024, height: 1024, alpha: true },
];

let failed = false;
for (const item of expected) {
  if (!existsSync(item.path)) {
    console.error(`MISSING: ${item.path}`);
    failed = true;
    continue;
  }

  const png = readFileSync(item.path);
  const signature = "89504e470d0a1a0a";
  if (png.length < 33 || png.subarray(0, 8).toString("hex") !== signature || png.toString("ascii", 12, 16) !== "IHDR") {
    console.error(`INVALID PNG: ${item.path}`);
    failed = true;
    continue;
  }

  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  const colorType = png[25];
  if (width !== item.width || height !== item.height) {
    console.error(`WRONG DIMENSIONS: ${item.path} is ${width}x${height}; expected ${item.width}x${item.height}`);
    failed = true;
  }
  let hasPaletteTransparency = false;
  let offset = 8;
  while (offset + 12 <= png.length) {
    const chunkLength = png.readUInt32BE(offset);
    const chunkType = png.toString("ascii", offset + 4, offset + 8);
    if (chunkType === "tRNS") hasPaletteTransparency = true;
    if (chunkType === "IEND") break;
    offset += 12 + chunkLength;
  }
  const hasAlpha = colorType === 4 || colorType === 6 || (colorType === 3 && hasPaletteTransparency);
  if (item.alpha && !hasAlpha) {
    console.error(`ALPHA CHANNEL REQUIRED: ${item.path}`);
    failed = true;
  }
  if (!failed) console.log(`OK: ${item.path} (${width}x${height}, PNG color type ${colorType})`);
}

if (failed) {
  console.error("Tankmate referenced brand asset preflight failed.");
  process.exit(1);
}
console.log("Tankmate referenced brand asset preflight passed.");
