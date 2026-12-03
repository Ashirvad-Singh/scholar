import React from 'react';
import { RotateCcw } from 'lucide-react';
import { SCHOLARSHIP_CATEGORIES } from '../../services/mockData';
import { ScholarshipFilterParams } from '../../services/scholarshipService';

interface FilterSidebarProps {
  filters: ScholarshipFilterParams;
  onChange: (next: Partial<ScholarshipFilterParams>) => void;
  onReset: () => void;
  activeCount: number;
}

const EDUCATION_LEVELS = ['All', 'High School Senior', 'Undergraduate', 'Graduate', 'Doctoral'];

const MAJORS = [
  'All',
  'All Majors',
  'Computer Science & Engineering',
  'Business & Finance',
  'Health Sciences & Nursing',
  'Public Policy & Economics',
  'Civil & Environmental Engineering',
  'Humanities & Social Sciences',
];

const STATES = [
  'All',
  'National',
  'California',
  'Massachusetts',
  'Michigan',
  'New York',
  'Texas',
  'Virginia',
  'Washington',
];

const ELIGIBILITY_OPTIONS = [
  'All',
  'GPA 3.5+',
  'First-Generation',
  'FAFSA',
  'International',
  'Women',
  'Transfer',
  'Renewable',
];

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  activeCount,
}: FilterSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-5 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Filter Scholarships</h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {activeCount > 0 ? `${activeCount} active filter${activeCount > 1 ? 's' : ''}` : 'Refine your matches'}
          </p>
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label htmlFor="filter-category" className="block text-xs font-semibold text-slate-700">
          Scholarship Category
        </label>
        <select
          id="filter-category"
          value={filters.category || 'All'}
          onChange={(e) => onChange({ category: e.target.value })}
          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
        >
          <option value="All">All Categories</option>
          {SCHOLARSHIP_CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Education Level */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold text-slate-700">Education Level</span>
        <div className="space-y-1.5">
          {EDUCATION_LEVELS.map((level) => {
            const active = (filters.educationLevel || 'All') === level;
            return (
              <label
                key={level}
                className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer hover:text-slate-950"
              >
                <input
                  type="radio"
                  name="educationLevel"
                  checked={active}
                  onChange={() => onChange({ educationLevel: level })}
                  className="h-4 w-4 accent-blue-600"
                />
                <span>{level === 'All' ? 'All Levels' : level}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Major / Field of Study */}
      <div className="space-y-2">
        <label htmlFor="filter-major" className="block text-xs font-semibold text-slate-700">
          Major / Field of Study
        </label>
        <select
          id="filter-major"
          value={filters.major || 'All'}
          onChange={(e) => onChange({ major: e.target.value })}
          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
        >
          {MAJORS.map((major) => (
            <option key={major} value={major}>
              {major === 'All' ? 'Any Major' : major}
            </option>
          ))}
        </select>
      </div>

      {/* State / Location */}
      <div className="space-y-2">
        <label htmlFor="filter-state" className="block text-xs font-semibold text-slate-700">
          State / Location
        </label>
        <select
          id="filter-state"
          value={filters.state || 'All'}
          onChange={(e) => onChange({ state: e.target.value })}
          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
        >
          {STATES.map((state) => (
            <option key={state} value={state}>
              {state === 'All' ? 'All States & National' : state}
            </option>
          ))}
        </select>
      </div>

      {/* Minimum Award Amount */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="filter-award" className="font-semibold text-slate-700">
            Minimum Award
          </label>
          <span className="font-mono font-medium text-blue-700 tabular-nums">
            {filters.minAward ? `$${filters.minAward.toLocaleString()}+` : 'Any'}
          </span>
        </div>
        <input
          id="filter-award"
          type="range"
          min={0}
          max={25000}
          step={2500}
          value={filters.minAward || 0}
          onChange={(e) => onChange({ minAward: Number(e.target.value) })}
          className="w-full accent-blue-600 cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-mono tabular-nums">
          <span>$0</span>
          <span>$10K</span>
          <span>$25K+</span>
        </div>
      </div>

      {/* Deadline */}
      <div className="space-y-2">
        <label htmlFor="filter-deadline" className="block text-xs font-semibold text-slate-700">
          Application Deadline
        </label>
        <select
          id="filter-deadline"
          value={filters.deadlineRange || 'all'}
          onChange={(e) =>
            onChange({
              deadlineRange: e.target.value as ScholarshipFilterParams['deadlineRange'],
            })
          }
          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
        >
          <option value="all">Any Upcoming Deadline</option>
          <option value="60">Within 60 Days</option>
          <option value="90">Within 90 Days</option>
          <option value="180">Within 6 Months</option>
        </select>
      </div>

      {/* Eligibility */}
      <div className="space-y-2">
        <label htmlFor="filter-eligibility" className="block text-xs font-semibold text-slate-700">
          Eligibility Criteria
        </label>
        <select
          id="filter-eligibility"
          value={filters.eligibility || 'All'}
          onChange={(e) => onChange({ eligibility: e.target.value })}
          className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-blue-600"
        >
          {ELIGIBILITY_OPTIONS.map((el) => (
            <option key={el} value={el}>
              {el === 'All' ? 'Any Eligibility' : el}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
