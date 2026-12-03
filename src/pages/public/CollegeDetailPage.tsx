import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../lib/utils';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { ImageWithFallback } from '../../components/shared/ImageWithFallback';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

export function CollegeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { colleges, scholarships } = useApp();

  const college = colleges.find((c) => c.slug === slug);

  if (!college) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">College Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We couldn’t find that institution in our college directory.
        </p>
        <div className="mt-6">
          <Link
            to="/colleges"
            className="inline-flex h-10 px-5 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
          >
            Back to Colleges
          </Link>
        </div>
      </div>
    );
  }

  const matchingScholarships = scholarships
    .filter(
      (s) =>
        s.status === 'Published' &&
        (s.state === 'National' || s.state === college.state)
    )
    .slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Colleges', href: '/colleges' },
              { label: college.name },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-blue-700">{college.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {college.city}, {college.state}
                  </span>
                </div>
                <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
                  {college.name}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {college.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-5">
                <div>
                  <p className="text-xs text-slate-500">Annual Tuition</p>
                  <p className="mt-1 text-lg font-bold text-slate-900 font-mono tabular-nums">
                    {formatCurrency(college.tuitionAnnual)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Avg. Financial Aid</p>
                  <p className="mt-1 text-lg font-bold text-emerald-700 font-mono tabular-nums">
                    {formatCurrency(college.avgFinancialAid)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Acceptance Rate</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900 font-mono tabular-nums">
                    {college.acceptanceRate}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Graduation Rate</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900 font-mono tabular-nums">
                    {college.graduationRate}%
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={college.image}
                  alt={`${college.name} campus view`}
                  fallbackTitle={college.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Institutional Scholarships */}
          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-slate-900">
              Institutional Financial Aid & Scholarship Programs
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Key merit and need-based programs administered directly by {college.name}.
            </p>
            <div className="mt-6 divide-y divide-slate-200">
              {college.scholarshipPrograms.map((prog) => (
                <div key={prog.name} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-slate-900">{prog.name}</h3>
                    <span className="text-sm font-mono font-semibold text-blue-700 tabular-nums">
                      {prog.amount}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{prog.criteria}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Campus Facts + Right Sidebar Ad */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Academic Highlights</h3>
                <p className="mt-2 text-xs text-slate-500">Top Enrolled Majors</p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  {college.topMajors.map((major) => (
                    <li key={major}>{major}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Enrollment</span>
                  <span className="font-mono font-medium text-slate-900 tabular-nums">
                    {college.enrollment.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Institution Type</span>
                  <span className="font-medium text-slate-900">{college.type}</span>
                </div>
              </div>

              <a
                href={college.website}
                target="_blank"
                rel="noreferrer"
                className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Visit Admissions Website
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <AdBanner
              slot={AD_SLOTS.collegeDetailSidebar}
              format="rectangle"
              label="College Detail Sidebar Ad"
            />
          </aside>
        </div>

        {/* Horizontal Banner Before Related Scholarships */}
        <AdBanner
          slot={AD_SLOTS.collegeDetailBanner}
          format="horizontal"
          label="College Detail Banner — Above Related Scholarships"
        />

        {/* External Scholarships Applicable */}
        <section>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900">
              Scholarships Applicable at {college.name}
            </h2>
            <Link
              to="/scholarships"
              className="text-sm font-medium text-blue-600 hover:text-blue-800"
            >
              Explore more →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {matchingScholarships.map((item) => (
              <ScholarshipCard key={item.id} scholarship={item} variant="compact" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
