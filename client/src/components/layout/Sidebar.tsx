import { Link, NavLink } from "react-router";
import {
  type LucideIcon,
  Layers,
  X,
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

interface SidebarProps {
  isOpen: boolean;
  onCloseSidebar: () => void;
}

export function Sidebar({ isOpen, onCloseSidebar}: SidebarProps) {
  return (
    <aside 
      id="primary-sidebar" 
      className={`w-60 shrink-0
        bg-slate-900 text-white p-4 flex-col
        fixed top-0 left-0 z-50 h-dvh overflow-y-auto
        md:static md:h-auto md:min-h-screen
        ${isOpen ? "flex" : "hidden"} md:flex`}
    >
      
      <div className="flex justify-between items-center mb-8">
        <Link 
          to="/" 
          className="flex items-center gap-2 text-xl font-semibold
            rounded-md focus-visible:outline-2
            focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          onClick={onCloseSidebar}
        >
          <Layers 
            size={20} 
            className="text-blue-400" 
            aria-hidden="true"
          />
          OpsDesk
        </Link>
        <button
          type="button"
          onClick={onCloseSidebar}
          className="flex md:hidden size-10 items-center justify-center
              rounded-md hover:bg-slate-800
              focus-visible:outline-2 focus-visible:outline-blue-600"
          aria-label="Close navigation"
        >
          <X size={20} aria-hidden="true"/>
        </button>
      </div>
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
            onClick={onCloseSidebar}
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