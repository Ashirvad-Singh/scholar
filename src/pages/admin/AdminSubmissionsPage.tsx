import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SubmissionStatus } from '../../lib/types';
import { cn, formatCurrency, formatDate } from '../../lib/utils';
import { Button } from '../../components/ui/Button';

const TABS: ('All' | SubmissionStatus)[] = ['Pending', 'Approved', 'Rejected', 'All'];

export function AdminSubmissionsPage() {
  const { submissions, approveSubmission, rejectSubmission } = useApp();
  const [activeTab, setActiveTab] = useState<'All' | SubmissionStatus>('Pending');

  const filtered =
    activeTab === 'All'
      ? submissions
      : submissions.filter((s) => s.status === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Manage Submissions</h1>
        <p className="mt-1 text-sm text-slate-600">
          Audit community and foundation scholarship submissions. Approved programs publish immediately into the public catalog.
        </p>
      </div>

      <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        {TABS.map((tab) => {
          const count =
            tab === 'All'
              ? submissions.length
              : submissions.filter((s) => s.status === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer tabular-nums whitespace-nowrap',
                activeTab === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <h2 className="text-base font-semibold text-slate-900">
            No {activeTab.toLowerCase()} submissions
          </h2>
          <p className="mt-1.5 text-sm text-slate-500">
            New scholarship submissions from the public Submit Scholarship page will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((sub) => (
            <article
              key={sub.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span
                      className={cn(
                        'font-semibold',
                        sub.status === 'Pending' && 'text-amber-700',
                        sub.status === 'Approved' && 'text-emerald-700',
                        sub.status === 'Rejected' && 'text-red-700'
                      )}
                    >
                      {sub.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{sub.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sub.educationLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Submitted {formatDate(sub.submittedAt)}</span>
                  </div>
                  <h2 className="text-lg font-semibold text-slate-900">{sub.title}</h2>
                  <p className="text-sm text-slate-600">
                    {sub.organization} · {sub.contactEmail}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6 shrink-0">
                  <div>
                    <p className="text-[11px] text-slate-400">Award Amount</p>
                    <p className="text-base font-mono font-bold text-slate-900 tabular-nums">
                      {formatCurrency(sub.awardAmount)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Deadline</p>
                    <p className="text-sm font-mono font-medium text-slate-800 tabular-nums">
                      {formatDate(sub.deadline)}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{sub.description}</p>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-4 text-slate-500">
                  <span>
                    <strong className="text-slate-700 font-medium">Eligibility:</strong>{' '}
                    {sub.eligibilitySummary}
                  </span>
                  <a
                    href={sub.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Verify Website
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {sub.status === 'Pending' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => approveSubmission(sub.id)}
                    >
                      Approve & Publish
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => rejectSubmission(sub.id)}
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
