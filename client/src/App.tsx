// App.tsx — The Route Configuration
import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router";
import { AppLayout }  from "./components/layout/AppLayout";
import CreateIncidentPage from "./pages/CreateIncidentPage";
import DashboardPage from "./pages/DashboardPage";
import IncidentsPage from "./pages/IncidentsPage";
import TeamsPage from "./pages/TeamsPage";
import UsersPage from "./pages/UsersPage.tsx"
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";
import IncidentDetailsPage from "./pages/IncidentDetailsPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { 
        index: true, 
        element: <DashboardPage />,
        handle: { title: "Dashboard" }, 
      },
      { 
        path: "incidents", 
        element: <IncidentsPage />,
        handle: { title: "Incidents" },
      },
      {
        path: "incidents/new",
        element: <CreateIncidentPage />,
        handle: { title: "New incident" },
      },
      {
        path: "incidents/:incidentId",
        element: <IncidentDetailsPage />,
        handle: { title: "Incident details" },
      },
      { 
        path: "teams", 
        element: <TeamsPage />,
        handle: { title: "Teams" },
      },
      { 
        path: "users", 
        element: <UsersPage />,
        handle: { title: "Users" }, 
      },
      { 
        path: "settings", 
        element: <SettingsPage />,
        handle: { title: "Settings" }, 
      },
      { 
        path: "*", 
        element: <NotFoundPage />,
        handle: { title: "Page Not Found" }, 
      },
    ],
  },
  
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
