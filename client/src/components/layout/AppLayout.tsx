import { useState } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { IncidentProvider } from "../../features/incidents/context/IncidentProvider";

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = () => {
    setIsSidebarOpen(true);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onCloseSidebar={closeSidebar}
      />

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}
      <div className={`flex flex-1 flex-col min-w-0`}>
        <Header 
          isOpen={isSidebarOpen}
          onOpenSidebar={openSidebar} 
        />

        <main className="flex-1 bg-slate-50 p-6">
          <IncidentProvider>
            <Outlet />
          </IncidentProvider>
        </main>
      </div>
    </div>
  );
}
