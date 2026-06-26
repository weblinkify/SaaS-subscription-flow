import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const navItem = (path: string, label: string) => (
    <Link
      to={path}
      className={`block px-4 py-2 rounded-lg transition ${
        location.pathname === path
          ? "bg-slate-800 text-white"
          : "text-slate-300 hover:bg-slate-800"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <aside className="w-64 h-screen fixed bg-slate-900 text-white flex flex-col">
      <div className="p-6 font-bold text-xl border-b border-slate-800">
        SaaSFlow
      </div>

      <nav className="p-4 space-y-2">
        {navItem("/", "Dashboard")}
        {navItem("/plans", "Plans")}
        {navItem("/billing", "Billing")}
        {navItem("/settings", "Settings")}
      </nav>

      <div className="mt-auto p-4 text-xs text-slate-500 border-t border-slate-800">
        v1.0 SaaS Platform
      </div>
    </aside>
  );
}
