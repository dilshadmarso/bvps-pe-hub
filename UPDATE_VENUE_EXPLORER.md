# BVPS PE Hub — Venue Explorer update

Apply on top of Dashboard & Calendar Update. This is an overlay ZIP containing only changed/new files. No files need deleting. It does not include `.env.local`, `.git`, school timetable data, API URLs, node_modules, or a dependency/lockfile update.

```sh
unzip -o BVPS_PE_Hub_Venue_Explorer_Update.zip
npm run build
npm test
npm run dev -- --host 0.0.0.0 --bypass-lock
```

Stop any previous server with Ctrl+C; use a separate terminal for other commands. Tests now disable live API mode in Vitest's test mode even if the local development configuration enables it. Use a private forwarded port. Review `git status` and verify `git check-ignore .env.local` before any commit. Do not use real school data with public endpoints pending an approved access arrangement.

## Changes
- Home: combined lesson blocks retained, daily counts, weekly teaching-level SOW summary, actual closure alerts, time selector and duration, venue allocations including every class and teacher.
- All venues → Daily, Weekly, Find venue. Weekly can show a single venue or all venues in stacked grids, with unallocated highlights. Find venue checks the full interval. Status is based on recorded allocations, not capacity or a guarantee of physical availability. Multiple allocated classes are not a conflict by themselves.
- Known venue closures override the label while preserving the overlapping classes. No timetable or an empty timetable cannot establish that a venue is free. Warnings prevent unallocated claims. No publication flag exists for partially completed sheets; absence of a warning cannot prove publication completeness.
- Time defaults to actual Singapore time on the selected current school day, otherwise 07:30 planning time. Manual time persists until Now/Reset. The current timetable range is 07:30–13:30, using the previously tested 30-minute grid. Outside this range, unallocated status is not asserted.
- 2027 holiday and off-in-lieu dates marked, based on https://stu.org.sg/index.php/public-holidays-moe-school-holidays-for-2027/ and https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027 . School-specific events and staggered opening days still require timetable/notes confirmation. Dates outside 2027 have no verified calendar.
- SOW: weekly and term overview, activity/learning area search, my/all levels. Term overview makes up to ten sequential requests using the existing read API only, and marks failures unavailable. No change to Google Sheets or progress tracking.
- Response timestamps reflect API response generation (not the last actual spreadsheet edit). Refresh remains manual for schedule/SOW.
- External apps: optional `VITE_P4_NAPFA_URL` and `VITE_P6_NAPFA_URL` in `.env.local`; only use approved HTTPS URLs without embedded credentials. They are visible to browser users. No student data fetched. Rubric reference filters/search use clearly labelled existing sample content pending actual approved rubrics. Actual SOW resource links require a source/configuration.
- Environmental information: air temperature from Clementi Road station and West-region 24-hour PSI via public NEA/MSS data.gov.sg v2 APIs; age checks, timestamps and unavailable state. Refresh every five minutes when home is open. Actual browser API connectivity not verified. WBGT and lightning use official links, not unverified local alerts; weather animation remains an explicitly labelled preview. Follow school safety procedures. No safety clearance is inferred from these data.
- Security: no changes to API access or existing write operations, no new school-data storage. Production build remains demo for school data. Authentication, school approval, SOW write protection and dependency audit fixes remain pending.

## Verification
42 TS/TSX source/test files passed syntax transpilation before the environment test was added; final source syntax count is 43. 23 direct assertions exercised actual transpiled calendar, venue and environmental logic. Added eight Vitest cases (six allocation, two environment); the full application build, automated test suite and browser regression still require Codespaces. No new dependencies.
