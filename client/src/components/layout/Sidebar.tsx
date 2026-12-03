import { Link, NavLink } from "react-router";
import {
  type LucideIcon,
  Layers,
  LayoutDashboard,
  Ticket,
  Users,
  User,
  Settings,
} from "lucide-react";


type NavigationItem = {
  icon: LucideIcon;
  label: string;
  path: string;
  end?: boolean;
};

const navigationItems: NavigationItem[] = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { label: "Incidents", path: "/incidents", icon: Ticket },
  { label: "Teams", path: "/teams", icon: Users },
  { label: "Users", path: "/users", icon: User },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-60 shrink-0 min-h-screen bg-slate-900 text-white p-4 flex flex-col">
      
      <Link 
        to="/" 
        className="flex items-center gap-2 text-xl font-semibold mb-8
          rounded-md focus-visible:outline-2
          focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        <Layers 
          size={20} 
          className="text-blue-400" 
          aria-hidden="true"
        />
        OpsDesk
      </Link>
      <nav 
        aria-label="Primary navigation"
        className="flex flex-col gap-2"
      >
        <h2 className="text-xs font-medium text-slate-400 uppercase tracking-wider px-3">Workspace</h2>
        {navigationItems.map(({icon: Icon, label, path, end}) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm 
              font-medium transition-colors focus-visible:outline-2 
              focus-visible:outline-offset-2 focus-visible:outline-blue-400 
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={18} aria-hidden="true"/>
            {label}
          </NavLink>
        ))}
      </nav>
      <footer className="mt-auto pt-3 text-xs text-slate-400 border-t border-t-slate-600">
        OpsDesk v1.0
      </footer>
    </aside>
  );
}