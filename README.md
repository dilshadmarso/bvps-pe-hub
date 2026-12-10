# BVPS PE Hub — data integration preview

Run `npm install`, then `npm run dev -- --host 0.0.0.0`. If an old Vite server is already running, open its port or stop it first. Keep forwarded ports private.

Default mode uses synthetic timetable and SOW entries, with simulated weather clearly marked. The existing UI and animation assets are retained. The teacher picker is not authentication. Do not use for safety decisions.

Optional test API mode: copy `.env.example` to `.env.local` (ignored by Git), set `VITE_TEST_API_MODE=1` and supply the two **synthetic test sheet** Apps Script `/exec` URLs. Restart Vite. The controls allow manual year/term/week selection and refresh. Only development mode can use these endpoints; production builds remain demo-only. VITE variables are visible in browser source, not secrets. Never use real school data in this mode. No API response is persisted to local storage; only teacher selection and motion preferences are stored. The app performs GET requests only. Actual browser CORS and deployment access must be tested in Codespaces. Do not expose the SOW write endpoint; existing Apps Script deployments need separate security review.

Availability is timetable-based only; unresolved warnings suppress available claims. Automatic school calendar, live weather, staff authentication and approved hosting remain outstanding. A week selected manually is shown against Singapore day/time in test mode, not automatically inferred from the school calendar.

Run `npm run build` and `npm test` to verify locally.
