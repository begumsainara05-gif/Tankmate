import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fishSources, petFishCatalog, FISH_CATALOG_TARGET } from "../src/domain/fishCatalog.ts";
import { freshwaterPlantCatalog } from "../src/domain/plantCatalog.ts";
import { plantReferences } from "../src/domain/plantSources.ts";

const fishSourceIds = new Set(fishSources.map((source) => source.id));
const plantSourceIds = new Set(plantReferences.map((source) => source.id));
assert.equal(fishSourceIds.size, fishSources.length, "Fish source IDs must be unique");
assert.equal(plantSourceIds.size, plantReferences.length, "Plant source IDs must be unique");

const fishIds = new Set();
const fishScientificNames = new Set();
for (const fish of petFishCatalog) {
  assert.ok(fish.id.trim() && fish.scientificName.trim(), "Fish IDs and scientific names are required");
  assert.ok(!fishIds.has(fish.id), `Duplicate fish ID: ${fish.id}`);
  assert.ok(!fishScientificNames.has(fish.scientificName.toLocaleLowerCase()), `Duplicate scientific name: ${fish.scientificName}`);
  fishIds.add(fish.id);
  fishScientificNames.add(fish.scientificName.toLocaleLowerCase());
  for (const [field, fact] of Object.entries(fish.profile ?? {})) {
    if (!fact || typeof fact !== "object" || !("sourceIds" in fact)) continue;
    assert.ok(fact.sourceIds.length > 0, `${fish.scientificName} ${field} needs a source`);
    for (const id of fact.sourceIds) assert.ok(fishSourceIds.has(id), `Unknown fish source ${id} on ${fish.scientificName}`);
  }
}

const plantNames = new Set();
for (const plant of freshwaterPlantCatalog) {
  const name = plant.name.trim().toLocaleLowerCase();
  assert.ok(name && !plantNames.has(name), `Duplicate or blank plant name: ${plant.name}`);
  plantNames.add(name);
  assert.equal(plant.waterType, "freshwater", "The current plant suggestion index must remain freshwater-only");
  for (const id of plant.sourceIds) assert.ok(plantSourceIds.has(id), `Unknown plant source ${id} on ${plant.name}`);
  if (plant.reviewStatus === "source_linked") {
    assert.ok(plant.sourceIds.length && plant.sourceLinkedFields.length, `${plant.name} needs scoped source fields`);
  }
  if (plant.reviewStatus === "needs_review") assert.equal(plant.sourceLinkedFields.length, 0);
}

const app = readFileSync(new URL("../app/index.tsx", import.meta.url), "utf8");
const theme = readFileSync(new URL("../src/theme.ts", import.meta.url), "utf8");
const visualChecks = [
  ["primary actions use a dedicated high-contrast lagoon token", app.includes('primaryButton:{backgroundColor:colors.action') && app.includes('primarySmall:{flexDirection:"row",alignItems:"center",gap:4,backgroundColor:colors.action')],
  ["primary action labels use white for contrast", theme.includes('onPrimary: "#FFFFFF"')],
  ["seafoam foreground accents remain bright", theme.includes('forest: "#83CBBB"')],
  ["active chips and secondary controls use solid marine surfaces", theme.includes('sage: "#205B5D"') && !theme.includes("sage: \"rgba(")],
  ["interface borders remain visible on deep-teal surfaces", theme.includes('border: "#3B6870"')],
];
for (const [name, passed] of visualChecks) assert.ok(passed, `Visual contrast smoke check failed: ${name}`);
const accessibilityChecks = [
  ["five primary navigation destinations", ["Home", "Journal", "Care", "Tanks", "Settings"].every((name) => app.includes(`title: "${name}"`))],
  ["navigation accessible label", app.includes('accessibilityLabel={`${item.title} tab`}')],
  ["navigation selected state", app.includes("accessibilityState={{selected: tab === item.label}}")],
  ["tank switcher accessible selected state", app.includes('accessibilityLabel={`Switch to ${tank.name}`}') && app.includes("accessibilityState={{ selected: activeTank?.id === tank.id }}")],
  ["modal accessibility surface", app.includes("accessibilityViewIsModal")],
  ["modal close label", app.includes('accessibilityLabel="Close form"')],
  ["form field labels", app.includes("accessibilityLabel={label}") && app.includes('accessibilityLabel="Backup JSON text"')],
  ["choice selected state", app.includes("accessibilityLabel={label} accessibilityState={{selected:active}}")],
  ["primary button busy state", app.includes("accessibilityState={{disabled:loading,busy:loading}}")],
  ["care task checkbox state", app.includes('accessibilityRole="checkbox" accessibilityState={{checked: !!task.completedAt}}')],
  ["salinity fields restricted to brackish and marine tanks", app.includes('(activeTank?.type === "brackish" || activeTank?.type === "marine") && <>')],
  ["salinity chart metrics hidden for freshwater tanks", app.includes("const visibleMetricOptions = metricOptions.filter") && app.includes("{visibleMetricOptions.map((metric) =>")],
  ["fish search result opens accessible detail view", app.includes('accessibilityLabel={"View details for " + fish.commonName}') && app.includes("setFishDetailId(fish.id)")],
  ["dedicated fish detail modal", app.includes("visible={!!fishDetailFish}") && app.includes('accessibilityLabel={fishDetailFish.commonName + " fish details"}')],
  ["fish detail sources and add-to-tank action", app.includes("fishProfileSources(fishDetailFish)") && app.includes('title="Use this fish in my tank"')],
  ["plant filter accessible label", app.includes('accessibilityLabel="Filter beginner-friendly plants"')],
  ["error announcement", app.includes('style={styles.errorText} accessibilityRole="alert"')],
  ["care notification opt-in control", app.includes("Enable care reminders") && app.includes("Disable care reminders") && app.includes("toggleCareNotifications")],
  ["care notification permission and sync service", app.includes("enableCareNotifications") && app.includes("syncCareNotifications")],
  ["local-only privacy disclosure", app.includes("Your data & privacy") && app.includes("Local app storage is not encrypted by Tankmate")],
  ["Android backup policy disclosed in app", app.includes("Android OS application backup is disabled")],
  ["manual backup handling disclosed", app.includes("Restore replaces the four Tankmate data collections")],
  ["plant substrate care context", app.includes("Substrate: the reference describes fine-to-medium gravel or coarse sand")],
  ["plant water-change limitation", app.includes("not a fixed schedule. Base changes on livestock, test results, source water and tank stability")],
  ["plant citation matches selected plant", app.includes("const selectedPlant = freshwaterPlantCatalog.find((plant) => plant.name === lifeName)") && app.includes("selectedPlantSourceIds.includes(source.id)")],
  ["species-specific plant care is displayed with unknown fields", app.includes("selectedPlant?.careProfile") && app.includes("selectedPlant.careProfile.facts.map") && app.includes("selectedPlant.careProfile.unknownFields")],
];
for (const [name, passed] of accessibilityChecks) assert.ok(passed, `Accessibility smoke check failed: ${name}`);
function readOpeningTags(source, componentName) {
  const tags = [];
  let cursor = 0;
  while ((cursor = source.indexOf(`<${componentName}`, cursor)) >= 0) {
    let index = cursor + componentName.length + 1;
    let braceDepth = 0;
    let quote = null;
    let escaped = false;
    for (; index < source.length; index += 1) {
      const character = source[index];
      if (quote) {
        if (escaped) escaped = false;
        else if (character === "\\\\") escaped = true;
        else if (character === quote) quote = null;
        continue;
      }
      if (character === "\\\"" || character === "'") { quote = character; continue; }
      if (character === "{") { braceDepth += 1; continue; }
      if (character === "}") { braceDepth -= 1; continue; }
      if (character === ">" && braceDepth === 0) {
        tags.push(source.slice(cursor, index + 1));
        cursor = index + 1;
        break;
      }
    }
    if (index >= source.length) break;
  }
  return tags;
}
const interactivePressables = readOpeningTags(app, "Pressable");
assert.ok(interactivePressables.length > 0, "Expected interactive Pressable controls");
assert.ok(interactivePressables.every((tag) => tag.includes("accessibilityRole=") && tag.includes("accessibilityLabel=")),
  "Every Pressable control must declare an accessibility role and label");
const textInputs = readOpeningTags(app, "TextInput");
assert.ok(textInputs.length > 0, "Expected labelled form inputs");
assert.ok(textInputs.every((tag) => tag.includes("accessibilityLabel=")),
  "Every TextInput must declare an accessibility label");
assert.ok(app.includes("onRequestClose={() => setModal(null)}") && app.includes("accessibilityViewIsModal"),
  "The native form modal must handle Android back dismissal and expose a modal accessibility surface");


const packageConfig = JSON.parse(readFileSync("package.json", "utf8"));
const lockConfig = JSON.parse(readFileSync("package-lock.json", "utf8"));
assert.match(packageConfig.dependencies?.expo ?? "", /^~58\\./, "Tankmate must use Expo SDK 58");
assert.equal(lockConfig.packages?.[""]?.dependencies?.expo, packageConfig.dependencies.expo, "Expo SDK in package-lock.json must match package.json");
const appConfig = JSON.parse(readFileSync("app.json", "utf8")).expo;
const eas = JSON.parse(readFileSync("eas.json", "utf8"));
assert.equal(appConfig.scheme, "tankmate", "Deep links must retain the approved Tankmate scheme");
assert.equal(appConfig.android?.package, "app.tankmate.mobile", "Android application ID must remain stable");
assert.equal(appConfig.ios?.bundleIdentifier, "app.tankmate.mobile", "iOS bundle ID must remain stable");
assert.equal(appConfig.android?.versionCode, 1, "Android version code must be explicitly configured");
assert.equal(appConfig.android?.allowBackup, false, "Android OS backup must remain disabled for local-first aquarium records; user-managed export/restore is the supported backup path");
assert.equal(appConfig.version, "1.0.0", "App semantic version must be explicitly configured");
assert.equal(eas.build?.development?.android?.buildType, "apk", "Development profile must produce an installable Android APK");
assert.equal(eas.build?.preview?.distribution, "internal", "Preview builds must remain internal distribution");
assert.equal(eas.build?.preview?.android?.buildType, "apk", "Preview profile must produce an installable Android APK");
assert.equal(eas.build?.production?.android?.buildType, "app-bundle", "Production profile must produce an Android App Bundle");
assert.equal(eas.cli?.appVersionSource, "remote", "EAS remote version source must be explicit");
assert.equal(eas.cli?.requireCommit, true, "EAS builds must only run from committed source");
const requiredAssets = ["assets/icons/icon.png","assets/icons/adaptive-foreground.png","assets/splash/splash.png","assets/splash/splash-dark.png","assets/splash/splash-mark.png","assets/splash/splash-mark-dark.png"];
const missingAssets = requiredAssets.filter((path) => !existsSync(path));
const blockers = [
  ...missingAssets.map((path) => `Missing approved asset: ${path}`),
  !appConfig.android?.package && "Android package identifier missing",
  eas.build?.production?.android?.buildType !== "app-bundle" && "Production Android AAB profile missing",
  "EAS owner account and signing credentials require interactive owner verification",
  "Physical-device TalkBack and interaction evidence is still required",
  "Owner-approved privacy policy, terms and support contact are still required",
  petFishCatalog.length < FISH_CATALOG_TARGET && `Fish catalog has ${petFishCatalog.length}/${FISH_CATALOG_TARGET} target identities`,
  "Species-specific fish care/food coverage and full plant husbandry review remain incomplete"
].filter(Boolean);

console.log(`Catalog integrity: PASS — ${petFishCatalog.length} fish identities, ${freshwaterPlantCatalog.length} freshwater plant entries.`);
console.log(`Accessibility source smoke checks: PASS — ${accessibilityChecks.length} checks.`);
console.log(`Approved brand assets present: ${requiredAssets.length - missingAssets.length}/${requiredAssets.length}.`);
console.log("Release blockers (informational; not an approval):");
for (const blocker of blockers) console.log(`- ${blocker}`);
console.log("A passing source-level smoke test does not replace TalkBack, device, or end-to-end testing.");
