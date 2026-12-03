import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, Check, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getRelatedScholarships } from '../../services/scholarshipService';
import { cn, formatDate, getDaysUntil } from '../../lib/utils';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';
import { Button } from '../../components/ui/Button';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

export function ScholarshipDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const {
    scholarships,
    isSaved,
    toggleSaveScholarship,
    applyToScholarship,
    applications,
  } = useApp();

  const scholarship = scholarships.find((s) => s.slug === slug);

  if (!scholarship) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Scholarship Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This scholarship listing may have been removed or the URL may be incorrect.
        </p>
        <div className="mt-6">
          <Link
            to="/scholarships"
            className="inline-flex h-10 px-5 items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
          >
            Back to Scholarship Directory
          </Link>
        </div>
      </div>
    );
  }

  const saved = isSaved(scholarship.id);
  const alreadyApplied = applications.some((a) => a.scholarshipId === scholarship.id);
  const daysLeft = getDaysUntil(scholarship.deadline);
  const related = getRelatedScholarships(scholarships, scholarship, 3);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Top Overview Band */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Scholarships', href: '/scholarships' },
              { label: scholarship.title },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                <span className="font-semibold text-blue-700">{scholarship.category}</span>
                <span aria-hidden="true">·</span>
                <span>{scholarship.educationLevel}</span>
                <span aria-hidden="true">·</span>
                <span>{scholarship.state}</span>
                {scholarship.renewable && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-violet-700">Renewable Award</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                {scholarship.title}
              </h1>
              <p className="mt-2 text-base text-slate-600">
                Offered by <span className="font-medium text-slate-900">{scholarship.organization}</span>
              </p>

              {/* Key Structured Metrics */}
              <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-slate-500">Award Amount</p>
                  <p className="mt-1 text-xl font-bold text-slate-900 font-mono tabular-nums">
                    {scholarship.awardDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Application Deadline</p>
                  <p className="mt-1 text-base font-semibold text-slate-900 font-mono tabular-nums">
                    {formatDate(scholarship.deadline)}
                  </p>
                  {daysLeft > 0 && (
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                      {daysLeft} days remaining
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-xs text-slate-500">Field of Study</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">{scholarship.major}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Eligible Level</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {scholarship.educationLevel}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Panel */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-700">Ready to Apply?</p>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Track your application checklist inside your Student Portal or visit the provider’s official portal directly.
                </p>
              </div>

              <div className="space-y-2.5">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => applyToScholarship(scholarship)}
                >
                  {alreadyApplied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Tracked in My Applications
                    </>
                  ) : (
                    'Apply Now & Track Progress'
                  )}
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => toggleSaveScholarship(scholarship.id, scholarship.title)}
                >
                  <Bookmark className={cn('h-4 w-4', saved && 'fill-blue-600 text-blue-600')} />
                  {saved ? 'Saved to Scholarship List' : 'Save Scholarship'}
                </Button>

                <a
                  href={scholarship.providerWebsite}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full h-10 px-4 inline-flex items-center justify-center gap-2 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-950 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                >
                  Visit Official Provider Website
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {alreadyApplied && (
                <div className="pt-3 border-t border-slate-200">
                  <Link
                    to="/student/applications"
                    className="text-xs font-medium text-blue-600 hover:text-blue-800"
                  >
                    Open in My Applications →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-slate-900">Program Overview</h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {scholarship.fullDescription}
              </p>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Eligibility Requirements</h2>
                <p className="mt-2 text-sm text-slate-500">{scholarship.eligibilitySummary}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 list-disc pl-5">
                  {scholarship.requirements.map((req) => (
                    <li key={req} className="leading-relaxed">
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Required Documents</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700 list-disc pl-5">
                  {scholarship.requiredDocuments.map((doc) => (
                    <li key={doc} className="leading-relaxed">
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Application Process</h2>
                <ol className="mt-4 space-y-4">
                  {scholarship.applicationProcess.map((step, idx) => (
                    <li key={step} className="flex items-start gap-4">
                      <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums pt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Provider Info & Guidance */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-slate-900">About the Provider</h3>
              <p className="mt-2 text-sm font-medium text-slate-800">{scholarship.organization}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {scholarship.providerBio}
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-1.5">
                <div className="flex justify-between">
                  <span>Location Scope</span>
                  <span className="font-medium text-slate-800">{scholarship.state}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tracked Applicants</span>
                  <span className="font-mono font-medium text-slate-800 tabular-nums">
                    {scholarship.applicantsCount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Award Renewal</span>
                  <span className="font-medium text-slate-800">
                    {scholarship.renewable ? 'Renewable Annually' : 'One-Time Award'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Strengthen Your Packet</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review annotated winning scholarship essays and panel interview guides before submitting.
              </p>
              <div className="pt-2 flex flex-col gap-2 text-sm font-medium">
                <Link to="/essay-examples" className="text-blue-600 hover:text-blue-800">
                  Read winning essay examples →
                </Link>
                <Link to="/interview-prep" className="text-blue-600 hover:text-blue-800">
                  Review panel interview framework →
                </Link>
              </div>
            </div>

            <AdBanner
              slot={AD_SLOTS.scholarshipDetailSidebar}
              format="rectangle"
              label="Scholarship Detail Sidebar Ad"
            />
          </aside>
        </div>

        {/* Horizontal Banner Before Related Scholarships */}
        <div className="mt-10">
          <AdBanner
            slot={AD_SLOTS.scholarshipDetailBanner}
            format="horizontal"
            label="Scholarship Detail Banner — Above Related Scholarships"
          />
        </div>

        {/* Related Scholarships */}
        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-900">Related Scholarships</h2>
              <Link
                to="/scholarships"
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Browse all →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <ScholarshipCard key={item.id} scholarship={item} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
