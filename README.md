# OpsDesk

OpsDesk is a full-stack IT incident management platform **in development**, designed to help organizations report, assign, investigate, resolve, and track technical incidents through a centralized workspace.

Inspired by enterprise service desk platforms, OpsDesk focuses on maintainable application architecture, accessible interfaces, secure workflows, and relational data management. The project is being developed incrementally, beginning with the React frontend and progressing toward a Node.js API and PostgreSQL database.

## Project status

**Current milestone: OPS-002 — Application shell and navigation**

The frontend foundation is in place. Incident management, authentication, API integration, and database persistence are planned features, not currently available functionality.

| Area | Status |
| --- | --- |
| React, TypeScript, Vite, Tailwind CSS setup | Implemented |
| Shared desktop layout, sidebar, and header | Implemented in source |
| Nested routes, active navigation, and route-driven header titles | Implemented in source |
| Mobile navigation state and open/close controls | In progress |
| Responsive drawer, backdrop, and keyboard focus management | In progress |
| Not-found route and navigation verification | Pending verification |
| Dashboard and incident workflows | Planned |
| REST API, authentication, and PostgreSQL | Planned |
| Automated tests, CI/CD, and deployment | Planned |

Implementation status reflects the current development milestone; full browser, accessibility, and build verification is still pending.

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

The following shows the current frontend organization and intended repository expansion.

```text
ops-desk/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── AppLayout.tsx
│   │   │       ├── Header.tsx
│   │   │       └── Sidebar.tsx
│   │   ├── pages/
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── IncidentsPage.tsx
│   │   │   ├── TeamsPage.tsx
│   │   │   ├── UsersPage.tsx
│   │   │   ├── SettingsPage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.ts
├── server/                 # Planned Node.js API
├── shared/                 # Optional shared types and schemas
├── docs/                   # Product and architecture documentation
└── README.md
```

## Application routes

| Route | Purpose | Scope |
| --- | --- | --- |
| `/` | Dashboard | Placeholder |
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

A database, API keys, and backend server are not required for the current frontend milestone.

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

Run `npm run` to view the available project scripts, including any configured linting command. Backend setup instructions and environment variable documentation will be added when the API and database are implemented.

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
| OPS-002 | Application shell, routing, responsive navigation, accessibility, and verification | In progress |
| OPS-003 | Dashboard and typed mock data | Planned |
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

## Copyright

Copyright © 2026 Drake Perkins. All rights reserved.

This project is publicly available for portfolio
and educational review. No permission is granted
to reuse, modify, or distribute the source code
without prior written authorization, except as
permitted by applicable law and GitHub's Terms of Service.
