# BVPS PE Hub Mock PWA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first real, installable BVPS PE Hub as a polished React/Vite PWA using mock data only, matching the approved teacher-first dashboard and cinematic visual direction.

**Architecture:** A single-page React app with feature-focused components and a small mock-data adapter layer. The UI is fully functional without live services; later SOW, venue, weather, assessment and notification APIs can replace the mock adapters without redesigning screens. Firebase Hosting is the deployment target, but Firebase data/auth services are not required in this phase.

**Tech Stack:** React, TypeScript, Vite, CSS modules/custom CSS, vite-plugin-pwa, Vitest, React Testing Library, Firebase Hosting CLI/config only.

**Spec:** `/mnt/data/BVPS_PE_Hub_Build_Spec.md`

## Global Constraints

- Five bottom tabs: Home, SOW, Assessment, Apps, More.
- Home is a live dashboard, not a duplicate launcher.
- Venue flow is exactly: My Next Venue → My Day → My Week → All Venues.
- Venue cards prioritise Venue → Class → Teacher → Time.
- SOW never infers learning area from venue/timetable.
- Teacher selection is local-only in Phase 1; no login/PIN.
- All school data is mock data in this build.
- Weather intro is 3–4 seconds, plays once per session, does not continuously loop.
- Visual design must be premium/cinematic/professional, not childish or generic-flat.
- Real school photos must be replaceable later without layout changes.
- App must remain fast to scan on a phone.

## Review Focus

- Very small phones (320–360 px): navigation and venue cards remain readable without text collisions.
- Shared venues: multiple class/teacher pairs remain obvious and do not collapse into ambiguous text.
- Missing mock content: empty SOW/assessment/notes states remain intentional rather than broken-looking.
- Teacher identity change: all personalised views update together and the selection persists locally.
- Reduced-motion preference: cinematic launch degrades gracefully and never blocks access to Home.

---

### Task 1: App Shell, PWA Foundation, and Navigation

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`
- Create: `src/components/navigation/BottomNav.tsx`
- Create: `src/components/navigation/BottomNav.test.tsx`
- Create: `src/features/home/HomePage.tsx`
- Create: `src/features/sow/SowPage.tsx`
- Create: `src/features/assessment/AssessmentPage.tsx`
- Create: `src/features/apps/AppsPage.tsx`
- Create: `src/features/more/MorePage.tsx`
- Create: `public/icons/` placeholder app icons
- Create: `firebase.json`
- Create: `.firebaserc.example`

**Interfaces:**
- Produces: `type AppTab = 'home' | 'sow' | 'assessment' | 'apps' | 'more'`
- Produces: `<BottomNav activeTab onChange />`
- Later tasks consume the page shells and design tokens.

- [ ] **Step 1: Write failing navigation tests**

Test that all five labels render, Home is active by default, and selecting Assessment calls `onChange('assessment')`.

- [ ] **Step 2: Run the navigation test and verify RED**

Run: `npm test -- BottomNav.test.tsx`
Expected: FAIL because `BottomNav` does not exist.

- [ ] **Step 3: Implement the minimal app shell and five-tab navigation**

Create the Vite React/TypeScript scaffold, `AppTab`, page shells, design-token files and bottom navigation. Keep labels exactly as specified.

- [ ] **Step 4: Add PWA configuration**

Configure `vite-plugin-pwa` with app name `BVPS PE Hub`, standalone display, theme/background colours, service-worker generation and placeholder icons.

- [ ] **Step 5: Add Firebase Hosting configuration**

Configure SPA rewrites to `/index.html`; do not add Firestore/Auth/Functions in this phase.

- [ ] **Step 6: Verify GREEN and build**

Run: `npm test -- BottomNav.test.tsx && npm run build`
Expected: test PASS and Vite build exits 0.

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "feat: scaffold BVPS PE Hub PWA shell"
```

---

### Task 2: Mock Data Domain and Teacher Profile

**Files:**
- Create: `src/data/types.ts`
- Create: `src/data/mockData.ts`
- Create: `src/data/mockData.test.ts`
- Create: `src/features/profile/teacherProfile.ts`
- Create: `src/features/profile/teacherProfile.test.ts`
- Create: `src/features/profile/TeacherPicker.tsx`

**Interfaces:**
- Produces: `Teacher`, `ScheduleLesson`, `VenueStatus`, `SowWeek`, `AssessmentItem`, `WeatherSnapshot`, `PeNote` types.
- Produces: `getTeacherProfile(): string | null`, `setTeacherProfile(initials: string): void`, `clearTeacherProfile(): void`.
- Produces: mock selectors such as `getTeacherDay(initials, day)`, `getTeacherWeek(initials)`, `getNextLesson(initials, now)`.
- Home/SOW tasks consume these selectors rather than raw arrays.

- [ ] **Step 1: Write failing selector/profile tests**

Cover teacher persistence, next-lesson selection, day ordering, and a teacher with no remaining lesson.

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- mockData.test.ts teacherProfile.test.ts`
Expected: FAIL because modules/selectors do not exist.

- [ ] **Step 3: Implement focused domain types and mock selectors**

Use realistic BVPS-style initials/classes/venues but keep data explicitly mock. Include at least one shared-venue example and one empty-state example.

- [ ] **Step 4: Implement local teacher persistence and first-use picker**

Use `localStorage` key `bvps-pe-hub.teacher`.

- [ ] **Step 5: Verify GREEN**

Run: `npm test -- mockData.test.ts teacherProfile.test.ts`
Expected: all tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/data src/features/profile
git commit -m "feat: add mock PE data and teacher profile"
```

---

### Task 3: Cinematic Home Dashboard and Weather Intro

**Files:**
- Create: `src/features/weather/WeatherIntro.tsx`
- Create: `src/features/weather/WeatherIntro.test.tsx`
- Create: `src/features/home/NextVenueHero.tsx`
- Create: `src/features/home/QuickStatus.tsx`
- Create: `src/features/home/PeNotesTicker.tsx`
- Modify: `src/features/home/HomePage.tsx`
- Create: `src/features/home/HomePage.test.tsx`
- Create: `src/styles/cinematic.css`
- Create: `public/media/weather/README.md`

**Interfaces:**
- Consumes: `WeatherSnapshot`, teacher selectors, venue selectors from Task 2.
- Produces: `<WeatherIntro condition reducedMotion onComplete />`.
- Produces: `<NextVenueHero lesson />` with entry points to Day/Week/All views.

- [ ] **Step 1: Write failing weather-intro tests**

Assert that normal motion shows the intro then calls `onComplete`; reduced-motion skips cinematic timing and exposes Home immediately.

- [ ] **Step 2: Write failing Home hierarchy tests**

Assert Venue text is rendered before/stronger than class/teacher semantically, no duplicate SOW/Assessment/Apps launcher grid exists, and the dashboard includes weather/status + notes.

- [ ] **Step 3: Run tests and verify RED**

Run: `npm test -- WeatherIntro.test.tsx HomePage.test.tsx`
Expected: FAIL because cinematic/dashboard components do not exist.

- [ ] **Step 4: Implement the launch experience**

Use layered CSS/canvas-compatible placeholders for sunny/cloudy/rain/storm/haze. Keep the component API asset-agnostic so production WebM/3D clips can replace placeholders later. Session key: `bvps-pe-hub.weatherIntroSeen`.

- [ ] **Step 5: Implement the teacher-first Home dashboard**

Order: date/term/week → compact weather/PSI/lightning → Next Venue hero → micro/macro venue controls → available venues → PE notes. Do not duplicate bottom-nav destinations.

- [ ] **Step 6: Verify GREEN and mobile layout**

Run: `npm test -- WeatherIntro.test.tsx HomePage.test.tsx && npm run build`
Expected: PASS and build exits 0.

- [ ] **Step 7: Commit**

```bash
git add src/features/weather src/features/home src/styles public/media
git commit -m "feat: build cinematic teacher dashboard"
```

---

### Task 4: Venue Micro-to-Macro Experience

**Files:**
- Create: `src/features/venues/VenueFlow.tsx`
- Create: `src/features/venues/VenueCard.tsx`
- Create: `src/features/venues/VenueFlow.test.tsx`
- Create: `src/features/venues/venueColours.ts`
- Create: `src/features/venues/venueColours.test.ts`

**Interfaces:**
- Consumes: Task 2 schedule selectors.
- Produces: `type VenueScope = 'next' | 'day' | 'week' | 'all'`.
- Produces: `<VenueFlow teacher initialScope onClose />`.
- Produces: `<VenueCard lesson|sharedLessons />`.

- [ ] **Step 1: Write failing scope-transition tests**

Assert exact progression/labels: My Next Venue, My Day, My Week, All Venues.

- [ ] **Step 2: Write failing shared-venue/card tests**

Assert each class + teacher pair appears separately and venue remains the card’s primary heading.

- [ ] **Step 3: Write failing colour-map tests**

Pin stable colour tokens for Hall, Basketball Court, Netball Court, Courtyard, Hopscotch, Meeting Deck and Classroom; unknown venues use a neutral fallback.

- [ ] **Step 4: Run tests and verify RED**

Run: `npm test -- VenueFlow.test.tsx venueColours.test.ts`
Expected: FAIL because venue modules do not exist.

- [ ] **Step 5: Implement VenueFlow and VenueCard**

My Day/My Week are time-first; All Venues supports dense same-time rows with horizontally scrollable fixed-width cards rather than shrinking text.

- [ ] **Step 6: Verify GREEN**

Run: `npm test -- VenueFlow.test.tsx venueColours.test.ts && npm run build`
Expected: PASS and build exits 0.

- [ ] **Step 7: Commit**

```bash
git add src/features/venues
git commit -m "feat: add micro-to-macro venue experience"
```

---

### Task 5: SOW, Assessment, Apps, and More Experiences

**Files:**
- Modify: `src/features/sow/SowPage.tsx`
- Create: `src/features/sow/SowPage.test.tsx`
- Create: `src/features/sow/SowDetail.tsx`
- Modify: `src/features/assessment/AssessmentPage.tsx`
- Create: `src/features/assessment/AssessmentPage.test.tsx`
- Modify: `src/features/apps/AppsPage.tsx`
- Create: `src/features/apps/AppToolCard.tsx`
- Modify: `src/features/more/MorePage.tsx`
- Create: `src/features/more/SettingsPanel.tsx`

**Interfaces:**
- Consumes: mock SOW/assessment data and teacher profile from Task 2.
- Produces: SOW `My Levels | All Levels` drill-down.
- Produces: modular assessment-card contract suitable for future rubric adapters.
- Produces: Apps cards with replaceable art slot (`imageSrc`/future 3D asset).

- [ ] **Step 1: Write failing SOW tests**

Assert My Levels filters by selected teacher, All Levels exposes P1–P6, periods are visible, and tapping a learning area reveals the full activity text.

- [ ] **Step 2: Write failing Assessment tests**

Assert mock rubric cards render modularly and an empty dataset shows a deliberate empty state.

- [ ] **Step 3: Run tests and verify RED**

Run: `npm test -- SowPage.test.tsx AssessmentPage.test.tsx`
Expected: FAIL because functionality is incomplete.

- [ ] **Step 4: Implement SOW without timetable inference**

All displayed SOW content must come only from the SOW mock adapter.

- [ ] **Step 5: Implement Assessment shell and Apps artwork slots**

Keep assessment structures generic enough for future rubric/data adapters. Apps starts with NAPFA plus future-tool placeholders.

- [ ] **Step 6: Implement More → Links + Settings**

Settings must include teacher-change control and reduced-motion preference; placeholder future rows may show sync/original Excel as disabled/coming later, not live.

- [ ] **Step 7: Verify GREEN**

Run: `npm test -- SowPage.test.tsx AssessmentPage.test.tsx && npm run build`
Expected: PASS and build exits 0.

- [ ] **Step 8: Commit**

```bash
git add src/features/sow src/features/assessment src/features/apps src/features/more
git commit -m "feat: add SOW assessment apps and more tabs"
```

---

### Task 6: Installability, Offline Shell, Accessibility, and Final Mock Release

**Files:**
- Create: `src/App.integration.test.tsx`
- Modify: `vite.config.ts`
- Modify: `src/styles/global.css`
- Create: `README.md`
- Create: `docs/mock-data-contract.md`

**Interfaces:**
- Consumes: all prior tasks.
- Produces: installable production build and documented adapter contracts for future live services.

- [ ] **Step 1: Write failing integration tests**

Cover: first-use teacher selection → Home → Venue Day → SOW → Assessment → Apps → More; changing teacher updates personalised views; reduced-motion keeps Home immediately usable.

- [ ] **Step 2: Run integration tests and verify RED**

Run: `npm test -- App.integration.test.tsx`
Expected: FAIL on any missing integration wiring.

- [ ] **Step 3: Complete PWA/offline-shell configuration**

Precache only shell/static visual assets and mock JSON/module bundle. Do not claim live-data offline support in this phase.

- [ ] **Step 4: Add accessibility and small-screen hardening**

Ensure visible focus states, 44px minimum tap targets where practical, semantic headings/buttons, adequate contrast and no horizontal body overflow at 320px. Horizontal scrolling is allowed only inside designated venue rows.

- [ ] **Step 5: Document future adapter boundaries**

`docs/mock-data-contract.md` must map each mock selector to the future source: SOW Apps Script, Lesson Register API, weather/PSI/lightning, assessment source and FCM.

- [ ] **Step 6: Run full verification**

Run: `npm test && npm run build`
Expected: all tests PASS, build exits 0 with generated PWA assets/service worker.

- [ ] **Step 7: Smoke-test production preview**

Run: `npm run preview -- --host 0.0.0.0`
Expected: app loads directly on each SPA route/state without console-breaking errors; install metadata is present.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "feat: complete BVPS PE Hub mock PWA"
```

## Post-Plan Live-Data Sequence

These are deliberately **not** part of this mock-PWA plan. After the UI is approved, create separate plans for:

1. SOW Apps Script adapter integration.
2. Venue/Lesson Register sync and availability API.
3. Live Singapore weather/PSI/lightning + production weather media selection.
4. Assessment upload/data adapter.
5. Firebase Cloud Messaging push notifications.

