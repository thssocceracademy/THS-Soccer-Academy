# THS Soccer Academy

Current GitHub release: development preview only. Cloud login and student registration are intentionally disabled in the published HTML until authorization and privacy testing is complete.

# Chieftains Development Academy — Version 4.0 DEVELOPMENT STARTER

This package builds on v3.4. It is a **cloud-integration development build**, not a completed, approved or deployed student system.

## Confirmed progress

- Imported the exact v3.4 Academy interface into `index.html`.
- Added password-free email link registration and login in `cloud.js`.
- Added coach approval and roster-management operations through restricted database functions.
- Added per-player training record sync and coaching workspace sync to Supabase.
- Prepared a database schema with explicit Row Level Security, authenticated account ownership, and a protected staff authorization check.
- Preserved the transparent shield logo and previous soccer curriculum and UI.
- JavaScript syntax validation passed. **No Supabase project was available to test the SQL or real authentication. Browser smoke tests were blocked by the testing environment.**

## Status / unfinished

- NO live website and NO database created. The connected account has one organization named "THS Soccer" and zero projects; owner confirmation is needed before using that organization because this is intended to remain independent of the school.
- Supabase schema and login flow have **not** yet been exercised end-to-end against an actual project.
- Coach/staff account creation must be assigned by the project owner; registration cannot elevate its own role.
- Existing local JSON data is **not automatically imported**. Do not upload real player data.
- Player leaderboards across accounts, Realtime subscriptions, conflict handling, offline cloud synchronization, multi-team shared coach workspaces, and uploads/storage are not yet production-complete.
- Staff sleep visibility is structured around team-based policies but requires end-to-end access tests.
- Existing app functions with local-storage assumptions may still need fixes after real-world testing.
- Passwordless login requires HTTPS hosting and registered redirect URLs; opening `index.html` from a local file will not complete email sign-in.
- Under-13 registrations and storage of student sleep/recovery information require legal/privacy and district-policy review before anyone uses this with real students.

## After you confirm project ownership

1. Create a new **personally controlled** Supabase project in an organization you personally own, on an approved plan. Do **not** use a school-controlled organization without authorization.
2. Execute `01_database.sql` once via the Supabase migrations tool. Inspect existing tables before applying if the project isn't new.
3. Sign up your fictional coach through the development website and verify the email.
4. Verify the coach account UUID through the Supabase Auth dashboard, then manually assign the initial head coach role (see SQL example at end of migration). **Never grant this role to an unverified user.**
5. Copy `config.example.js` to `config.js`. Set only the project URL and **publishable** API key. Do not use service-role or secret keys in browser code.
6. Deploy `index.html`, `cloud.js`, and `config.js` to an HTTPS host, such as GitHub Pages. Add its exact HTTPS URL to Supabase Auth's URL allowlist and Site URL.
7. Test with separate fictional head coach, assistant, boys, girls, and Future Chieftains accounts, including a deliberate unauthorized cross-team request.
8. Audit database policies, upload controls, recovery sharing, synchronization, consent/legal obligations, and security before any real student onboarding.

## Files

- `index.html` — v3.4 Academy UI with v4 cloud connection points.
- `cloud.js` — cloud authentication, approval and basic persistence adapter.
- `config.example.js` — non-secret frontend configuration template.
- `01_database.sql` — initial schema and restrictive RLS policies.
- `Academy_v3_4_existing_demo.html` — original unconnected legacy prototype for comparison.

IMPORTANT: This is scaffolding for supervised development and testing. It has not passed a production privacy/security audit.