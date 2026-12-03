import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Award,
  Bell,
  Bookmark,
  Building2,
  ClipboardCheck,
  FileText,
  Inbox,
  LayoutDashboard,
  User,
  Users,
  X,
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

export interface SidebarNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeCount?: number;
}

interface DashboardSidebarProps {
  mode: 'student' | 'admin';
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function DashboardSidebar({
  mode,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const { unreadNotificationsCount, submissions, savedScholarshipIds } = useApp();
  const pendingSubmissions = submissions.filter((s) => s.status === 'Pending').length;

  const studentItems: SidebarNavItem[] = [
    { label: 'Dashboard', to: '/student/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', to: '/student/profile', icon: User },
    {
      label: 'Saved Scholarships',
      to: '/student/saved-scholarships',
      icon: Bookmark,
      badgeCount: savedScholarshipIds.length,
    },
    { label: 'My Applications', to: '/student/applications', icon: FileText },
    {
      label: 'Notifications',
      to: '/student/notifications',
      icon: Bell,
      badgeCount: unreadNotificationsCount,
    },
  ];

  const adminItems: SidebarNavItem[] = [
    { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Scholarships', to: '/admin/scholarships', icon: Award },
    { label: 'Students', to: '/admin/students', icon: Users },
    { label: 'Colleges', to: '/admin/colleges', icon: Building2 },
    {
      label: 'Submissions',
      to: '/admin/submissions',
      icon: Inbox,
      badgeCount: pendingSubmissions,
    },
  ];

  const items = mode === 'student' ? studentItems : adminItems;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64">
      <div className="h-16 px-5 flex items-center justify-between border-b border-slate-200">
        <Link
          to="/"
          className="text-lg font-bold tracking-tight text-slate-900 font-display whitespace-nowrap"
        >
          Scholar<span className="text-blue-600">Path</span>
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="px-4 py-4">
        <p className="px-3 text-xs font-semibold text-slate-400">
          {mode === 'student' ? 'Student Portal' : 'Administration'}
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                )
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                  {item.badgeCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 space-y-2 text-xs">
        <Link
          to={mode === 'student' ? '/admin/dashboard' : '/student/dashboard'}
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-950 font-medium transition-colors"
        >
          <ClipboardCheck className="h-4 w-4 shrink-0" />
          <span>Switch to {mode === 'student' ? 'Admin Panel' : 'Student Portal'}</span>
        </Link>
        <Link
          to="/scholarships"
          onClick={onCloseMobile}
          className="block px-3 py-2 rounded-lg text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          Return to Public Directory
        </Link>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-slate-900/40 backdrop-blur-[2px]"
          onClick={onCloseMobile}
        >
          <div onClick={(e) => e.stopPropagation()}>{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
