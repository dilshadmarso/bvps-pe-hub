# BVPS PE Hub – consolidated personal testing update

Apply over the Polished Dashboard update. No `.env.local`, dependencies, Apps Script, source spreadsheet or credentials included or changed.

```sh
unzip -o BVPS_PE_Hub_Personal_Testing_Update.zip
npm run build
VITE_TEST_API_MODE=0 npm test
npm run dev -- --host 0.0.0.0 --bypass-lock
```

Stop the previous dev server before applying the update. Hard-refresh the preview.

## Changes
- Weekly workload includes all scheduled categories (PE/swimming, other teaching, duties/programmes, other commitments). Empty gaps do not count. It is a timetable measure, not a measure of teacher effort.
- My Week: five columns and one time axis, responsive height, abbreviated venue labels, dotted gridlines, tap blocks for details. Workload and calendar controls expand separately. Small screens, longer timetables, larger text or expanded controls may need vertical scrolling.
- Venue Planner replaces All Venues in navigation; Classroom, Swim and the test-only Fitness Corner are excluded from shared venue discovery, not removed from lesson records. Other venue names remain dynamic.
- Live period boundaries in Home and Planner. Home after-school preview chooses the next non-holiday day within the loaded week; if none is available, stays on the selected day in planning mode. Cross-week automatic next-day fetching is not implemented. Planner uses the recorded period range; longer durations are constrained to fit.
- Visible Back to Home / Back to SOW buttons, browser history for tab, venue and SOW drill-down navigation. Calendar selections persist in the provider; some local view selections reset on remount.
- Personalise PE Hub in More: dark/light/system, text density, reduced motion, default weekly filter, optional workload, quote and gridlines. Empty time gaps always retain their position. SOW level is remembered per selected teacher. Preferences are local to the browser/device, not synchronised. App favourites and custom ordering are not implemented.

## Verification status
- TypeScript syntax transpilation and 19 dependency-free core assertions (workload, venue classification, time boundaries, preferences) passed during packaging. Added Vitest regression cases, not executed here.
- Full build, Vitest suite, browser/mobile rendering, theme contrast, native back behaviour and real API testing remain pending: offline npm cache lacks dependencies.
- Test with sanitised records in Codespaces. Existing live API security, campus coordinates/lightning schema verification, and school ICT approval are still required before sharing the app. Do not publish this development build or embed real school API URLs in a public build.
