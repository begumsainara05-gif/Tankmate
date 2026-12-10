# Safety and Water-Parameter Guidance

## Purpose
Tankmate records measurements and provides educational context. It does not diagnose disease, certify that water is safe, or prescribe treatment/dosing.

## Critical rule
There is no single universal safe range for every freshwater aquarium. Interpretation depends on species, life stage, water source, pH, temperature, tank maturity, acclimation, plants, test method, and other conditions.

## MVP behavior
- Prefer neutral display of the measured value and unit.
- Do not show red/green “safe/unsafe” states based on a single generic threshold.
- If a rule is later added, show the rule's assumptions, applicable species/setup, source, review date, and uncertainty.
- Explain that test kits vary and users should follow their kit's instructions.
- For concerning readings or animal distress, advise checking with an experienced aquarist or qualified aquatic veterinarian; avoid specific medication or chemical dosing instructions.
- Never infer causation from a single reading or claim that a parameter caused a loss.

## Data quality
- Keep pH unitless; record ammonia, nitrite, and nitrate in mg/L unless a future feature explicitly supports another unit.
- Temperature must carry °C or °F at input and be normalized only with explicit conversion.
- A blank measurement is unknown, not zero.
- Keep test date/time and test method where possible.

## Review requirement
Any future interpretation engine must be reviewed against reputable, current aquarium science sources and tested across representative species and tank types before release.