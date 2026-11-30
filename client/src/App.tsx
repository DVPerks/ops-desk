// App.tsx — The Route Configuration
import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router";
import { AppLayout }  from "./components/layout/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import SettingsPage from "./pages/SettingsPage";
import NotFoundPage from "./pages/NotFoundPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },
  {
    path: "#",
    element: <NotFoundPage />,
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return <RouterProvider router={router} />;
}
