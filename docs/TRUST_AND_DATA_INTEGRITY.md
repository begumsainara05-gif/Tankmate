# Trust and Data Integrity

Tankmate is intended to help people care more consistently for living animals. Trust is a product requirement, not a marketing claim.

## Never claim more than the data supports
- A few test values cannot certify that fish are safe or healthy.
- Do not infer a disease, cause of death, or treatment from a journal entry.
- Do not use one universal threshold across all species and tank setups.
- Do not call a tank "healthy" based on a parameter snapshot.
- Distinguish an observation from an interpretation and show sources for any future interpretation.

## Measurement integrity
- Preserve the user's entered value and unit.
- Keep date/time for each test.
- Missing means not measured; it must never be stored or displayed as zero.
- Do not silently convert or round values in a way that changes their meaning.
- Make the test method or kit optional context for future interpretation.
- Allow partial water tests because hobbyists do not always measure every parameter.

## Freshness
- Every reading is historical, not a live sensor value.
- Show when the reading was recorded.
- Future features must not show a green "all clear" badge just because readings are recent.
- If a value is old, incomplete, or lacks context, say so plainly.

## Safe product boundaries
- Tankmate is not a veterinary service.
- Do not recommend chemical dosing, medication, or emergency treatment in the MVP.
- For concerning animal-health situations, encourage the keeper to consult a qualified aquatic veterinarian or a trusted experienced specialist.
- Future reference content must be reviewed, dated, species/setup scoped, and traceable to reputable sources.

## Storage and recovery
- Do not delete a tank's test history or care records when it is archived.
- Provide a way to restore archived tanks.
- Do not overwrite malformed or unknown-version local data automatically.
- Backup import validates the entire payload before writing and requires explicit confirmation before replacing local collections.
- Restore snapshots existing collections and attempts rollback if a write fails; this is best-effort, not a true multi-key transaction. Add fault-injection tests before relying on it as production-grade recovery.
- Keep an independent backup before restoring, especially while automated round-trip and interrupted-write tests are pending.
- Before cloud sync, define ownership, conflict handling, encryption in transit, authorization, and deletion.
