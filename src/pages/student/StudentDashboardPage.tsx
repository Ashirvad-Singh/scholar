import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { STUDENT_PROGRESS_DATA } from '../../services/mockData';
import { cn, formatCurrency, formatDate, getDaysUntil } from '../../lib/utils';
import { StatCard } from '../../components/shared/StatCard';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';

const STATUS_COLORS: Record<string, string> = {
  Awarded: 'text-emerald-700 font-semibold',
  Finalist: 'text-violet-700 font-semibold',
  'Under Review': 'text-blue-700 font-medium',
  Submitted: 'text-slate-700 font-medium',
  'In Progress': 'text-amber-700 font-medium',
};

export function StudentDashboardPage() {
  const {
    studentProfile,
    profileCompletion,
    scholarships,
    savedScholarshipIds,
    applications,
    notifications,
  } = useApp();

  const totalAppliedValue = applications.reduce((acc, item) => acc + item.awardAmount, 0);
  const upcomingDeadlines = scholarships
    .filter((s) => s.status === 'Published' && savedScholarshipIds.includes(s.id))
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 4);

  const recommended = scholarships
    .filter(
      (s) =>
        s.status === 'Published' &&
        !applications.some((a) => a.scholarshipId === s.id)
    )
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Welcome Header & Profile Completion */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold text-blue-700">Student Workspace</p>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900">
            Welcome back, {studentProfile.firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {studentProfile.highSchoolOrCollege} · {studentProfile.intendedMajor} · Class of{' '}
            {studentProfile.graduationYear}
          </p>
        </div>

        <div className="lg:w-80 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Profile Completion</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {profileCompletion}%
            </span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">
              {profileCompletion === 100
                ? 'Profile ready for priority matching'
                : 'Complete details to improve matches'}
            </span>
            <Link
              to="/student/profile"
              className="font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap"
            >
              Edit profile
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Active Applications"
          value={applications.length}
          trend="1 Finalist"
          trendTone="positive"
          helper="Across 2027 funding cycle"
        />
        <StatCard
          label="Potential Award Value"
          value={formatCurrency(totalAppliedValue)}
          trend="+14% this month"
          trendTone="positive"
          helper="Combined applied scholarships"
        />
        <StatCard
          label="Saved Scholarships"
          value={savedScholarshipIds.length}
          helper="Bookmarked for review"
        />
        <StatCard
          label="Unread Alerts"
          value={notifications.filter((n) => !n.read).length}
          trend={notifications.some((n) => !n.read) ? 'Action needed' : 'All caught up'}
          trendTone={notifications.some((n) => !n.read) ? 'attention' : 'neutral'}
          helper="Deadlines & status updates"
        />
      </div>

      {/* Chart + Upcoming Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Cumulative Scholarship Funding Pipeline ($K)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Monthly total award value of applications submitted or in progress.
            </p>
          </div>
          <div className="mt-6 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={STUDENT_PROGRESS_DATA}
                margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="studentPipelineFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  tickFormatter={(v) => `$${v}K`}
                />
                <Tooltip
                  formatter={(value) => [`$${Number(value ?? 0)}K`, 'Pipeline Value']}
                  contentStyle={{
                    borderRadius: '0.5rem',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="potentialK"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#studentPipelineFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">Upcoming Deadlines</h2>
              <Link
                to="/student/saved-scholarships"
                className="text-xs font-medium text-blue-600 hover:text-blue-800"
              >
                View saved
              </Link>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Prioritized by closing date from your bookmarked awards.
            </p>

            {upcomingDeadlines.length === 0 ? (
              <p className="mt-6 text-sm text-slate-500">
                Bookmark scholarships in the directory to track their deadlines here.
              </p>
            ) : (
              <ul className="mt-5 divide-y divide-slate-100">
                {upcomingDeadlines.map((item) => {
                  const days = getDaysUntil(item.deadline);
                  return (
                    <li
                      key={item.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/scholarships/${item.slug}`}
                          className="text-sm font-medium text-slate-900 hover:text-blue-700 block truncate"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                          {item.awardDisplay} · {item.category}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-mono font-semibold text-slate-800 tabular-nums">
                          {formatDate(item.deadline)}
                        </p>
                        <p
                          className={cn(
                            'text-[11px] font-mono tabular-nums mt-0.5',
                            days <= 45 ? 'text-amber-700' : 'text-slate-400'
                          )}
                        >
                          {days > 0 ? `${days}d left` : 'Due soon'}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* Applications Status & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Application Status</h2>
            <Link
              to="/student/applications"
              className="text-xs font-medium text-blue-600 hover:text-blue-800"
            >
              Manage all →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                  <th className="py-3 px-6">Scholarship</th>
                  <th className="py-3 px-4 text-right">Award</th>
                  <th className="py-3 px-4">Deadline</th>
                  <th className="py-3 px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.slice(0, 5).map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/60">
                    <td className="py-3.5 px-6">
                      <Link
                        to={`/scholarships/${app.scholarshipSlug}`}
                        className="font-medium text-slate-900 hover:text-blue-700"
                      >
                        {app.scholarshipTitle}
                      </Link>
                      <p className="text-xs text-slate-500">{app.organization}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(app.awardAmount)}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatDate(app.deadline)}
                    </td>
                    <td className="py-3.5 px-6 text-right whitespace-nowrap">
                      <span className={cn('text-xs', STATUS_COLORS[app.status] || 'text-slate-700')}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Recent Notifications</h2>
            <Link
              to="/student/notifications"
              className="text-xs font-medium text-blue-600 hover:text-blue-800"
            >
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-slate-100">
            {notifications.slice(0, 4).map((note) => (
              <li key={note.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-blue-700">{note.category}</span>
                  <span>{note.timestamp}</span>
                </div>
                <p
                  className={cn(
                    'mt-1 text-sm',
                    note.read ? 'text-slate-700' : 'font-semibold text-slate-900'
                  )}
                >
                  {note.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{note.message}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Recommended Scholarships */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recommended for Your Profile</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Matched to {studentProfile.educationLevel} · {studentProfile.intendedMajor} ·{' '}
              {studentProfile.state}
            </p>
          </div>
          <Link
            to="/scholarships"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap"
          >
            Browse directory
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommended.map((item) => (
            <ScholarshipCard key={item.id} scholarship={item} variant="compact" />
          ))}
        </div>
      </section>
    </div>
  );
}
