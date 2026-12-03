import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { College } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { ImageWithFallback } from './ImageWithFallback';

interface CollegeCardProps {
  college: College;
}

export function CollegeCard({ college }: CollegeCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-150 hover:border-slate-300 hover:shadow-[0_6px_24px_-12px_rgba(15,23,42,0.12)]">
      <Link to={`/colleges/${college.slug}`} className="block aspect-[4/3] overflow-hidden bg-slate-100">
        <ImageWithFallback
          src={college.image}
          alt={`${college.name} campus`}
          fallbackTitle={college.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{college.city}, {college.state}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>{college.type}</span>
          </div>
          <h3 className="mt-2 text-base font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
            <Link to={`/colleges/${college.slug}`}>{college.name}</Link>
          </h3>
          <p className="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {college.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <div>
              <p className="text-[11px] text-slate-400">Avg. Aid</p>
              <p className="text-sm font-semibold text-slate-900 font-mono tabular-nums">
                {formatCurrency(college.avgFinancialAid)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Acceptance</p>
              <p className="text-sm font-medium text-slate-700 font-mono tabular-nums">
                {college.acceptanceRate}%
              </p>
            </div>
          </div>

          <Link
            to={`/colleges/${college.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            Explore
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
