# Phase 1 acceptance and agent workflow

Implemented: responsive static navigation, theme switching, searchable course catalog, four original starter lessons, quiz checks, guest progress, deterministic visual gradient descent, configurable social OAuth adapter, initial RLS schema, local unit tests and CI workflow. The dependency-free frontend is a deliberate initial choice; React and isolated Python execution are deferred until tooling can be installed and tested.

Not implemented: all 720 individual topic IDs/content, full prerequisite engine, authoritative assessment, administrator portal, email signup, live provider integration, real database policy tests, public deployment, and complete ML algorithm library integration. No student data is required for guest use. Do not call Phase 1 production-ready until live OAuth and RLS verification pass.

## Independent review gates

1. Curriculum agent: stable IDs, prerequisite DAG, no duplicate topics, sources and license records.
2. Mathematics/ML agents: derivations, reference comparisons and edge cases.
3. Visual agent: deterministic traces, keyboard and reduced-motion controls.
4. Frontend/backend agents: responsive UI, authenticated state, RLS and error handling.
5. Assessment agent: valid questions and explanations, server grading for certificates.
6. QA/research agents: independent tests and source verification, no invented benchmarks.
7. DevOps agent: preview, free-tier quotas, rollback, no secrets in source.

One issue and one bounded branch per task. Require independent review and successful checks before dependent changes. Owner approves deployment and paid services. These are proposed roles, not running agents.

## Local verification

Node 22: 11 unit tests passed and application syntax checked. Chromium launched but browser navigation was blocked by the execution environment (ERR_BLOCKED_BY_ADMINISTRATOR); browser smoke suite is supplied but not passed. npm and direct GitHub network access unavailable. Live OAuth, PostgreSQL and deployed headers have not been tested.
