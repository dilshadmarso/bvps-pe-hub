# BVPS PE Hub — data integration preview

Run `npm install`, then `npm run dev -- --host 0.0.0.0`. If an old Vite server is already running, open its port or stop it first. Keep forwarded ports private.

Default mode uses synthetic timetable and SOW entries, with simulated weather clearly marked. The existing UI and animation assets are retained. The teacher picker is not authentication. Do not use for safety decisions.

Optional test API mode: copy `.env.example` to `.env.local` (ignored by Git), set `VITE_TEST_API_MODE=1` and supply the two **synthetic test sheet** Apps Script `/exec` URLs. Restart Vite. The controls allow manual year/term/week selection and refresh. Only development mode can use these endpoints; production builds remain demo-only. VITE variables are visible in browser source, not secrets. Never use real school data in this mode. No API response is persisted to local storage; only teacher selection and motion preferences are stored. The app performs GET requests only. Actual browser CORS and deployment access must be tested in Codespaces. Do not expose the SOW write endpoint; existing Apps Script deployments need separate security review.

Availability is timetable-based only; unresolved warnings suppress available claims. Automatic school calendar, live weather, staff authentication and approved hosting remain outstanding. A week selected manually is shown against Singapore day/time in test mode, not automatically inferred from the school calendar.

Run `npm run build` and `npm test` to verify locally.

## Dashboard and calendar update
- Consecutive periods merge for display only when day, teacher, class, venue and week match and the periods touch. Raw API records remain unchanged.
- 2027 term dates: 4 Jan–12 Mar, 22 Mar–28 May, 28 Jun–3 Sep, 13 Sep–19 Nov. Calendar source: https://stu.org.sg/index.php/public-holidays-moe-school-holidays-for-2027/ . Singapore timezone. Outside terms, selects the next term for planning (last week after the academic year). Manual selectors remain available. Public holidays and school-specific exceptions are not automatically suppressed; check school notices. Update calendar data for future years.
- Day preview and venue time picker, clear status and closure reasons. “Unallocated” only describes timetable records, not physical availability or permission to use a venue.
- Weather preview in Settings is simulated, not a safety alert.
- Keep existing .env.local in Codespaces. Do not commit API endpoints or school data. Development API test mode is not authentication; production remains demo-only. Do not deploy real school data until access controls and write endpoints have been reviewed.
