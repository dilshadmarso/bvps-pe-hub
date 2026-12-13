# BVPS PE Hub — Polished dashboard update

Apply over the Timetable & Workload update (with Venue API v1.2 already deployed).

1. Stop Vite with Ctrl+C. Upload this ZIP to the Codespaces project root.
2. Run `unzip -o BVPS_PE_Hub_Polished_Dashboard_Update.zip`.
3. Run `npm run build` and `VITE_TEST_API_MODE=0 npm test`.
4. Run `npm run dev -- --host 0.0.0.0 --bypass-lock` and open the private preview.

The patch does not replace .env.local, dependencies, API scripts, or visual assets.

## Design
- Retain navy styling; standardise typography and contrast. Local Inter if installed, system sans-serif fallback. Body 16px, section headings 18px, secondary timetable text 12–13px.
- Home: compact weather strip, prioritised PE notes, next commitment, compact timetable and grouped venue allocations. No SOW content on Home.
- My Week: aligned five-day timetable with dotted half-hour grid, gaps, duration-based blocks and stacked workload. Horizontal scroll on small screens.
- PE classes link to the relevant level's weekly SOW; other entries open details.
- Existing timetable categories, shared venues and swimming handling retained.

## Environmental data
The Home weather panel requests official public NEA data for temperature, West PSI, WBGT, two-hour forecast and lightning observations. Forecast imagery is not a live observed condition. The opening cinematic remains a labelled visual preview. Lightning distance is approximate and is not a lightning alert or an all-clear; use school safety procedures.

The old campus reference is Bukit Batok Street 21 (1.34591, 103.75346). BVPS is relocating in 2027; to avoid displaying a misleading distance, the app requires an explicit verified campus reference from 1 Jan 2027. Once school coordinates are verified, add these two optional variables to the existing .env.local (do not delete the existing variables):

```
VITE_CAMPUS_LAT=<verified campus latitude>
VITE_CAMPUS_LON=<verified campus longitude>
```

Restart Vite. Do not use unverified coordinates. Official links remain available.

## Verification and limitations
47 TypeScript files passed syntax transpilation checks, and 17 dependency-free core assertions passed. Full TypeScript compilation, Vitest and browser testing remain to be run in Codespaces because npm dependencies are unavailable here. The official lightning live response could not be retrieved in the research environment; connectivity and actual response format still need testing. The current environment configuration is development-only, with no production school data access. Existing API security and npm advisories remain unresolved.
