# Data Model (Logical)

All records have stable UUID identifiers. User-owned records gain an owner ID only when accounts/cloud sync are introduced.

## Tank
- id, name, volume_value, volume_unit (L | US_GAL), water_type (FRESHWATER), setup_date, notes, photo_uri, created_at, updated_at, archived_at

## WaterTest
- id, tank_id, tested_at, pH, ammonia_mg_l, nitrite_mg_l, nitrate_mg_l, temperature_c, test_kit, notes, created_at
- Each measurement is nullable: a partial test is valid.
- Store values as numeric decimals; preserve precision appropriate to the test kit.

## MaintenanceTask
- id, tank_id, title, category, due_at, recurrence_rule, completed_at, notes, created_at, updated_at
- Recurrence must be explicit and editable; do not assume every aquarium needs the same schedule.

## LivestockEntry
- id, tank_id, common_name, scientific_name, quantity, added_at, notes, photo_uri, archived_at

## PlantEntry
- id, tank_id, common_name, scientific_name, quantity_or_coverage, added_at, notes, photo_uri, archived_at

## InterpretationRecord (future)
- id, water_test_id, rule_set_version, context_snapshot, severity, explanation, source_references, created_at
- Never overwrite historical interpretations silently when rules change.

## Relationships
- Tank 1 → many WaterTest
- Tank 1 → many MaintenanceTask
- Tank 1 → many LivestockEntry
- Tank 1 → many PlantEntry

## Integrity rules
- Deleting/archiving a tank must not silently orphan records.
- Validate measurement ranges for input errors, but distinguish impossible input from unusual real-world readings.
- Never coerce missing values to zero.
- Units must be stored and displayed explicitly.
- Record edit history or updated_at for mutable records.