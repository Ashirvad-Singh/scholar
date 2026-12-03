import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  filterAndSortScholarships,
  ScholarshipFilterParams,
} from '../../services/scholarshipService';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { SearchBar } from '../../components/shared/SearchBar';
import { FilterSidebar } from '../../components/shared/FilterSidebar';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';
import { Pagination } from '../../components/shared/Pagination';
import { Button } from '../../components/ui/Button';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

const ITEMS_PER_PAGE = 6;

export function ScholarshipsPage() {
  const { scholarships } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [filters, setFilters] = useState<ScholarshipFilterParams>({
    search: searchParams.get('q') || '',
    category: searchParams.get('category') || 'All',
    educationLevel: 'All',
    major: 'All',
    state: 'All',
    minAward: 0,
    deadlineRange: 'all',
    eligibility: 'All',
    sortBy: 'deadline-asc',
  });

  useEffect(() => {
    const q = searchParams.get('q') || '';
    const category = searchParams.get('category') || 'All';
    setFilters((prev) => ({
      ...prev,
      search: q,
      category,
    }));
    setCurrentPage(1);
  }, [searchParams]);

  const updateFilters = (next: Partial<ScholarshipFilterParams>) => {
    setFilters((prev) => ({ ...prev, ...next }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      educationLevel: 'All',
      major: 'All',
      state: 'All',
      minAward: 0,
      deadlineRange: 'all',
      eligibility: 'All',
      sortBy: 'deadline-asc',
    });
    setSearchParams({});
    setCurrentPage(1);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search?.trim()) count++;
    if (filters.category && filters.category !== 'All') count++;
    if (filters.educationLevel && filters.educationLevel !== 'All') count++;
    if (filters.major && filters.major !== 'All') count++;
    if (filters.state && filters.state !== 'All') count++;
    if (filters.minAward && filters.minAward > 0) count++;
    if (filters.deadlineRange && filters.deadlineRange !== 'all') count++;
    if (filters.eligibility && filters.eligibility !== 'All') count++;
    return count;
  }, [filters]);

  const results = useMemo(
    () => filterAndSortScholarships(scholarships, filters),
    [scholarships, filters]
  );

  const totalPages = Math.max(1, Math.ceil(results.length / ITEMS_PER_PAGE));
  const paginatedResults = results.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Find Scholarships' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Find College Scholarships
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Search verified merit, need-based, STEM, and graduate scholarships. Filter by academic level, state, award value, and deadline.
            </p>
          </div>
          <div className="mt-6 max-w-3xl">
            <SearchBar
              initialQuery={filters.search}
              initialCategory={filters.category}
              onSearch={(query, category) => updateFilters({ search: query, category })}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filter Sidebar + 300x250 Ad Slot */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <FilterSidebar
              filters={filters}
              onChange={updateFilters}
              onReset={resetFilters}
              activeCount={activeFilterCount}
            />
            <AdBanner
              slot={AD_SLOTS.scholarshipsSidebar}
              format="rectangle"
              label="Scholarships Sidebar Box Ad"
            />
          </div>

          {/* Scholarship Results */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-3.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                </button>
                <p className="text-sm text-slate-600 tabular-nums">
                  Showing <span className="font-semibold text-slate-900">{results.length}</span>{' '}
                  scholarship{results.length === 1 ? '' : 's'}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-scholarships" className="text-xs font-medium text-slate-500">
                  Sort by
                </label>
                <select
                  id="sort-scholarships"
                  value={filters.sortBy}
                  onChange={(e) =>
                    updateFilters({
                      sortBy: e.target.value as ScholarshipFilterParams['sortBy'],
                    })
                  }
                  className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600 cursor-pointer"
                >
                  <option value="deadline-asc">Deadline: Soonest First</option>
                  <option value="award-desc">Award Amount: High to Low</option>
                  <option value="award-asc">Award Amount: Low to High</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>

            {/* Cards Grid or Empty State */}
            {paginatedResults.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                <h2 className="text-lg font-semibold text-slate-900">
                  No scholarships match your current filters
                </h2>
                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                  Broaden your award minimum, major, or state filter to view more eligible scholarships in our directory.
                </p>
                <div className="mt-6">
                  <Button variant="primary" onClick={resetFilters}>
                    Reset All Filters
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {paginatedResults.map((scholarship, index) => (
                    <React.Fragment key={scholarship.id}>
                      <ScholarshipCard scholarship={scholarship} />
                      {index === 3 && paginatedResults.length > 4 && (
                        <div className="md:col-span-2">
                          <AdBanner
                            slot={AD_SLOTS.scholarshipsInFeed}
                            format="in-feed"
                            label="Scholarships In-Feed Banner — After 4th Card"
                          />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-slate-50 h-full overflow-y-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-slate-900">Filter Results</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={updateFilters}
              onReset={resetFilters}
              activeCount={activeFilterCount}
            />
            <div className="mt-4">
              <Button
                variant="primary"
                className="w-full"
                onClick={() => setMobileFiltersOpen(false)}
              >
                Show {results.length} Results
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
