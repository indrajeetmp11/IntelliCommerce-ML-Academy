# IntelliCommerce ML Academy

Phase 1 foundation for an open, browser-first machine learning academy. One retail intelligence capstone, six levels, 36 courses and 720 planned topic slots. Four starter lessons and one interactive gradient descent lab are implemented, not 720 completed lessons.

## Run locally (no npm install)

From the repository root: `python3 -m http.server 8000 --directory site`. Open http://localhost:8000. Node 22: `node --test tests/*.test.mjs`. Guest progress is browser-local and is not verified grading.

## Authentication and database (not activated)

Create a free Supabase project. Apply `supabase/migrations/202612140001_phase1.sql` to a test project first. Enable Google and GitHub OAuth in Supabase and register each provider callback shown in its dashboard. For Microsoft use the Azure provider. Set the exact app URL and allowed local/production redirect URLs in Supabase. Fill `site/config.json` with the Supabase HTTPS project URL and **publishable** key only. Never commit client secrets or service-role keys. Login buttons remain disabled without config. The pinned Supabase SDK is loaded only when configured; review and vendor it before production. Email authentication requires SMTP and is deferred. RLS migration requires integration testing with two independent accounts before enabling public registration. Client-saved progress is self-reported, not a certificate.

## Hosting

Cloudflare Pages static output directory: `site`; no build command. Review `site/_headers` and test on preview. Do not enable real accounts until OAuth, RLS, privacy and recovery checks pass. No paid dependency for guest mode.

## Roadmap

Phase 2: versioned lesson schema, prerequisites, assessments, account persistence tests and accessibility review. Phase 3: reusable lab engine, isolated Python runtime and 10 validated labs. Phases 4-9: 120 reviewed lessons per level, classical algorithms from scratch, forecasting, causal/graph/RL, deep learning, modern tabular and time-series foundation models, uncertainty, flow matching and MLOps. Phase 10: private beta, capacity/security review, then public launch. No unreviewed content or paid service activation.

## References

- https://cs229.stanford.edu/
- https://mml-book.github.io/
- https://www.statlearning.com/
- https://supabase.com/docs/guides/auth/social-sign-in/auth-google
- https://supabase.com/docs/guides/auth/social-sign-in/auth-github
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://developers.cloudflare.com/pages/configuration/headers/

## Status

Public source repository; Phase 1 preview, not a production training service. See `docs/PHASE1.md` for acceptance criteria and limitations. Contributions must be reviewed and tested.
