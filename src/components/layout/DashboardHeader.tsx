import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Breadcrumb } from '../shared/Breadcrumb';

interface DashboardHeaderProps {
  mode: 'student' | 'admin';
  onOpenMobile: () => void;
}

const ROUTE_LABELS: Record<string, string> = {
  '/student/dashboard': 'Dashboard',
  '/student/profile': 'My Profile',
  '/student/saved-scholarships': 'Saved Scholarships',
  '/student/applications': 'My Applications',
  '/student/notifications': 'Notifications',
  '/admin/dashboard': 'Overview',
  '/admin/scholarships': 'Manage Scholarships',
  '/admin/students': 'Manage Students',
  '/admin/colleges': 'Manage Colleges',
  '/admin/submissions': 'Review Submissions',
};

export function DashboardHeader({ mode, onOpenMobile }: DashboardHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, studentProfile, logout } = useApp();

  const currentLabel = ROUTE_LABELS[location.pathname] || 'Dashboard';
  const displayName =
    user?.name ||
    (mode === 'admin'
      ? 'Claire Bennett'
      : `${studentProfile.firstName} ${studentProfile.lastName}`);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open sidebar navigation"
          className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Breadcrumb
          items={[
            {
              label: mode === 'student' ? 'Student Portal' : 'Admin Panel',
              href: mode === 'student' ? '/student/dashboard' : '/admin/dashboard',
            },
            { label: currentLabel },
          ]}
        />
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <Link
          to="/scholarships"
          className="hidden sm:inline-flex text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors whitespace-nowrap"
        >
          Browse Catalog
        </Link>
        <div className="h-4 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold text-slate-900 leading-none">{displayName}</p>
            <p className="text-[11px] text-slate-500 mt-1 leading-none">
              {mode === 'admin' ? 'Platform Administrator' : studentProfile.educationLevel}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            title="Sign out"
            aria-label="Sign out"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
