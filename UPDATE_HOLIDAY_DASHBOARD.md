# Holiday dashboard update

Apply over the tested personal-testing release, including the production live-data change. The patch does not replace PersonalSchedule.tsx, so the TypeScript fix applied in Codespaces remains intact.

- Remove the development API test label; retain loading, connection errors and timetable warnings.
- Collapse calendar navigation into a teacher-facing Change week control, retaining refresh and planning.
- Holiday dashboard follows Singapore date, shows the next configured regular school day and countdown; weekends and known holiday dates are recognised. The regular school dashboard returns on a school day.
- My Week, Venue Planner, SOW and PE Resources remain accessible; planning opens the upcoming week's normal dashboard. Live environmental readings and PE notes remain visible.
- Existing production environment variables remain unchanged. API endpoints are not embedded in the patch.
- Calendar uses the existing 2027 term/holiday table (not independently reverified in this update), with a configurable schoolClosures map in calendar.ts. No school-specific dates supplied. 2028 calendar not yet configured; no invented countdown. The app still uses 2027 planning data until the calendar is extended.
- Local checks: six TypeScript files syntax-transpiled and ten calendar logic assertions passed. Full build, Vitest and browser checks must be run in Codespaces. The patch adds six Vitest cases.

Installation: unzip -o BVPS_PE_Hub_Holiday_Dashboard_Update.zip, then npm run build and VITE_TEST_API_MODE=0 npm test. Commit only listed files after successful checks, then push main. Vercel redeploys automatically. Confirm actual holiday dashboard and planning shortcuts on phone and desktop.
