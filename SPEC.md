# BVPS PE Hub — Build Specification

## Goal
Build a polished, teacher-first Progressive Web App (PWA) for BVPS PE staff. The first production-style version will use mock data only so the UI/UX can be refined before connecting live SOW, venue, weather, assessment and notification data.

## Platform
- React + Vite
- Progressive Web App (installable on phone)
- Firebase Hosting (Spark/free tier initially)
- Existing Google Apps Script + Google Sheets retained as backend/data sources later
- Firebase Cloud Messaging reserved for push notifications later

## Primary Navigation
Five bottom tabs:
1. Home
2. SOW
3. Assessment
4. Apps
5. More

More contains:
- Links
- Settings

## Home Dashboard
Home is not a duplicate menu launcher. It is a live teacher dashboard.

Show:
- Current date / term / week
- Compact weather, PSI and lightning status
- Cinematic 3–4 second weather intro on launch, then fade into dashboard
- My Next Venue hero card
- Venue drill-down controls
- Available venues summary
- PE notes / venue-change ticker
- Contextual SOW or assessment status only when useful

## Venue Experience
Venue information follows micro → macro:
1. My Next Venue
2. My Day
3. My Week
4. All Venues

Visual hierarchy on schedule cards:
1. Venue — strongest / largest
2. Class — prominent
3. Teacher — strong badge/initials
4. Time — supporting information

Use familiar venue colours consistently.

Shared venue cards must clearly show all class + teacher pairs.

## SOW
Dedicated tab.

Structure:
- My Levels / All Levels
- Current term/week by default
- Select level
- Show all learning areas for the selected week
- Show periods for each learning area
- Tap learning area to view full activity text

Do not infer which learning area a teacher is teaching from venue/timetable data.

## Assessment
Dedicated tab.

Phase 1:
- Shell UI with mock assessment data
- Designed to later accept uploaded rubrics / assessment datasets
- Keep content modular so different PE assessment rubrics can be added without redesigning the app

## Apps
Dedicated tab for PE-related tools.

Initial examples:
- NAPFA
- Future PE utilities

Cards should use custom 3D artwork rather than generic flat icons.

## More
Contains:
- Links
- Settings
- Sync status later
- Original Excel link later
- Venue admin later if needed

## Visual Direction
- Premium, cinematic, modern
- Avoid generic flat dashboard styling
- Custom 3D art system
- Glass / depth / atmospheric lighting used carefully
- Professional rather than childish
- Real school/venue photos can replace placeholders next year without changing layout

## Weather Animation
On app launch:
- Play one 3–4 second cinematic weather scene
- Scene reflects current condition: sunny, cloudy, rain, thunderstorm, haze
- Fade seamlessly into Home dashboard
- Do not loop continuously
- Replay only on major weather-condition change or via a test control

Production weather effect should be independent of the base venue photo so real photos can be swapped later.

## Teacher Profile
- Teacher selects name once
- Store locally on device initially
- Use teacher identity to filter My Next Venue, My Day, My Week and My Levels
- No login/PIN in Phase 1

## Mock-Data-First Rule
The first real app build uses mock data for:
- Teacher schedule
- Venues
- SOW
- Assessment
- Weather/PSI/lightning
- Notes

Live connections are added only after the core app experience is approved.

## Future Live Connections
1. Existing SOW Apps Script API
2. Venue Lesson Register/API
3. Weather / PSI / lightning
4. Assessment data source
5. Firebase push notifications
6. Venue overrides / sync status

## Success Criteria
The app should let a PE teacher open it between lessons and immediately understand:
- Where am I going next?
- Which class am I teaching?
- What does my day/week look like?
- What venues are in use or available?
- What SOW/assessment information do I need?

The UI should feel visually distinctive and polished while remaining fast to scan on a phone.
