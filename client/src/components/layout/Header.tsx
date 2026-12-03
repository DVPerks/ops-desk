import { useMatches } from "react-router";
import { Bell } from "lucide-react";

export function Header() {
  const matches = useMatches();
  const handle = matches.at(-1)?.handle;

  const pageTitle =
    handle &&
    typeof handle === "object" &&
    "title" in handle &&
    typeof handle.title === "string"
      ? handle.title
      : "Workspace";

  return (
    <header className="h-16 shrink-0 flex items-center justify-between bg-white px-6 border-b border-slate-200">
      <span className="text-lg font-semibold text-slate-700">{pageTitle}</span>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-600" aria-hidden="true" />

        <div className="size-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
          DP
        </div>
      </div>
    </header>
  );
}
