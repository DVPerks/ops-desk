// App.tsx — The Route Configuration
import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router";
import { AppLayout }  from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import IncidentsPage from "./pages/IncidentsPage";
import TeamsPage from "./pages/TeamsPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "incidents", element: <IncidentsPage /> },
      { path: "teams", element: <TeamsPage /> },
      { path: "users", element: <UsersPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "#", element: <NotFoundPage /> },
    ],
  },
  
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
