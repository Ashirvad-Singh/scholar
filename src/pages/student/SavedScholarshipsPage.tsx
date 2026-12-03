import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';
import { formatCurrency } from '../../lib/utils';

export function SavedScholarshipsPage() {
  const { scholarships, savedScholarshipIds } = useApp();

  const savedItems = scholarships.filter((s) => savedScholarshipIds.includes(s.id));
  const totalSavedValue = savedItems.reduce((sum, s) => sum + s.awardAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Saved Scholarships</h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {savedItems.length} bookmarked award{savedItems.length === 1 ? '' : 's'} totaling{' '}
            <span className="font-mono font-semibold text-slate-900">
              {formatCurrency(totalSavedValue)}
            </span>{' '}
            in potential funding.
          </p>
        </div>
        <Link
          to="/scholarships"
          className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
        >
          Discover More Scholarships
        </Link>
      </div>

      {savedItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <h2 className="text-base font-semibold text-slate-900">
            No saved scholarships yet
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            Click the bookmark icon on any scholarship card to organize your shortlist and track upcoming deadlines.
          </p>
          <div className="mt-6">
            <Link
              to="/scholarships"
              className="h-10 px-5 inline-flex items-center justify-center rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800"
            >
              Browse Scholarship Catalog
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((scholarship) => (
            <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
          ))}
        </div>
      )}
    </div>
  );
}
