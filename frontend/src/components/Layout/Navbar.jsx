import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../Common/ThemeToggle';
import { LogOut, FolderKanban, LayoutDashboard, CheckSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Branding */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2 text-emerald-600 dark:text-emerald-500 hover:opacity-90 transition-opacity">
              <FolderKanban className="w-7 h-7" />
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                Kently
              </span>
            </Link>
          </div>

          {/* Navigation Links for Authenticated Users */}
          {user && (
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/dashboard"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive('/dashboard')
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-100'
                  }
                `}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
              <Link
                to="/tasks"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                  ${isActive('/tasks')
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-100'
                  }
                `}
              >
                <CheckSquare className="w-4 h-4" />
                Tasks
              </Link>
            </div>
          )}

          {/* Settings & User Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800">
                {/* User Info Avatar */}
                <div className="flex flex-col text-right hidden sm:flex">
                  <span className="text-sm font-bold text-slate-850 dark:text-slate-150 leading-4">
                    {user.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Student
                  </span>
                </div>
                
                {/* Avatar Badge */}
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-sm select-none">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-450 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all duration-200"
                  title="Logout Session"
                  aria-label="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-250 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mobile Nav Header for authenticated users */}
      {user && (
        <div className="flex md:hidden items-center justify-around border-t border-slate-100 dark:border-slate-800/60 py-2 bg-white/95 dark:bg-slate-900/95">
          <Link
            to="/dashboard"
            className={`flex flex-col items-center gap-0.5 text-xs font-semibold px-4 py-1.5 rounded-xl transition-all
              ${isActive('/dashboard')
                ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-500/5'
                : 'text-slate-500 dark:text-slate-400'
              }
            `}
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link
            to="/tasks"
            className={`flex flex-col items-center gap-0.5 text-xs font-semibold px-4 py-1.5 rounded-xl transition-all
              ${isActive('/tasks')
                ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-500/5'
                : 'text-slate-500 dark:text-slate-400'
              }
            `}
          >
            <CheckSquare className="w-5 h-5" />
            Tasks
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
