# OpsDesk

OpsDesk is a full-stack IT incident management application in development. It provides a centralized workspace for reporting, investigating, tracking, and resolving technical incidents.

Built as a portfolio project, OpsDesk demonstrates React and TypeScript frontend architecture, C# and ASP.NET Core REST API development, shared UI components, server-side validation, and maintainable application design. The next major milestone is persistent relational data storage with Entity Framework Core.

## Project status

**Current milestone: End-to-end incident CRUD and reusable UI components**

The React client communicates with an ASP.NET Core Web API. Incident records are currently stored in memory on the server, rather than in the frontend's mock data. Creating, resolving, and deleting incidents updates the shared application state after the server confirms the operation.

| Feature | Status |
| --- | --- |
| Responsive application shell and navigation | Implemented |
| Dashboard statistics, recent incidents, and seven-day activity chart | Implemented |
| Incident table with search, sorting, and filtering | Implemented |
| Incident creation form and details page | Implemented |
| ASP.NET Core controller-based CRUD API | Implemented |
| DTOs, request validation, service interface, and dependency injection | Implemented |
| React-to-API integration and asynchronous mutation handling | Implemented |
| Reusable Button, Card, Badge, and Modal components | Implemented; browser and keyboard QA ongoing |
| Relational database and Entity Framework Core migrations | Next milestone |
| Authentication, authorization, assignments, comments, and activity history | Planned |
| Deployment, CI/CD, and broader automated coverage | Planned |

**Development limitation:** records persist across browser refreshes while the API process is running, but restart from seed data when the backend restarts. No production database, authenticated user management, or public deployment is claimed.

## Features

### Dashboard

- Open, critical, in-progress, and resolved-this-week incident counts.
- Recent incidents, ordered by creation timestamp.
- Seven-day incident activity visualization with reported and resolved counts.
- Local-calendar date handling and date-keyed aggregation that includes days with no activity.

Dashboard metrics are derived from the shared incident records. Resolution counts currently reflect the stored resolution timestamp, not a complete historical log of repeated status transitions.

### Incident management

- Search and filter incidents by status, priority, and category.
- View status and priority badges, formatted dates, and assignment information.
- Report new incidents using a validated creation form.
- Open a dedicated incident details page, including description, metadata, and timestamps.
- Resolve incidents through the API, using server-generated status and timestamp updates.
- Delete incidents after an explicit confirmation.
- Display request failures and pending action states; initial loading, empty, and not-found states are handled where applicable.

### Reusable UI

- Responsive navigation, shared page layout, and route-aware headings.
- Reusable buttons with primary, secondary, and destructive variants.
- Composable cards and card content/header components.
- Reusable status and priority badges.
- A confirmation modal based on the native HTML dialog element.

Keyboard behavior, focus management, contrast, and responsive layouts remain ongoing accessibility QA work.

## Technology stack

| Layer | Technology | Status |
| --- | --- | --- |
| Frontend | React, TypeScript | In use |
| Build tooling | Vite | In use |
| Routing | React Router, Data Mode | In use |
| Styling | Tailwind CSS v4, Lucide React | In use |
| Data visualization | Recharts | In use |
| Shared frontend state | React Context and hooks | In use |
| HTTP integration | Fetch API, JSON, Vite development proxy | In use |
| Backend | C#, ASP.NET Core Web API, .NET 10 | In use |
| API validation | DTOs and Data Annotations | In use |
| Backend architecture | Services, interfaces, dependency injection | In use |
| Frontend testing | Vitest | In use |
| Data access | Entity Framework Core | Planned |
| Database | Relational SQL database (provider to be selected) | Planned |
| Authentication and authorization | ASP.NET Core authentication and role-based permissions | Planned |
| Integration testing and deployment | .NET testing tooling, CI/CD, hosting | Planned |

The original Node.js/Express backend proposal has been replaced by C# and ASP.NET Core. The frontend remains React and TypeScript.

## Application architecture

```mermaid
flowchart TD
    P["React pages and reusable UI"] --> C["Incident context/provider"]
    C --> A["Frontend incident API module"]
    A <-->|HTTP / JSON| V["ASP.NET Core controllers"]
    V --> I["IIncidentService"]
    I --> S["IncidentService"]
    S --> M["In-memory incident collection"]
    S -. Future .-> E["Entity Framework Core"]
    E -. Future .-> DB[("Relational SQL database")]
```

### Frontend

React Router renders pages within a persistent application shell. The IncidentProvider manages shared incident state and coordinates HTTP requests through an API module. Feature-specific components compute derived data and present incident records.

- **API module:** request configuration, HTTP status checking, JSON parsing, and CRUD calls.
- **IncidentProvider:** loading and error state, data retrieval with request cancellation, and immutable state updates after successful mutations.
- **Pages:** routing, form state, user interactions, and error presentation.
- **UI components:** reusable presentation and accessibility patterns.

Mutations use pessimistic updates: the client waits for API success before changing its local copy of the incident collection. The backend remains the source of truth.

### Backend

- **Controllers:** define REST routes, accept and validate request data, invoke services, and return appropriate HTTP responses.
- **DTOs:** restrict the fields clients can submit and validate supported values.
- **Services:** own incident business logic, status rules, ID and timestamp generation, and temporary storage.
- **Interfaces and dependency injection:** decouple controllers from the concrete incident service.

The current in-memory service is registered as a singleton so records are shared between HTTP requests. Collection operations are synchronized, and the service returns copied incident objects rather than exposing mutable internal storage. The planned EF Core implementation will replace the in-memory collection and move the database-backed service to an appropriate scoped lifetime.

## REST API

The development API is accessible at `http://localhost:5255/api/incidents` with the current launch configuration.

| Method | Endpoint | Successful response |
| --- | --- | --- |
| GET | `/api/incidents` | 200 — all incidents |
| GET | `/api/incidents/{id}` | 200 — incident details |
| POST | `/api/incidents` | 201 — created incident and Location header |
| PATCH | `/api/incidents/{id}/status` | 200 — updated incident |
| DELETE | `/api/incidents/{id}` | 204 — no content |

Invalid DTO data produces a 400 response. Requests for missing incidents return 404 where applicable.

### Create an incident

```json
{
  "title": "Unable to access VPN",
  "description": "Employee cannot connect to the corporate VPN.",
  "priority": "high",
  "category": "network",
  "reporterId": "USR-001"
}
```

The server generates the incident ID, defaults the status to `open`, and sets creation and update timestamps.

Current priorities: `critical`, `high`, `medium`, `low`.

Current categories: `hardware`, `software`, `network`, `security`, `infrastructure`, `other`.

### Update status

```json
{
  "status": "resolved"
}
```

Supported statuses: `open`, `assigned`, `in-progress`, `resolved`, `closed`.

A status change updates `updatedAt`. Moving to a completed status sets a resolution timestamp if one is not already present. Closing an already resolved incident preserves the original resolution timestamp; reopening clears it. Re-submitting the same status does not change its timestamps.

Strict transition rules, authenticated reporter identity, record-level authorization, audit history, and resolution summaries are planned improvements. The current API is for local development using fictional data.

## Application routes

| Route | Purpose | Status |
| --- | --- | --- |
| `/` | Dashboard | Implemented |
| `/incidents` | Incident list | Implemented |
| `/incidents/new` | Create an incident | Implemented |
| `/incidents/:incidentId` | Incident details and actions | Implemented |
| `/teams` | Team management | Placeholder |
| `/users` | User management | Placeholder |
| `/settings` | Application preferences | Placeholder |
| `*` | Not-found route | QA follow-up |
| `/login` | Authentication | Planned |
| `/analytics`, `/audit-log` | Reporting and administrative history | Advanced scope |

## Repository structure

Representative structure; nonessential generated files and individual test files are omitted.

```text
ops-desk/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   │       ├── Badge.tsx
│   │   │       ├── Button.tsx
│   │   │       ├── Card.tsx
│   │   │       └── Modal.tsx
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   └── incidents/
│   │   │       ├── api/incidentsApi.ts
│   │   │       ├── components/
│   │   │       ├── context/
│   │   │       ├── hooks/
│   │   │       ├── types/
│   │   │       └── utils/
│   │   ├── pages/
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── IncidentsPage.tsx
│   │   │   ├── CreateIncidentPage.tsx
│   │   │   └── IncidentDetailsPage.tsx
│   │   ├── types/incident.ts
│   │   ├── utils/
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── Controllers/
│   │   └── IncidentsController.cs
│   ├── DTOs/
│   │   ├── CreateIncidentRequest.cs
│   │   └── UpdateIncidentStatusRequest.cs
│   ├── Models/
│   │   └── Incident.cs
│   ├── Services/
│   │   ├── IIncidentService.cs
│   │   └── IncidentService.cs
│   └── Program.cs
├── docs/
└── README.md
```

## Getting started

### Prerequisites

- Git
- Node.js and npm (a version supported by the installed Vite version)
- .NET 10 SDK

A separate database or API key is not required for the current in-memory milestone.

### Start the backend

From the repository root, open a terminal:

```bash
cd server
dotnet restore
dotnet watch run
```

Use the URL printed by ASP.NET Core. The development configuration uses `http://localhost:5255`.

### Start the frontend

In a second terminal, from the repository root:

```bash
cd client
npm ci
npm run dev
```

If a compatible npm lockfile is unavailable, use `npm install` instead.

Open the Vite URL, typically `http://localhost:5173`.

The Vite `/api` proxy forwards requests to the ASP.NET Core backend. If the backend port changes, update the proxy target in `client/vite.config.ts`. Both servers need to remain running. This proxy is a local development configuration, not a production deployment strategy.

### Verify the API connection

Open `http://localhost:5173/api/incidents` while both servers are running. A successful request returns the JSON incident collection through the Vite proxy.

## Building and testing

From `client/`:

```bash
npm run lint
npm run test:run
npm run build
```

From `server/`:

```bash
dotnet build
```

On Windows, stop the running API process before building separately if the executable is locked.

Frontend unit tests cover dashboard incident activity aggregation and incident filtering, including date boundaries, empty collections, invalid timestamps, and input immutability. API requests and frontend workflows have been developed and exercised manually; automated backend integration tests and full browser regression tests remain planned. Run the commands above for the current repository's results.

Recommended end-to-end checks:

- Load incidents from the API and verify dashboard metrics.
- Create a valid incident and reject invalid requests.
- Open incident details by URL and refresh the page.
- Resolve an open incident and verify server-generated timestamps.
- Cancel deletion, then confirm deletion and verify the record is removed.
- Check missing incident, loading, and API error states.
- Check keyboard navigation, modal focus, and mobile layouts.

## Planned relational data model

| Entity | Purpose |
| --- | --- |
| Incidents | Incident data, status, priority, assignment, and timestamps |
| Users | Accounts and roles |
| Teams | Organizational groups |
| Team members | User-to-team membership relationships |
| Comments | Incident discussion |
| Incident activity | Status transitions, assignments, and other workflow events |
| Audit logs | Administrative and security-relevant actions |

Database work will introduce EF Core, a relational provider, migrations, primary and foreign keys, constraints, appropriate indexes, and asynchronous data access. The first persistence milestone will store incidents across backend restarts; team and user relationships will follow.

## Development roadmap

| Milestone | Status |
| --- | --- |
| OPS-001 — React, TypeScript, Vite, routing, and styling | Implemented |
| OPS-002 — Responsive application shell | Implemented; accessibility QA ongoing |
| OPS-003 — Dashboard metrics, activity, and unit tests | Implemented |
| OPS-004 — Incident list, filtering, and detail view | Implemented |
| OPS-005 — Incident creation, validation, and status workflows | Implemented |
| OPS-006A — ASP.NET Core API, services, DI, and client integration | Implemented |
| OPS-006B — Entity Framework Core and SQL persistence | Next |
| OPS-007 — Authentication, authorization, users, and teams | Planned |
| OPS-008 — Comments and incident activity history | Planned |
| OPS-009 — Pagination, advanced filtering, and workflow refinements | Planned |
| OPS-010 — Notifications and analytics | Advanced |
| OPS-011 — Broader testing, CI/CD, and deployment | Planned |

See the [design specification](docs/opsdesk-design-spec-v1.2.md) for earlier scope and visual direction. It predates the ASP.NET Core migration; this README reflects the current implementation direction.

## Engineering objectives

OpsDesk emphasizes maintainable separation of concerns, strict TypeScript, reusable UI, REST semantics, server-side validation, dependency injection, and data integrity. Its goal is to demonstrate an end-to-end full-stack workflow rather than maximize feature count.

Additional production concerns include runtime validation of API responses, authentication and authorization, durable persistence, concurrency control, auditability, accessibility verification, and deployment configuration. The application uses fictional incident records and demo user IDs only.
