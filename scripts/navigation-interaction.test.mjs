import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../app/index.tsx", import.meta.url), "utf8");

const expectedTabs = ["Overview", "Journal", "Care", "My tanks", "Settings"];
for (const tab of expectedTabs) {
  assert.ok(source.includes(`label: "${tab}"`), `Missing navigation tab: ${tab}`);
  assert.ok(source.includes(`tab === "${tab}"`), `Missing screen branch for tab: ${tab}`);
}
assert.equal((source.match(/label: "(Overview|Journal|Care|My tanks|Settings)"/g) ?? []).length, 5,
  "Main navigation should expose exactly five tabs");

assert.ok(source.includes('accessibilityRole="tablist"'), "Navigation needs a tab-list role");
assert.ok(source.includes('accessibilityRole="tab"'), "Navigation items need tab roles");
assert.ok(source.includes("accessibilityState={{selected: tab === item.label}}"), "Selected tab state must be exposed");
assert.ok(source.includes('accessibilityRole="header"'), "Each screen needs an accessible heading");
assert.ok(source.includes('accessibilityLiveRegion="polite"'), "Screen heading changes should be announced");

for (const operation of ["saveTank", "saveTest", "saveTask", "saveLifeEntry", "openTankEditor", "openTestEditor", "openTaskEditor", "openLifeEditor", "archiveTank", "removeWaterTest", "removeTask", "removeLifeEntry", "deleteAllLocalData"]) {
  assert.ok(source.includes(`const ${operation} =`), `Missing expected create/update/delete flow: ${operation}`);
}
for (const repositoryOperation of ["tankRepository.update", "tankRepository.create", "waterTestRepository.update", "waterTestRepository.create", "maintenanceRepository.update", "maintenanceRepository.create", "inventoryRepository.update", "inventoryRepository.create", "waterTestRepository.remove", "maintenanceRepository.remove", "inventoryRepository.remove"]) {
  assert.ok(source.includes(repositoryOperation), `Missing persistence operation: ${repositoryOperation}`);
}

assert.ok(source.includes('accessibilityLabel="Loading your tanks"'), "Initial loading state must be announced");
assert.ok(source.includes('accessibilityRole="alert"'), "Errors must expose alert semantics");
assert.ok(source.includes('accessibilityLabel={"Retry after error: " + error}'), "Load errors need a retry action");
assert.ok((source.match(/<EmptyState/g) ?? []).length >= 5, "Expected empty states across the main app");

assert.ok(source.includes('behavior={Platform.OS === "ios" ? "padding" : "height"}'), "Modal keyboard avoidance must be configured for both platforms");
assert.ok(source.includes('automaticallyAdjustKeyboardInsets={Platform.OS === "ios"}'), "iOS modal forms must adjust scroll insets for the keyboard");
assert.ok(source.includes('keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}'), "Modal forms need platform-appropriate keyboard dismissal");
assert.ok(source.includes('keyboardShouldPersistTaps="handled"'), "Form scroll views must preserve input and button taps");
assert.ok(source.includes('onRequestClose={() => { if (!saving) setModal(null); }}'), "Form modal must support platform back dismissal without interrupting a save");
assert.ok(source.includes('onRequestClose={() => setFishDetailId(null)}'), "Fish detail modal must support platform back dismissal");
assert.ok(source.includes('accessibilityViewIsModal'), "Modal content must be exposed as modal content");
assert.ok(source.includes('accessibilityState={{selected:active}}'), "Selectable controls must expose selected state");

console.log("Navigation and interaction accessibility contract passed.");
