# Phase 2A: starter learning path

This bounded increment adds a validated prerequisite graph for all four available lessons, recommended next lesson, prerequisite links and a dashboard path. Prerequisites are advisory; exploratory access and the existing practice completion model are preserved. No new lessons, authoritative grades or cloud schema changes are included. The remaining 716 planned topic slots are not implemented.

Validation: run `node --test tests/*.test.mjs` and `node --check site/app.mjs`. Six new unit tests cover graph coverage, ordering, out-of-order completion, unknown prerequisites, cycles and duplicate/missing entries. Browser rendering, OAuth and live database verification remain separate gates. Do not treat local practice progress as a credential.

Next bounded increments: lesson schema and authored content, richer assessment feedback, revision scheduling and persistence, then authenticated integration verification. No public deployment or paid resources are authorized by this change.
