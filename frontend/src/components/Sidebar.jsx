
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Workflow,
  LayoutDashboard,
  Terminal,
  History,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },
    {
      name: "AI Commands",
      path: "/commands",
      icon: Terminal
    },
    {
      name: "Action History",
      path: "/history",
      icon: History
    }
  ];

  const sidebarContent = (
    <>
      <div className="mb-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-600 p-2">
            <Workflow size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold">IntentFlow AI</h1>
            <p className="text-xs text-slate-400">
              Business Operations
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 md:hidden"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {link.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 pt-5">
        <p className="mb-1 text-sm font-semibold">
          {user?.name || "User"}
        </p>

        <p className="mb-4 text-xs capitalize text-slate-400">
          {user?.role || "Employee"}
        </p>

        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-red-400 hover:bg-slate-800"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="absolute right-4 top-4 z-40 rounded-lg bg-slate-950 p-3 text-white shadow-lg md:hidden"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex min-h-screen w-72 flex-col bg-slate-950 p-5 text-white shadow-xl transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-slate-950 p-5 text-white md:flex">
        {sidebarContent}
      </aside>
    </>
  );
}

export default Sidebar;
