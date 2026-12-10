# Architecture Decision Log

## ADR-001 — Expo + React Native
**Status:** Accepted for MVP

Use Expo and React Native with TypeScript to target Android and iOS from one codebase. Revisit only if a demonstrated platform limitation requires a native module or a different framework.

## ADR-002 — Local-first before cloud sync
**Status:** Accepted for MVP

The first useful version should support private local record-keeping without forcing account creation. Cloud sync is deferred until data ownership, deletion, backup, and offline conflict behavior are designed.

## ADR-003 — No generic aquarium safety score
**Status:** Accepted

A single universal score or red/green threshold can mislead users because aquarium conditions vary. Display measurements, context, and carefully sourced educational information instead.

## ADR-004 — No monetization before product validation
**Status:** Proposed

Do not add subscriptions until real hobbyists demonstrate recurring value and willingness to pay. The free experience must remain useful and transparent.

## ADR-005 — No AI diagnosis in MVP
**Status:** Accepted

Avoid automated disease diagnosis, causal claims, and treatment/dosing recommendations. First build reliable records and transparent maintenance workflows.