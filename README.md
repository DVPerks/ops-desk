# OpsDesk

OpsDesk is a full-stack IT incident management platform **in development**, designed to help organizations report, assign, investigate, resolve, and track technical incidents through a centralized workspace.

Inspired by enterprise service desk platforms, OpsDesk focuses on maintainable application architecture, accessible interfaces, secure workflows, and relational data management. The project is being developed incrementally, beginning with the React frontend and progressing toward a Node.js API and PostgreSQL database.

## Project status

**Current milestone: OPS-003 — Dashboard and typed mock data**

OpsDesk currently provides a frontend dashboard backed by fictional incident records. The application shell, responsive navigation, dashboard metrics, recent incidents table and an initial incident activity chart are implemented in submitted source. The chart is undergoing styling and accessibility work. The API, authentication, persistence and incident editing workflows are not implemented yet.

| Area | Status |
| --- | --- |
| React, TypeScript, Vite, Tailwind CSS, React Router | Implemented |
| Shared shell, desktop navigation, mobile drawer and backdrop | Implemented; keyboard/focus QA pending |
| Typed incident records and mock data | Implemented; final type/fixture consistency check pending |
| Dashboard statistics and recent incidents | Implemented in source |
| Reusable status and priority badges; recent incidents empty state | Implemented in source |
| Seven-day activity aggregation and Recharts integration | Implemented in chart source; final page wiring and styling verification pending |
| Incident list, detail, creation and editing | Planned |
| API, authentication, PostgreSQL, tests and deployment | Planned |

The latest submitted source and development discussion inform this status. A complete repository build, browser verification, and accessibility audit have not been independently performed. See [design specification](docs/opsdesk-design-spec-v1.2.md) for implementation details and remaining acceptance criteria.

## Current dashboard

- **Open incidents:** records with `status === "open"`.
- **Critical incidents:** critical-priority records that are neither resolved nor closed.
- **In progress:** records with `status === "in-progress"`.
- **Resolved this week:** resolved or closed records with a valid resolution timestamp between local Monday midnight and the current time.
- **Recent incidents:** up to five records ordered by descending creation time, with readable priority/status badges, a link to the incident list and an empty-state message.
- **Incident activity:** a responsive grouped bar chart in development, showing reported and resolved counts for the last seven local calendar days, including zero-activity days. The chart uses a date-keyed `Map` to aggregate counts efficiently.

The dashboard consumes static fixtures, not live organizational data. Time-based metrics naturally change as fixture dates age. Resolution metrics use the current incident record and its stored resolution timestamp; a complete event history will be introduced later.

## Project scope

### Core features (MVP)

- **Dashboard:** display incident counts by status and priority, recent incidents, and resolution activity.
- **Incident management:** create, view, edit, assign, prioritize, and resolve incidents.
- **Search and filtering:** search incident records, filter by status, priority, or assignee, and support sorting and pagination.
- **Collaboration:** add comments and maintain a chronological incident activity history.
- **Team and user management:** organize users into teams and assign responsibility for incidents.
- **Authentication and authorization:** secure access using role-based and record-level permissions enforced by the API.
- **Data persistence:** store users, teams, incidents, comments, and activity records in PostgreSQL.
- **Responsive and accessible UI:** support desktop and mobile workflows, keyboard navigation, and assistive technologies.

### Advanced features

- Interactive Kanban board for incident workflows.
- Real-time notifications and incident updates using WebSockets.
- Analytics, reporting, and CSV export.
- Administrative audit logs.
- Optimistic concurrency control to detect conflicting edits.
- Optimistic UI updates with rollback when requests fail.

## User roles

The following permissions define the intended authorization model. They are not yet implemented.

| Role | Responsibilities |
| --- | --- |
| Reporter | Report incidents, view and comment on their own incidents. |
| Analyst | View team incidents, investigate and update assigned incidents. |
| Manager | Manage team incidents, assign work, set priorities, and monitor team performance. |
| Administrator | Manage users, teams, permissions, and organization-wide records. |

Authorization will be enforced on the server. Hiding a UI control will not be treated as a security boundary.

## Incident workflow

```text
Open -> Assigned -> In Progress -> Resolved -> Closed
                      ^                         |
                      |------ Reopened ---------|
```

Planned business rules:

- An assignment requires an assignee who belongs to the incident's owning team.
- Resolving an incident requires a resolution summary.
- Authorized managers or administrators may reopen closed incidents with an assignee and a recorded reason.
- Every status transition records the actor and timestamp.
- Incident updates and their corresponding history records should be written atomically where appropriate.

## Technology stack

| Layer | Technology | Status |
| --- | --- | --- |
| Frontend | React, TypeScript | In use |
| Build tooling | Vite | In use |
| Routing | React Router (Data Mode) | In use |
| Styling | Tailwind CSS v4 | In use |
| Icons | Lucide React | In use |
| Data visualization | Recharts | In use in chart source |
| Local UI state | React hooks and typed props | In use |
| Server state | TanStack Query | Proposed |
| Forms and validation | React Hook Form, Zod | Proposed |
| Backend | Node.js, Express, TypeScript | Planned |
| Database | PostgreSQL | Planned |
| Data access | Prisma ORM and parameterized SQL | Proposed |
| Real-time communication | Socket.IO | Proposed |
| API documentation | OpenAPI | Proposed |
| Testing | Vitest, React Testing Library, Supertest, Playwright | Proposed |
| DevOps | Docker, GitHub Actions | Proposed |

Additional libraries will be introduced when they address an actual project requirement. Proposed tooling may change as development progresses.

## Application architecture

OpsDesk is designed as a client-server application with a separate frontend and backend in a single repository. The planned backend is a modular monolith with a clear separation between HTTP handlers, business logic, and data access.

```mermaid
flowchart TD
    UI[React + TypeScript client]
    API[Node.js + Express REST API - planned]
    MW[Authentication and validation middleware]
    SVC[Incident and user services]
    DAL[Data access layer]
    DB[(PostgreSQL - planned)]

    UI <-->|HTTP / JSON| API
    API --> MW
    MW --> SVC
    SVC --> DAL
    DAL --> DB
```

### Frontend architecture

The application uses React Router's `createBrowserRouter` and nested routes to maintain a shared application shell. The currently matched child route renders through `Outlet`, while route `handle` metadata supplies the contextual header title through `useMatches`.

```text
App (RouterProvider)
└── AppLayout
    ├── Sidebar
    └── Content container
        ├── Header
        └── main
            └── Outlet
                └── Current page
```

- **App:** route definitions and metadata.
- **AppLayout:** shared layout and mobile navigation state.
- **Sidebar:** typed navigation configuration, active route styling, and navigation links.
- **Header:** route-aware title, mobile menu control, and profile/notification placeholders.
- **Pages:** route-specific content and workflows.

Mobile navigation state is lifted into `AppLayout`, with explicit open and close callbacks passed to child components. React Router remains the source of truth for active navigation and page titles.

The dashboard receives typed incident records through props. Feature components derive statistics, sort recent records without mutating the input, and aggregate activity into local date buckets. A generic `Badge` controls presentation while `PriorityBadge` and `StatusBadge` translate domain values into labels and color variants. The activity chart stores references to newly created buckets in a `Map`, so updates are reflected in the original array passed to Recharts. For N incidents and D days, this approach typically takes O(N + D) time and O(D) additional space, rather than O(N × D) repeated array searches. See the design specification for date handling and edge cases.

### Planned relational data model

| Entity | Purpose |
| --- | --- |
| Users | Accounts and access roles |
| Teams | Organizational groups |
| Team members | User-to-team membership relationships |
| Incidents | Incident details, ownership, priority, status, and timestamps |
| Comments | Incident discussion |
| Incident activity | Status changes, assignments, and other workflow events |
| Audit logs | Administrative and security-relevant actions |

The database design will use primary and foreign keys, constraints, migrations, indexes, and transactions as appropriate. Final schema details will be established during backend development.

## Repository structure

The current frontend organization and intended expansion are shown below. The chart is being integrated into the dashboard; server and shared packages are future work.

```text
ops-desk/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── AppLayout.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   └── Sidebar.tsx
│   │   │   └── ui/
│   │   │       └── Badge.tsx
│   │   ├── data/
│   │   │   └── mockIncidents.ts
│   │   ├── features/
│   │   │   ├── dashboard/components/
│   │   │   │   ├── DashboardStats.tsx
│   │   │   │   ├── StatCard.tsx
│   │   │   │   ├── IncidentActivityChart.tsx
│   │   │   │   └── RecentIncidents.tsx
│   │   │   └── incidents/components/
│   │   │       ├── PriorityBadge.tsx
│   │   │       └── StatusBadge.tsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── IncidentsPage.tsx
│   │   │   ├── TeamsPage.tsx
│   │   │   ├── UsersPage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   ├── types/incident.ts
│   │   ├── utils/date.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
├── server/                 # Planned Node.js API
├── shared/                 # Optional future shared types and schemas
├── docs/
│   └── opsdesk-design-spec-v1.2.md
└── README.md
```

## Application routes

| Route | Purpose | Scope |
| --- | --- | --- |
| `/` | Dashboard | Mock-data dashboard; chart integration in progress |
| `/incidents` | Incident list | Placeholder |
| `/teams` | Team management | Placeholder |
| `/users` | User management | Placeholder |
| `/settings` | Application preferences | Placeholder |
| `*` | Not-found page | Pending wildcard verification |
| `/incidents/new` | Create an incident | Planned |
| `/incidents/:incidentId` | Incident details and activity | Planned |
| `/login` | Authentication | Planned |
| `/analytics` | Reports and analytics | Advanced |
| `/audit-log` | Administrative audit history | Advanced |

## Getting started

### Prerequisites

- Node.js and npm, using a Node.js version supported by the installed Vite version.
- Git.

A database, API keys, and backend server are not required for the current frontend milestone. Recharts should be recorded in `client/package.json` and the npm lockfile for reproducible installs.

### Run locally

From the root of your local OpsDesk repository:

```bash
cd client
npm install
npm run dev
```

Open the URL printed by Vite, typically `http://localhost:5173`.

### Production build

From the `client` directory:

```bash
npm run build
npm run preview
```

Run `npm run` to view the available project scripts, including any configured linting command. If the lockfile is committed and synchronized with `package.json`, `npm ci` is an alternative to `npm install` for clean installs. Backend setup instructions and environment variable documentation will be added when the API and database are implemented.

## Engineering standards

- **Type safety:** use strict TypeScript, typed component contracts, and runtime validation at untrusted data boundaries.
- **Maintainability:** keep component responsibilities focused, avoid unnecessary abstractions, and use consistent design tokens and naming conventions.
- **Accessibility:** target WCAG 2.2 AA, including semantic landmarks, accessible names, visible focus, adequate contrast, and keyboard-operable navigation. Compliance has not yet been verified.
- **Responsive design:** support desktop and mobile layouts without unintended page-wide horizontal overflow.
- **Security:** enforce server-side authorization, validate requests, use parameterized queries, and keep secrets out of version control.
- **Reliability:** provide loading, empty, success, and error states; use transactions for related writes and handle request failures.
- **Testing:** cover critical frontend interactions, API workflows, authorization rules, and end-to-end scenarios as the features are implemented.
- **Privacy:** use fictional incident records and demo accounts; do not include real organization or personal data in public demonstrations.

## Development roadmap

| Ticket | Milestone | Status |
| --- | --- | --- |
| OPS-001 | Initialize React, TypeScript, Vite, Router, and Tailwind | Complete |
| OPS-002 | Application shell, routing, responsive navigation | Implemented; accessibility and QA follow-up |
| OPS-003 | Dashboard and typed mock data | In progress — chart styling, accessibility, QA |
| OPS-004 | Incident list and detail pages | Planned |
| OPS-005 | Incident creation, validation, and status workflows | Planned |
| OPS-006 | Node.js/Express API and PostgreSQL integration | Planned |
| OPS-007 | Authentication, authorization, and team/user management | Planned |
| OPS-008 | Comments and activity history | Planned |
| OPS-009 | Advanced filtering and Kanban board | Planned |
| OPS-010 | Real-time notifications, analytics, and advanced workflows | Planned |
| OPS-011 | Automated testing, CI/CD, and deployment hardening | Planned |

The roadmap is incremental and may be revised as requirements evolve. Testing and accessibility are ongoing concerns, not activities reserved exclusively for the final milestone.

## Deployment plan

The project is intended to be developed with free, open-source tools. A potential portfolio deployment is Vercel for the React client, Render for the Node.js API, and Neon for hosted PostgreSQL. Hosting providers and free-tier availability will be evaluated at deployment time.

No public production deployment is claimed at this stage.

## Project objectives

OpsDesk is a portfolio engineering project intended to demonstrate end-to-end application development: modern React and TypeScript architecture, accessible UI design, server-side business logic, REST API design, relational database modeling, and automated software quality practices.

The emphasis is on building a maintainable application and documenting meaningful technical decisions rather than maximizing feature count or introducing unnecessary infrastructure.
