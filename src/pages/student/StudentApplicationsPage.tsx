import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ApplicationStatus, StudentApplication } from '../../lib/types';
import { cn, formatCurrency, formatDate } from '../../lib/utils';
import { DataTable, DataTableColumn } from '../../components/shared/DataTable';

const STATUS_TABS: ('All' | ApplicationStatus)[] = [
  'All',
  'In Progress',
  'Submitted',
  'Under Review',
  'Finalist',
  'Awarded',
];

const STATUS_OPTIONS: ApplicationStatus[] = [
  'In Progress',
  'Submitted',
  'Under Review',
  'Finalist',
  'Awarded',
];

export function StudentApplicationsPage() {
  const { applications, updateApplicationStatus } = useApp();
  const [filterStatus, setFilterStatus] = useState<'All' | ApplicationStatus>('All');

  const filtered =
    filterStatus === 'All'
      ? applications
      : applications.filter((a) => a.status === filterStatus);

  const columns: DataTableColumn<StudentApplication>[] = [
    {
      key: 'scholarship',
      header: 'Scholarship & Organization',
      render: (row) => (
        <div>
          <Link
            to={`/scholarships/${row.scholarshipSlug}`}
            className="font-semibold text-slate-900 hover:text-blue-700"
          >
            {row.scholarshipTitle}
          </Link>
          <p className="text-xs text-slate-500 mt-0.5">{row.organization}</p>
        </div>
      ),
    },
    {
      key: 'award',
      header: 'Award',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
          {formatCurrency(row.awardAmount)}
        </span>
      ),
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (row) => (
        <span className="font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
          {formatDate(row.deadline)}
        </span>
      ),
    },
    {
      key: 'progress',
      header: 'Completion',
      render: (row) => (
        <div className="w-28">
          <div className="flex justify-between text-[11px] font-mono text-slate-500 mb-1 tabular-nums">
            <span>{row.progressPercent}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full"
              style={{ width: `${row.progressPercent}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      render: (row) => (
        <select
          value={row.status}
          aria-label={`Update status for ${row.scholarshipTitle}`}
          onChange={(e) =>
            updateApplicationStatus(row.id, e.target.value as ApplicationStatus)
          }
          className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Applications</h1>
          <p className="mt-1 text-sm text-slate-600">
            Track submission progress, update application milestones, and review deadlines.
          </p>
        </div>
        <Link
          to="/scholarships"
          className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 whitespace-nowrap shrink-0"
        >
          Start New Application
        </Link>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterStatus(tab)}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap',
              filterStatus === tab
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <DataTable
        columns={columns}
        data={filtered}
        keyExtractor={(row) => row.id}
        emptyTitle="No applications in this stage"
        emptyDescription="Explore verified scholarships and click Apply Now to begin tracking a new application."
        emptyAction={
          <Link
            to="/scholarships"
            className="h-9 px-4 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
          >
            Find Scholarships
          </Link>
        }
      />
    </div>
  );
}
