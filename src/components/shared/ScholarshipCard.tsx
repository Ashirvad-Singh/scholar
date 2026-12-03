import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { Scholarship } from '../../lib/types';
import { cn, formatDate, getDaysUntil } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  variant?: 'default' | 'compact';
}

export function ScholarshipCard({
  scholarship,
  variant = 'default',
}: ScholarshipCardProps) {
  const { isSaved, toggleSaveScholarship } = useApp();
  const saved = isSaved(scholarship.id);
  const daysLeft = getDaysUntil(scholarship.deadline);
  const isUrgent = daysLeft >= 0 && daysLeft <= 45;

  return (
    <article className="group flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 transition-all duration-150 hover:border-slate-300 hover:shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)]">
      <div>
        {/* Top quiet metadata row (unboxed text, zero pills) + save icon */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-medium text-blue-700">{scholarship.category}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{scholarship.educationLevel}</span>
            {scholarship.renewable && (
              <>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="text-violet-700 font-medium">Renewable</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => toggleSaveScholarship(scholarship.id, scholarship.title)}
            aria-label={saved ? `Remove ${scholarship.title} from saved` : `Save ${scholarship.title}`}
            aria-pressed={saved}
            className={cn(
              'h-9 w-9 -mt-1.5 -mr-1.5 inline-flex items-center justify-center rounded-lg transition-colors cursor-pointer shrink-0',
              saved
                ? 'text-blue-600 bg-blue-50 hover:bg-blue-100'
                : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
            )}
          >
            <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
          </button>
        </div>

        {/* Title and Provider */}
        <h3 className="mt-3 text-lg font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
          <Link to={`/scholarships/${scholarship.slug}`} className="focus:outline-none">
            {scholarship.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-slate-500">{scholarship.organization}</p>

        {/* Short description */}
        {variant === 'default' && (
          <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-2">
            {scholarship.shortDescription}
          </p>
        )}

        {/* Eligibility quiet inline list */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
          {scholarship.eligibilityTags.slice(0, 3).map((tag, idx) => (
            <React.Fragment key={tag}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-300">
                  /
                </span>
              )}
              <span>{tag}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Bottom financial metrics & CTA */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-end justify-between gap-4">
        <div className="flex items-center gap-6">
          <div>
            <p className="text-[11px] font-medium text-slate-400">Award</p>
            <p className="text-base font-semibold text-slate-900 font-mono tabular-nums">
              {scholarship.awardDisplay}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-400">Deadline</p>
            <p
              className={cn(
                'text-sm font-medium font-mono tabular-nums',
                isUrgent ? 'text-amber-700' : 'text-slate-700'
              )}
            >
              {formatDate(scholarship.deadline)}
            </p>
          </div>
        </div>

        <Link
          to={`/scholarships/${scholarship.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
