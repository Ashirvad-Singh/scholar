import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ScholarshipCategory } from '../../lib/types';

interface CategoryCardProps {
  name: ScholarshipCategory;
  description: string;
  count: number;
  avgAward: string;
}

export function CategoryCard({
  name,
  description,
  count,
  avgAward,
}: CategoryCardProps) {
  return (
    <Link
      to={`/scholarships?category=${encodeURIComponent(name)}`}
      className="group flex flex-col justify-between p-5 bg-white border border-slate-200 rounded-xl transition-all duration-150 hover:border-blue-300 hover:shadow-[0_4px_18px_-10px_rgba(37,99,235,0.2)]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
            {name}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
        </div>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
        <span>{count} awards</span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>Avg {avgAward}</span>
      </div>
    </Link>
  );
}
