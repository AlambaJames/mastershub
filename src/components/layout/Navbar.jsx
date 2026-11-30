import React from "react";
import { Shield, Terminal, LogOut, BookOpen, UserCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function Navbar({
  onOpenAuth,
  onOpenAdminLogin,
  onOpenTerminal,
  activeView,
  setActiveView,
}) {
  const { currentUser, logout } = useApp();

  return (
    <header className="sticky top-0 z-30 border-b border-ash-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveView("catalog")}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-ash-900 bg-ash-900 text-lg font-bold text-white">
            M
          </span>
          <div>
            <span className="block text-xl font-bold tracking-tight text-ash-900">
              MastersHub
            </span>
            <span className="block text-[11px] uppercase tracking-wider text-ash-700">
              Engineering &amp; IT Academy
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-2 sm:gap-3">
          {currentUser?.role !== "admin" && (
            <button
              type="button"
              onClick={() => setActiveView("catalog")}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-sm transition ${
                activeView === "catalog"
                  ? "border-ash-900 bg-ash-900 text-white"
                  : "border-ash-200 bg-white text-ash-900 hover:bg-ash-100"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Courses</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 rounded border border-ash-300 bg-ash-50 px-3 py-1.5 text-sm text-ash-900 transition hover:bg-ash-100"
          >
            <Terminal className="h-4 w-4" />
            <span className="hidden sm:inline">Open Terminal</span>
          </button>

          {!currentUser && (
            <>
              <button
                type="button"
                onClick={onOpenAuth}
                className="rounded border border-ash-900 bg-ash-900 px-3.5 py-1.5 text-sm font-medium text-white transition hover:bg-ash-800"
              >
                Sign In / Sign Up
              </button>

              <button
                type="button"
                onClick={onOpenAdminLogin}
                title="Sign In as Admin"
                aria-label="Sign In as Admin"
                className="inline-flex items-center gap-1.5 rounded border border-ash-300 bg-white px-2.5 py-1.5 text-sm text-ash-900 transition hover:bg-ash-100"
              >
                <Shield className="h-4 w-4" />
                <span className="hidden md:inline">Admin</span>
              </button>
            </>
          )}

          {currentUser && (
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 rounded border border-ash-200 bg-ash-50 px-3 py-1 text-xs sm:flex">
                <UserCheck className="h-3.5 w-3.5 text-ash-900" />
                <span className="font-medium text-ash-900">
                  {currentUser.name || currentUser.email}
                </span>
                {currentUser.role === "student" && currentUser.studentId && (
                  <span className="text-ash-700">({currentUser.studentId})</span>
                )}
              </div>

              {currentUser.role === "admin" && (
                <button
                  type="button"
                  onClick={() => setActiveView("admin")}
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-sm ${
                    activeView === "admin"
                      ? "border-ash-900 bg-ash-900 text-white"
                      : "border-ash-300 bg-white text-ash-900"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  <span>Admin Console</span>
                </button>
              )}

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1 rounded border border-ash-200 bg-white px-2.5 py-1.5 text-sm text-ash-800 transition hover:bg-ash-100"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}