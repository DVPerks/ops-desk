# OpsDesk — Project Design Specification v1.2

**Status:** December 6, 2026 — OPS-003 dashboard in progress; OPS-002 shell implemented with outstanding QA. Implementation and verification are tracked separately.  
**Stack:** React, TypeScript, Vite, React Router (Data Mode), Tailwind CSS v4, Lucide React, Recharts; planned Node.js, Express, PostgreSQL.  
**Purpose:** A portfolio-quality enterprise incident management application, built incrementally.

## 1. Product requirements (PRD)

OpsDesk gives an organization's IT team a central place to report, assign, investigate, resolve and track technical incidents. Example: an employee cannot access an internal application, reports the issue, a manager assigns an analyst, and the team records investigation and resolution.

### Users and permissions

| Role | Intended permissions |
| --- | --- |
| Reporter | Create incidents; view and comment on their own incidents |
| Analyst | View team incidents; update and comment on assigned incidents |
| Manager | View and manage team incidents; assign work; monitor team statistics |
| Administrator | Manage users, teams and permissions; access organization-wide records |

These are proposed defaults. Enforce permissions at the API, including record-level access; UI visibility is not security.

### Incident lifecycle

Open → Assigned → In Progress → Resolved → Closed. A closed incident may be reopened into In Progress by an authorized manager or administrator (with an assignee and a recorded reason). Every status transition records actor and timestamp. Assignment requires an assignee in the owning team. Resolution requires a resolution summary. Detailed transition rules can be refined before backend implementation.

### Functional backlog

| ID | Requirement | Release |
| --- | --- | --- |
| FR-01 | Responsive app shell, navigation | Foundation |
| FR-02 | Dashboard with incident statistics | MVP |
| FR-03 | Create and view incidents | MVP |
| FR-04 | Edit, assign and update incidents | MVP |
| FR-05 | Search, filter, sort and paginate incidents | MVP |
| FR-06 | Comments and incident activity history | MVP |
| FR-07 | Authentication | MVP |
| FR-08 | Role-based and record-level permissions | MVP |
| FR-09 | User and team management | MVP |
| FR-10 | Persistent PostgreSQL database | MVP |
| FR-11 | Interactive Kanban board | Advanced |
| FR-12 | Real-time notifications | Advanced |
| FR-13 | Analytics and reporting | Advanced |
| FR-14 | System audit logs | Advanced |
| FR-15 | Concurrent edit conflict handling | Advanced |

### Non-functional requirements

- Keyboard-operable UI, semantic landmarks, accessible names, visible focus, adequate contrast, non-color status indicators; target WCAG 2.2 AA.
- Responsive desktop, tablet and mobile layout; no page-wide horizontal overflow (wide data tables may use a labeled scroll container).
- Strict TypeScript; runtime validation at untrusted data boundaries; no unnecessary `any`.
- Loading, empty, error and success states for asynchronous views.
- API authorization, parameterized database queries and secrets kept out of source control when backend is introduced.
- Automated tests for critical workflows and permissions, and documented setup and architecture.
- Use fictional users and incidents in public demos; no real personal or organization data.

## 2. UI/UX design specification

### Information architecture

| Route | Page | Purpose | Current scope |
| --- | --- | --- | --- |
| `/` | Dashboard | Summary, recent incidents, activity | Implemented with mock data; chart work in progress |
| `/incidents` | Incidents | Searchable/filterable table | Placeholder |
| `/incidents/new` | Create incident | Report an issue | Later |
| `/incidents/:incidentId` | Incident details | Investigate, assign, comment, resolve | Later |
| `/teams` | Teams | Teams and members | Placeholder |
| `/users` | Users | User administration | Placeholder |
| `/settings` | Settings | Preferences and settings | Placeholder |
| `/login` | Login | Authentication, outside app shell | Later |
| `/analytics` | Analytics | Trends and reports | Advanced |
| `/audit-log` | Audit log | Administrative history | Advanced |
| `*` | Not found | Recovery from invalid paths | Intended; wildcard correction/verification pending |

For the current frontend milestone, show all five primary navigation links without role restrictions. Later, navigation will reflect permissions. Do not add inactive advanced links yet.

### Desktop wireframe — dashboard (illustrative data)

```text
+------------------+----------------------------------------------------------+
| OpsDesk          | Header                                   [Profile]      |
|                  +----------------------------------------------------------+
| Dashboard        | Dashboard                                                |
| Incidents        | Overview of your team's incidents                         |
| Teams            |                                                          |
| Users            | [Open: 24] [Critical: 4] [In Progress: 12] [Resolved: 38] |
| Settings         |                                                          |
|                  | Incident activity                                        |
|                  | [                    Chart                              ] |
|                  |                                                          |
|                  | Recent incidents                          [View all]     |
|                  | ID       Title          Priority       Status             |
|                  | INC-1042 API outage     Critical       Open               |
|                  | INC-1041 Login failure  High           In Progress        |
+------------------+----------------------------------------------------------+
```

The cards and recent incidents table are implemented in submitted source; the chart is in development. Values in this wireframe are illustrative, not verified fixture output. Header displays the route title, a mobile-only menu opening button, and static notification/profile indicators; no fake interactive controls.

### Incidents list wireframe — later sprint

```text
Incidents                                            [+ New incident]
[Search incidents ...] [Status] [Priority] [Assignee] [Clear filters]
---------------------------------------------------------------------
ID       Title             Priority    Status        Assignee   Updated
INC-1042 API outage        Critical    Open          Unassigned Today
INC-1041 Login failure     High        In Progress   Alex M.    Today
---------------------------------------------------------------------
Showing 1–20 of 124                                  [Prev] [Next]
```

### Incident detail — later sprint

Title, ID, status and priority at top; description and comment/activity timeline in main column; assignment, team, reporter, timestamps and allowed actions in a side panel. Stack vertically on small screens.

### Visual direction (proposed, flexible)

- Enterprise dashboard aesthetic: clean, restrained, information-dense but readable.
- Desktop sidebar ~240px, header ~64px, content padding ~24px; use fluid sizing.
- Light theme: canvas #F8FAFC, surfaces #FFFFFF, text #0F172A, muted text #475569, accent #2563EB, borders #E2E8F0; dark sidebar #0F172A with light text.
- System sans-serif font stack; body 14–16px, page title 24–28px; 4/8px spacing scale.
- Mobile: below the default Tailwind `md` breakpoint (48rem, normally 768px), hide the desktop sidebar and show a menu button. Open a fixed, full-height navigation drawer over the content with a dimmed backdrop. Dismiss via the close button, backdrop, Escape, or selection of a navigation/branding link. Keep the desktop sidebar in normal layout flow. For the modal drawer, manage initial focus, focus containment and return, and prevent background interaction. On navigation, move focus to an appropriate destination. Ensure viewport changes do not leave background content inert or focus trapped.
- Use Tailwind CSS v4 with its Vite integration as the primary styling system, global CSS for custom tokens or rules when needed, and Lucide React for icons. Avoid introducing a separate component framework or Sass preprocessing at this stage. Verify contrast for actual color pairings.

### Component responsibilities

| Component | Responsibility | Current scope |
| --- | --- | --- |
| App | Data router configuration, nested routes and `handle.title` metadata | Yes |
| AppLayout | Persistent shell, responsive nav state, main content outlet | Yes |
| Sidebar | Typed navigation configuration, Lucide icons, active links and mobile close control | Yes |
| Header | Route-aware title via `useMatches`, mobile open control, static user/notification indicators | Yes |
| DashboardPage | Compose dashboard features using typed mock incidents | Implemented; chart wiring to verify |
| IncidentsPage | Incident list route content | Placeholder |
| TeamsPage | Team management route content | Placeholder |
| UsersPage | User management route content | Placeholder |
| SettingsPage | Settings route content | Placeholder |
| NotFoundPage | Invalid-route message and recovery link | Placeholder |
| PageHeader | Shared heading/action layout once repetition is evident | Later/optional |
| DashboardStats / StatCard | Derive and render dashboard counts | Implemented in submitted dashboard source; latest StatCard to verify |
| RecentIncidents | Sort and display five newest incidents; empty state | Implemented |
| Badge | Generic label and variant styling | Implemented |
| StatusBadge / PriorityBadge | Translate incident domain values to display labels and variants | Implemented |
| IncidentActivityChart | Seven-day aggregation and grouped bar visualization | In progress |
| IncidentTable | Full incident list data presentation | Later |
| IncidentForm, IncidentFilters, Pagination, ActivityTimeline | Incident workflows | Later |

### Suggested component hierarchy

```text
App (router)
└── AppLayout
    ├── Sidebar
    └── Content container
        ├── Header
        └── main
            └── Outlet
                └── Current page component
```

### Frontend organization

```text
client/src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── ui/Badge.tsx
├── data/mockIncidents.ts
├── features/
│   ├── dashboard/components/
│   │   ├── DashboardStats.tsx
│   │   ├── StatCard.tsx
│   │   ├── RecentIncidents.tsx
│   │   └── IncidentActivityChart.tsx
│   └── incidents/components/
│       ├── PriorityBadge.tsx
│       └── StatusBadge.tsx
├── types/incident.ts
├── utils/date.ts
├── pages/
│   ├── DashboardPage.tsx
│   ├── IncidentsPage.tsx
│   ├── TeamsPage.tsx
│   ├── UsersPage.tsx
│   ├── SettingsPage.tsx
│   └── NotFoundPage.tsx
├── index.css              # Tailwind entry point and global styles
├── App.tsx
└── main.tsx
```

Use `@import "tailwindcss";` in the global CSS entry point. Feature folders and incident types are now introduced. Later add API modules and hooks when required; do not create empty abstractions in advance. Use `createBrowserRouter` and `RouterProvider` without a second nested router provider. Use nested routes and an Outlet for the persistent shell; route `handle.title` metadata drives the Header. The wildcard `*` belongs inside the layout's child routes.

### Responsive navigation component contracts

- `AppLayout` owns `isSidebarOpen`, initially false, and exposes explicit `openSidebar` and `closeSidebar` callbacks. It coordinates the backdrop and shared mobile layout behavior.
- `Header` receives `isOpen` and `onOpenSidebar`. The mobile hamburger is a button named "Open navigation", exposes `aria-expanded`, and references `primary-sidebar` through `aria-controls`.
- `Sidebar` receives `isOpen` and `onCloseSidebar`. Its ID is `primary-sidebar`. The mobile close button is named "Close navigation"; decorative icons are hidden from assistive technology. Navigation and branding links dismiss the drawer.
- Mobile drawer uses fixed positioning, a dynamic viewport height, vertical scrolling and a higher stacking order than the backdrop; desktop restores normal layout flow and persistent visibility.
- Backdrop is visible only while mobile navigation is open. No separate state variable is needed. Accessibility and focus behavior remain outstanding follow-up work; the dashboard can proceed while those checks are tracked.

## 3. Development backlog — Foundation and dashboard

### OPS-001 — Initialize project (complete)

React, TypeScript, Vite, React Router, Tailwind CSS v4 and Lucide React are set up. The user confirmed the initial application runs; current full build and lint verification remain part of OPS-002.

### OPS-002 — Application shell and navigation (implemented; QA outstanding)

**User story:** As an OpsDesk user, I want consistent navigation between the application's main sections so I can easily find the tools I need.

**Scope:** AppLayout, Sidebar, Header, five placeholder pages, not-found page and route configuration. Dashboard widgets are tracked in OPS-003; API, SQL and authentication are outside this ticket.

**Acceptance criteria:**

- [ ] Visiting `/` displays the dashboard within the shared shell.
- [ ] Dashboard, Incidents, Teams, Users and Settings links navigate to their matching routes without full-page reloads.
- [ ] Sidebar and header remain part of the same layout when switching pages.
- [ ] The current navigation item is visually distinct and exposes its current state to assistive technology; Dashboard is active only on `/`.
- [ ] Each page has a descriptive heading; invalid URLs show a not-found page with a working recovery link.
- [ ] Desktop has a readable persistent sidebar; narrow screens have an accessible navigation toggle and no page-wide horizontal overflow.
- [ ] Mobile navigation closes on selection; focus behavior is appropriate to the chosen drawer/disclosure pattern.
- [ ] Keyboard users can reach navigation and main content, including a skip link; focus is visible, and route changes have an accessible title/heading or announcement strategy.
- [ ] Browser back and forward navigation work; verify direct navigation to routes in the development server.
- [ ] TypeScript/build and the project's configured linter pass; no runtime console errors.

### Current subtasks and status

| Subtask | Scope | Status |
| --- | --- | --- |
| OPS-002A | Placeholder pages, nested routes, wildcard fallback | Implemented in part; wildcard correction and route tests not yet verified |
| OPS-002B | Desktop shell, Sidebar, Header, route-driven title | Implemented in submitted source; browser verification pending |
| OPS-002C | Mobile navigation | Drawer positioning, state, open/close buttons, backdrop and link dismissal implemented in source; Escape, focus management and background interaction remain |
| OPS-002D | Quality assurance | Pending; keyboard, responsive, build and lint checks |

**Suggested implementation order:** (1) routes and placeholders, (2) persistent shell, (3) active navigation, (4) responsive behavior and accessibility, (5) verification and commit.

**Definition of done:** Acceptance criteria manually verified; clean code with no unnecessary dependencies; meaningful Git commit; ready for code review. Automated tests can be introduced in a later ticket.

**Suggested commit:** `feat: add application shell and route navigation`

**Review questions:** Why use nested routes? Where should mobile menu state live? How is the active dashboard link determined? How do keyboard and screen reader users know where they are after navigation? Which abstractions are justified now?

### OPS-003 — Dashboard with typed mock data (in progress)

**User story:** As an IT team member, I want a quick view of incident volume, urgency, resolution activity and recent reports so I can understand the team's workload.

| Subtask | Scope | Status |
| --- | --- | --- |
| OPS-003A | Incident types and mock records | Implemented in development; reconcile final source snapshots |
| OPS-003B | Dashboard statistics and stat cards | Implemented in submitted dashboard source |
| OPS-003C | Recent incidents, badges and empty state | Implemented; final spacing/typo cleanup to verify |
| OPS-003D | Activity chart | Seven-day buckets, Map aggregation, basic Recharts chart and weekday formatter implemented or supplied; styling, tooltip, accessibility and final integration pending verification |
| OPS-003E | Dashboard quality assurance | Pending |

#### Data contract and metric definitions

The intended frontend `Incident` contract uses `id`, `title`, `description`, `priority`, `status`, `category`, `reporterId`, `assigneeId`, `teamId`, `createdAt`, `updatedAt` and `resolvedAt`. Assignment, team and resolution fields may be `null`; timestamps are ISO strings. The proposed final contract uses required nullable fields and `ISODateString = string` with validation at data boundaries. Earlier uploaded type snapshots differ; align the actual type with the current fixtures before the commit.

- Priority: `critical`, `high`, `medium`, `low`.
- Status: `open`, `assigned`, `in-progress`, `resolved`, `closed`.
- Category: `hardware`, `software`, `network`, `security`, `infrastructure`, `other`.

| Metric | Calculation |
| --- | --- |
| Open incidents | Status exactly `open` |
| Critical incidents | Priority `critical`; excludes `resolved` and `closed` |
| In progress | Status exactly `in-progress` |
| Resolved this week | Status `resolved` or `closed`; valid `resolvedAt` between local Monday midnight and now, inclusive |
| Recent incidents | Copy the input array, sort by `createdAt` descending, take five; never mutate incoming props |
| Daily reported | Count matching local `createdAt` dates within the seven-day window |
| Daily resolved | Count matching local `resolvedAt` dates for records currently `resolved` or `closed` |

Resolution is currently a record-based snapshot, not a count of historical transition events. Reopened incidents and repeated resolutions will need event-based aggregation when activity history exists. Current chart aggregation excludes timestamps without matching date buckets but may count future times later today; explicit validation and cutoff remain QA work.

#### Dashboard presentation

- Render the title and description, four stat cards, incident activity, then recent incidents. Use a responsive stat grid: one column by default, two at `sm`, four at `xl`.
- Cards use white surfaces, slate-200 borders, rounded corners and 24px padding; page uses slate-50 background. Keep labels and semantic headings visible.
- Recent table uses column headers with `scope="col"`, a scroll container, dividers between rows, incident title and ID, priority/status badges, and a keyboard-focusable link to `/incidents`.
- Empty recent table retains its headings and renders one centered cell with `colSpan={3}`, a decorative Inbox icon and explanatory text.

| Domain | Value → presentation variant |
| --- | --- |
| Priority | Critical → red; High → orange; Medium → blue; Low → gray |
| Status | Open → blue; Assigned → violet; In Progress → amber; Resolved → green; Closed → gray |

`Badge` maps variants to complete Tailwind class strings and renders the label in a `span`. Specialized badges reuse the domain union types and static module-level `Record` mappings. Status/priority meaning is conveyed by text, not solely by color.

#### Activity chart architecture

`IncidentActivityChart` accepts `Incident[]`. It derives `DailyActivity[]` containing `{ date: string; reported: number; resolved: number }`.

1. Capture the current date once for a calculation. Use `Array.from({ length: 7 }, ...)` to create seven distinct local calendar-day objects in chronological order, subtracting `6 - index` days using `Date.setDate`. Initialize both counts to zero.
2. Normalize the date using `getLocalDateKey`, built from local year, month and day with zero padding. Avoid `toISOString().split("T")[0]` for local date grouping.
3. Create one `Map<string, DailyActivity>` outside the incident loop from `activityData.map(day => [day.date, day])`.
4. Iterate incidents once. Look up the creation date and increment `reported` if its bucket exists. Independently look up a non-null resolution timestamp for resolved/closed records and increment `resolved` if its bucket exists.
5. Pass the original `activityData` array to `BarChart`. The Map and array share references to the same newly created bucket objects, so no conversion is necessary. Neither collection mutates the incoming incident records.

For N incidents and D days, repeated array searches cost O(N × D); the indexed approach typically costs O(N + D) time and O(D) auxiliary space assuming typical constant-time Map lookups. For seven days both are linear in N, so the benefit is scalability to larger reporting windows, not a measured runtime improvement.

The chart uses `ResponsiveContainer`, `BarChart`, `Bar`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip` and `Legend`. Preserve the full date key in the dataset; format weekday labels at presentation time using `new Date(`${value}T00:00:00`)` for date-only keys and `toLocaleDateString("en-US", { weekday: "short" })`. The user-supplied formatter also handles inputs already containing `T`. Do not parse a date-only ISO key as UTC and then format it in local time.

**Target chart styling:** 280px height (submitted initial chart uses 300px), full width, reported blue `#2563eb`, resolved green `#16a34a`, horizontal dashed grid `#e2e8f0`, axis text `#64748b` at 12px, whole-number Y-axis, rounded top bar corners, short weekday labels, and a “Last 7 days” header label. Tooltip should show a descriptive local date such as “Thursday, Dec 3”; legend identifies both series. Provide a semantic table or equivalent accessible text for all daily values. Final styling and accessibility are not verified.

**State and memoization:** Current dashboard data is derived from mock props; no incident-editing state or API is implemented. Statistics and recent sorting use `useMemo` for incident-dependent calculations. Week-relative statistics are recalculated on render. The current activity aggregation also runs on render. If memoized later, include the local date key as well as the incident array; a midnight rollover still needs a render/timer or other refresh mechanism for unattended dashboards. Static badge mappings need no `useMemo`. When incident editing is introduced, consider a shared provider exposing explicit operations, then replace mock data with API/server-state management as appropriate.

#### Acceptance criteria and QA

Implementation checks are based on reviewed source, not runtime testing. Verify the following before marking OPS-003 done:

- [ ] Confirm current incident types, fixtures, date utility, StatCard and imports agree; ensure the activity chart is mounted between the statistics and recent incidents.
- [ ] Run the build and configured linter; remove obsolete commented aggregation and temporary console logs.
- [ ] Verify all four cards against known fixture counts and test an empty incident array.
- [ ] Confirm the recent table shows no more than five records, newest first, without mutating the source; verify badges, empty state spacing and spelling, and View all navigation.
- [ ] Verify seven consecutive local days including today; days without activity display zero; test an incident created before the window and resolved within it.
- [ ] Test same-day reporting/resolution, null resolution, resolved/closed statuses, malformed timestamps, future timestamps, month/year boundaries and local timezone/daylight-saving boundaries.
- [ ] Confirm the chart weekday and tooltip labels match the underlying date; apply chart design targets and whole-number axis.
- [ ] Provide accessible daily values; check keyboard use, contrast, narrow-screen behavior and chart/table overflow. Confirm zero-data chart remains meaningful.
- [ ] Verify mobile drawer Escape, focus containment/return, background interaction and wildcard routing as OPS-002 follow-up work.

**Suggested commit:** `feat: add incident dashboard with mock analytics and activity chart`

### Following tickets (not started)

- OPS-004 — Incident list and detail with typed mock records.
- OPS-005 — Incident creation, validation and status workflows.
- OPS-006 — Node.js/Express REST API and PostgreSQL schema/migrations; replace mock data.
- OPS-007 — Authentication, authorization and team/user management.
- OPS-008 — Comments and activity history.
- OPS-009 — Advanced filtering and Kanban.
- OPS-010 — Real-time notifications, analytics, audit logs and advanced workflows (including concurrency handling).
- OPS-011 — Automated testing, CI/CD and deployment hardening. Testing and accessibility also occur throughout development.

Ticket order remains provisional. Introduce libraries when they solve a demonstrated problem; record architecture decisions as the project evolves.

## 4. Revision notes

Version 1.2 (December 6, 2026) preserves the v1.1 product scope and advances the implementation baseline to OPS-003. It records the dashboard component boundaries, current metric semantics, reusable badge mappings, local-date aggregation, Map indexing, Recharts integration, and the remaining verification requirements. The v1.1 responsive shell contracts and later full-stack roadmap remain in effect.

Evidence is limited to submitted source snapshots and development discussion. The latest available `DashboardPage.tsx` predates chart wiring; the chart file predates the pasted weekday formatter. The available `incident.ts`, `date.ts` and StatCard snapshots are earlier than the discussed revisions, and the available route configuration still uses `#` rather than the intended `*` fallback. These are verification items, not assertions about the current working tree. The project manifest, complete current repository, runtime output, and test results were not supplied. No deployment, full build or accessibility compliance is claimed.
