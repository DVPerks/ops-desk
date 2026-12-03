# OpsDesk — Project Design Specification v1.1

**Status:** Updated baseline; OPS-002 in progress. Implementation and browser verification are tracked separately.  
**Stack:** React, TypeScript, Vite, React Router (Data Mode), Tailwind CSS v4, Lucide React; planned Node.js, Express, PostgreSQL.  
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

| Route | Page | Purpose | First sprint |
| --- | --- | --- | --- |
| `/` | Dashboard | Summary, recent incidents | Placeholder |
| `/incidents` | Incidents | Searchable/filterable table | Placeholder |
| `/incidents/new` | Create incident | Report an issue | Later |
| `/incidents/:incidentId` | Incident details | Investigate, assign, comment, resolve | Later |
| `/teams` | Teams | Teams and members | Placeholder |
| `/users` | Users | User administration | Placeholder |
| `/settings` | Settings | Preferences and settings | Placeholder |
| `/login` | Login | Authentication, outside app shell | Later |
| `/analytics` | Analytics | Trends and reports | Advanced |
| `/audit-log` | Audit log | Administrative history | Advanced |
| `*` | Not found | Recovery from invalid paths | Placeholder |

For the first sprint, show all five primary navigation links without role restrictions. Later, navigation will reflect permissions. Do not add inactive advanced links yet.

### Desktop wireframe — dashboard (illustrative data)

```text
+------------------+----------------------------------------------------------+
| OpsDesk          | Header                                   [Profile]      |
|                  +----------------------------------------------------------+
| Dashboard        | Dashboard                                                |
| Incidents        | Overview of your team's incidents                         |
| Teams            |                                                          |
| Users            | [Open: 24] [In Progress: 12] [Critical: 4] [Resolved: 38] |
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

The chart/cards/table are future dashboard features. First sprint implements only shell and page placeholders. Header displays the route title, a mobile-only menu opening button, and static notification/profile indicators; no fake interactive controls.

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

### Initial component responsibilities

| Component | Responsibility | Sprint 1 |
| --- | --- | --- |
| App | Data router configuration, nested routes and `handle.title` metadata | Yes |
| AppLayout | Persistent shell, responsive nav state, main content outlet | Yes |
| Sidebar | Typed navigation configuration, Lucide icons, active links and mobile close control | Yes |
| Header | Route-aware title via `useMatches`, mobile open control, static user/notification indicators | Yes |
| DashboardPage | Dashboard route content | Placeholder |
| IncidentsPage | Incident list route content | Placeholder |
| TeamsPage | Team management route content | Placeholder |
| UsersPage | User management route content | Placeholder |
| SettingsPage | Settings route content | Placeholder |
| NotFoundPage | Invalid-route message and recovery link | Placeholder |
| PageHeader | Shared heading/action layout once repetition is evident | Later/optional |
| StatCard, IncidentTable, StatusBadge, PriorityBadge | Dashboard and list data presentation | Later |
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

### Suggested frontend organization

```text
client/src/
├── components/
│   └── layout/
│       ├── AppLayout.tsx
│       ├── Sidebar.tsx
│       └── Header.tsx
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

Use `@import "tailwindcss";` in the global CSS entry point. Later add feature folders, API modules, hooks and types when required; do not create empty abstractions in advance. Use `createBrowserRouter` and `RouterProvider` without a second nested router provider. Use nested routes and an Outlet for the persistent shell; route `handle.title` metadata drives the Header. The wildcard `*` belongs inside the layout's child routes.

### Responsive navigation component contracts

- `AppLayout` owns `isSidebarOpen`, initially false, and exposes explicit `openSidebar` and `closeSidebar` callbacks. It coordinates the backdrop and shared mobile layout behavior.
- `Header` receives `isOpen` and `onOpenSidebar`. The mobile hamburger is a button named "Open navigation", exposes `aria-expanded`, and references `primary-sidebar` through `aria-controls`.
- `Sidebar` receives `isOpen` and `onCloseSidebar`. Its ID is `primary-sidebar`. The mobile close button is named "Close navigation"; decorative icons are hidden from assistive technology. Navigation and branding links dismiss the drawer.
- Mobile drawer uses fixed positioning, a dynamic viewport height, vertical scrolling and a higher stacking order than the backdrop; desktop restores normal layout flow and persistent visibility.
- Backdrop is visible only while mobile navigation is open. No separate state variable is needed. Accessibility and focus behavior must be verified before this ticket is complete.

## 3. Development backlog — Sprint 1

### OPS-001 — Initialize project (complete)

React, TypeScript, Vite, React Router, Tailwind CSS v4 and Lucide React are set up. The user confirmed the initial application runs; current full build and lint verification remain part of OPS-002.

### OPS-002 — Application shell and navigation (in progress)

**User story:** As an OpsDesk user, I want consistent navigation between the application's main sections so I can easily find the tools I need.

**Scope:** AppLayout, Sidebar, Header, five placeholder pages, not-found page and route configuration. No dashboard widgets, API, SQL, authentication or real incident data yet.

**Acceptance criteria:**

- [ ] Visiting `/` displays the dashboard placeholder.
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
| OPS-002C | Mobile navigation | In progress; typed state and open/close controls implemented; positioning, dismissal, backdrop and focus behavior remain |
| OPS-002D | Quality assurance | Pending; keyboard, responsive, build and lint checks |

**Suggested implementation order:** (1) routes and placeholders, (2) persistent shell, (3) active navigation, (4) responsive behavior and accessibility, (5) verification and commit.

**Definition of done:** Acceptance criteria manually verified; clean code with no unnecessary dependencies; meaningful Git commit; ready for code review. Automated tests can be introduced in a later ticket.

**Suggested commit:** `feat: add application shell and route navigation`

**Review questions:** Why use nested routes? Where should mobile menu state live? How is the active dashboard link determined? How do keyboard and screen reader users know where they are after navigation? Which abstractions are justified now?

### Following tickets (not started)

- OPS-003 — Dashboard with typed mock data; loading, empty and error design.
- OPS-004 — Incident list and detail with typed mock records.
- OPS-005 — Incident creation, validation and status workflows.
- OPS-006 — Node.js/Express REST API and PostgreSQL schema/migrations; replace mock data.
- OPS-007 — Authentication, authorization and team/user management.
- OPS-008 — Comments and activity history.
- OPS-009 — Advanced filtering and Kanban.
- OPS-010 — Real-time notifications, analytics, audit logs and advanced workflows (including concurrency handling).
- OPS-011 — Automated testing, CI/CD and deployment hardening. Testing and accessibility also occur throughout development.

The ticket order is provisional. Introduce libraries when they solve a demonstrated problem; record architecture decisions as the project evolves.

## 4. Revision notes

Version 1.1 updates the original baseline to reflect the Tailwind CSS v4 decision, data router metadata, explicit drawer open/close contracts and the roadmap in the current README. It preserves the original product scope. Advanced libraries, API and database design remain provisional. Progress is based on submitted source and user-reported setup, not independent execution or accessibility testing.
