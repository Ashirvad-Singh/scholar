import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { SCHOLARSHIP_CATEGORIES } from '../../services/mockData';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

interface SearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  onSearch: (query: string, category: string) => void;
  showCategorySelect?: boolean;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  initialQuery = '',
  initialCategory = 'All',
  onSearch,
  showCategorySelect = true,
  placeholder = 'Search by major, keyword, or organization (e.g. STEM, nursing, first-gen)...',
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, category);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 bg-white border border-slate-200 rounded-xl shadow-[0_8px_30px_-14px_rgba(15,23,42,0.12)]',
        className
      )}
    >
      <div className="flex-1 flex items-center gap-2.5 px-3 min-w-0">
        <Search className="h-4 w-4 text-slate-400 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search scholarships"
          className="w-full h-10 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      {showCategorySelect && (
        <div className="sm:border-l sm:border-slate-200 sm:pl-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by category"
            className="w-full sm:w-48 h-10 px-3 rounded-lg bg-slate-50 sm:bg-transparent text-sm text-slate-700 font-medium focus:outline-none cursor-pointer"
          >
            <option value="All">All Categories</option>
            {SCHOLARSHIP_CATEGORIES.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <Button type="submit" variant="primary" size="md" className="sm:px-6">
        Search
      </Button>
    </form>
  );
}
