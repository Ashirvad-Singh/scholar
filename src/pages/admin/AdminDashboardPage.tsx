import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { ADMIN_ANALYTICS_MONTHLY } from '../../services/mockData';
import { formatCurrency, formatDate } from '../../lib/utils';
import { StatCard } from '../../components/shared/StatCard';
import { Button } from '../../components/ui/Button';

const CHART_COLORS = ['#2563eb', '#6d28d9', '#0f172a', '#0284c7', '#4f46e5', '#334155'];

export function AdminDashboardPage() {
  const {
    scholarships,
    managedStudents,
    submissions,
    approveSubmission,
    rejectSubmission,
  } = useApp();

  const publishedCount = scholarships.filter((s) => s.status === 'Published').length;
  const pendingSubmissions = submissions.filter((s) => s.status === 'Pending');

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    scholarships.forEach((s) => {
      counts.set(s.category, (counts.get(s.category) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [scholarships]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Platform Operations</p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">
            Admin Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor active scholarship inventory, student engagement, and provider submission reviews.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/submissions"
            className="h-10 px-4 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Review Queue ({pendingSubmissions.length})
          </Link>
          <Link
            to="/admin/scholarships"
            className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap"
          >
            Manage Scholarships
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Total Scholarships"
          value={scholarships.length}
          trend="+3 this week"
          trendTone="positive"
          helper="All catalog entries"
        />
        <StatCard
          label="Published Scholarships"
          value={publishedCount}
          trend="Live in directory"
          trendTone="neutral"
          helper="Visible to students"
        />
        <StatCard
          label="Registered Students"
          value={managedStudents.length.toLocaleString()}
          trend="+18% YoY"
          trendTone="positive"
          helper="Active applicant profiles"
        />
        <StatCard
          label="Pending Submissions"
          value={pendingSubmissions.length}
          trend={pendingSubmissions.length > 0 ? 'Needs review' : 'Queue clear'}
          trendTone={pendingSubmissions.length > 0 ? 'attention' : 'positive'}
          helper="Submitted by foundations"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Monthly Student Applications Volume
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Tracked scholarship applications initiated across the last 6 months.
          </p>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={ADMIN_ANALYTICS_MONTHLY}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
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
                />
                <Tooltip
                  formatter={(value) => [Number(value ?? 0).toLocaleString(), 'Applications']}
                  contentStyle={{
                    borderRadius: '0.5rem',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="applications" fill="#2563eb" radius={[6, 6, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Active Scholarships by Category
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Distribution of current catalog awards across primary focus areas.
          </p>
          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryBreakdown}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#334155' }}
                />
                <Tooltip
                  formatter={(value) => [Number(value ?? 0), 'Scholarships']}
                  contentStyle={{
                    borderRadius: '0.5rem',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} maxBarSize={22}>
                  {categoryBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_COLORS[idx % CHART_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Pending Submissions Quick Review + Recent Students */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Pending Submissions</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Approve verified programs to publish directly to the public catalog.
              </p>
            </div>
            <Link
              to="/admin/submissions"
              className="text-xs font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap"
            >
              View all →
            </Link>
          </div>

          {pendingSubmissions.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              All provider submissions have been reviewed.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {pendingSubmissions.slice(0, 4).map((sub) => (
                <div
                  key={sub.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{sub.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sub.organization} ·{' '}
                      <span className="font-mono text-slate-800 tabular-nums">
                        {formatCurrency(sub.awardAmount)}
                      </span>{' '}
                      · Due {formatDate(sub.deadline)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => approveSubmission(sub.id)}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => rejectSubmission(sub.id)}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">Recent Student Activity</h2>
            <Link
              to="/admin/students"
              className="text-xs font-medium text-blue-600 hover:text-blue-800"
            >
              View students →
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {managedStudents.slice(0, 5).map((stu) => (
              <div
                key={stu.id}
                className="px-6 py-3.5 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 truncate">{stu.name}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {stu.major} · {stu.state}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-mono font-semibold text-slate-800 tabular-nums">
                    {stu.applicationsCount} apps
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 tabular-nums">
                    GPA {stu.gpa}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
