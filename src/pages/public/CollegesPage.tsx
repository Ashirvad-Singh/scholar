import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { filterColleges } from '../../services/scholarshipService';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { CollegeCard } from '../../components/shared/CollegeCard';
import { Button } from '../../components/ui/Button';

export function CollegesPage() {
  const { colleges } = useApp();
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const states = useMemo(
    () => ['All', ...Array.from(new Set(colleges.map((c) => c.state))).sort()],
    [colleges]
  );

  const types = [
    'All',
    'Private Research',
    'Public Research',
    'Technical Institute',
    'Liberal Arts',
  ];

  const filtered = useMemo(
    () => filterColleges(colleges, search, stateFilter, typeFilter),
    [colleges, search, stateFilter, typeFilter]
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Find Colleges' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Explore Colleges & Financial Aid
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Compare accredited universities by average institutional financial aid, tuition cost, graduation rates, and flagship merit scholarship programs.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-3 max-w-4xl">
            <div className="md:col-span-6 relative flex items-center">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by college name, city, or top major..."
                aria-label="Search colleges"
                className="w-full h-10 pl-10 pr-4 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={stateFilter}
                onChange={(e) => setStateFilter(e.target.value)}
                aria-label="Filter colleges by state"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
              >
                {states.map((s) => (
                  <option key={s} value={s}>
                    {s === 'All' ? 'All States' : s}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                aria-label="Filter colleges by institution type"
                className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
              >
                {types.map((t) => (
                  <option key={t} value={t}>
                    {t === 'All' ? 'All Types' : t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <p className="text-sm text-slate-600 mb-6 tabular-nums">
          Showing <span className="font-semibold text-slate-900">{filtered.length}</span>{' '}
          institution{filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <h2 className="text-base font-semibold text-slate-900">No colleges matched your search</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Reset your filters to browse all featured universities.
            </p>
            <div className="mt-5">
              <Button
                variant="outline"
                onClick={() => {
                  setSearch('');
                  setStateFilter('All');
                  setTypeFilter('All');
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
