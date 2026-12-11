import { existsSync, readFileSync } from "node:fs";

const expected = [
  { path: "assets/icons/icon.png", width: 1024, height: 1024 },
  { path: "assets/icons/adaptive-foreground.png", width: 1024, height: 1024, alpha: true },
  { path: "assets/splash/splash.png", width: 1284, height: 2778 },
  { path: "assets/splash/splash-dark.png", width: 1284, height: 2778 },
  { path: "assets/splash/splash-mark.png", width: 1024, height: 1024, alpha: true },
  { path: "assets/splash/splash-mark-dark.png", width: 1024, height: 1024, alpha: true },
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
  if (item.alpha && colorType !== 4 && colorType !== 6) {
    console.error(`ALPHA CHANNEL REQUIRED: ${item.path}`);
    failed = true;
  }
  console.log(`OK: ${item.path} (${width}x${height}, PNG color type ${colorType})`);
}

if (failed) {
  console.error("Tankmate brand asset preflight failed. Restore the approved brand asset pack; do not substitute unapproved artwork.");
  process.exit(1);
}
console.log("Tankmate brand asset preflight passed.");
