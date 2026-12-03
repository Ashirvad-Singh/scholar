import React, { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  navItems: { label: string; to: string }[];
}

export function MobileNavigation({
  open,
  onClose,
  navItems,
}: MobileNavigationProps) {
  const { user, logout } = useApp();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="w-full max-w-xs bg-white h-full shadow-xl flex flex-col border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
          <Link
            to="/"
            onClick={onClose}
            className="text-lg font-bold tracking-tight text-slate-900 font-display"
          >
            Scholar<span className="text-blue-600">Path</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-200 space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-400">Guides & Info</p>
            <Link
              to="/essay-examples"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
            >
              Essay Examples
            </Link>
            <Link
              to="/interview-prep"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
            >
              Interview Preparation
            </Link>
            <Link
              to="/about"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
            >
              Contact Us
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-1">
            <p className="px-3 text-xs font-semibold text-slate-400">Portals</p>
            <Link
              to="/student/dashboard"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Student Dashboard
            </Link>
            <Link
              to="/admin/dashboard"
              onClick={onClose}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 space-y-2">
          {user ? (
            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              className="w-full h-10 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Sign out ({user.name})
            </button>
          ) : (
            <>
              <Link
                to="/register"
                onClick={onClose}
                className="w-full h-10 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                Create Free Account
              </Link>
              <Link
                to="/login"
                onClick={onClose}
                className="w-full h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
