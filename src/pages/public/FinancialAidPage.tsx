import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../lib/utils';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

const AID_TYPES = [
  {
    type: 'Federal Pell Grant',
    repayment: 'No repayment required',
    typicalRange: 'Up to $7,395 / year',
    criteria: 'Awarded to undergraduate students with exceptional financial need via FAFSA.',
  },
  {
    type: 'Institutional Need & Merit Grants',
    repayment: 'No repayment required',
    typicalRange: '$5,000 – Full Tuition',
    criteria: 'Funded directly by colleges based on FAFSA, CSS Profile, and academic profile.',
  },
  {
    type: 'Private Foundation Scholarships',
    repayment: 'No repayment required',
    typicalRange: '$1,000 – $30,000+',
    criteria: 'Sponsored by nonprofits, professional societies, and corporations nationwide.',
  },
  {
    type: 'Federal Work-Study',
    repayment: 'Earned via part-time campus work',
    typicalRange: '$2,500 – $4,500 / year',
    criteria: 'Subsidized on-campus or civic employment that does not count against future aid.',
  },
  {
    type: 'Direct Subsidized Loans',
    repayment: 'Repaid after graduation',
    typicalRange: '$3,500 – $5,500 / year',
    criteria: 'Government covers interest while enrolled at least half-time.',
  },
];

const TIMELINE = [
  {
    period: 'October – November',
    title: 'Gather tax records & create FSA ID',
    detail: 'Both student and parent contributors create separate FSA IDs and verify prior-prior year tax returns.',
  },
  {
    period: 'December – January',
    title: 'Submit FAFSA & CSS Profile',
    detail: 'File early to satisfy state grant priority cutoffs and institutional Early Action deadlines.',
  },
  {
    period: 'January – March',
    title: 'Apply to targeted private scholarships',
    detail: 'Focus on national STEM, first-generation, and regional community foundation awards closing in Q1.',
  },
  {
    period: 'March – April',
    title: 'Compare financial aid offer letters',
    detail: 'Separate gift aid (grants & scholarships) from loans to compute true net out-of-pocket cost before May 1.',
  },
];

export function FinancialAidPage() {
  const [costOfAttendance, setCostOfAttendance] = useState(42000);
  const [institutionalGrants, setInstitutionalGrants] = useState(18500);
  const [privateScholarships, setPrivateScholarships] = useState(8000);
  const [familyContribution, setFamilyContribution] = useState(9500);

  const totalGiftAid = institutionalGrants + privateScholarships;
  const remainingGap = Math.max(0, costOfAttendance - totalGiftAid - familyContribution);
  const giftAidCoverage = Math.min(100, Math.round((totalGiftAid / Math.max(1, costOfAttendance)) * 100));

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'Financial Aid' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Financial Aid & College Affordability Guide
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Combine federal grants, institutional packages, and private scholarships systematically to minimize student borrowing.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Interactive Net Price & Gap Estimator */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-700">Interactive Planning Tool</p>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900">
              Annual Funding Gap Estimator
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Adjust your estimated college cost, campus grant offer, and target private scholarships to calculate your remaining annual balance.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="coa-slider" className="font-medium text-slate-800">
                    Annual Cost of Attendance (Tuition + Housing)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(costOfAttendance)}
                  </span>
                </div>
                <input
                  id="coa-slider"
                  type="range"
                  min={12000}
                  max={90000}
                  step={1000}
                  value={costOfAttendance}
                  onChange={(e) => setCostOfAttendance(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="grant-slider" className="font-medium text-slate-800">
                    Federal & Institutional Grants
                  </label>
                  <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                    {formatCurrency(institutionalGrants)}
                  </span>
                </div>
                <input
                  id="grant-slider"
                  type="range"
                  min={0}
                  max={70000}
                  step={500}
                  value={institutionalGrants}
                  onChange={(e) => setInstitutionalGrants(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="sch-slider" className="font-medium text-slate-800">
                    Target Private Scholarships
                  </label>
                  <span className="font-mono font-semibold text-violet-700 tabular-nums">
                    {formatCurrency(privateScholarships)}
                  </span>
                </div>
                <input
                  id="sch-slider"
                  type="range"
                  min={0}
                  max={40000}
                  step={500}
                  value={privateScholarships}
                  onChange={(e) => setPrivateScholarships(Number(e.target.value))}
                  className="w-full accent-violet-600 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="family-slider" className="font-medium text-slate-800">
                    Family Savings & Summer Earnings
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(familyContribution)}
                  </span>
                </div>
                <input
                  id="family-slider"
                  type="range"
                  min={0}
                  max={50000}
                  step={500}
                  value={familyContribution}
                  onChange={(e) => setFamilyContribution(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-slate-500">Estimated Remaining Annual Gap</p>
                <p className="mt-1 text-3xl font-bold text-slate-900 font-mono tabular-nums">
                  {formatCurrency(remainingGap)}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {remainingGap === 0
                    ? 'Your gift aid and savings fully cover estimated annual costs.'
                    : 'Target additional scholarships or work-study to close this gap without private loans.'}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Gift Aid (No Repayment)</span>
                  <span className="font-mono font-semibold text-emerald-700 tabular-nums">
                    {formatCurrency(totalGiftAid)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Cost Covered by Gift Aid</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums">
                    {giftAidCoverage}%
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={`/scholarships${remainingGap > 0 ? '?minAward=5000' : ''}`}
                  className="w-full h-10 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Find Scholarships to Close Gap
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Mid-Content Horizontal Banner */}
        <AdBanner
          slot={AD_SLOTS.financialAidMid}
          format="in-feed"
          label="Financial Aid Mid-Content Banner"
        />

        {/* Aid Types Comparison Table */}
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-slate-200">
            <h2 className="text-xl font-bold text-slate-900">Comparing Financial Aid Sources</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Prioritize non-repayable gift aid before accepting subsidized or unsubsidized student loans.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-6">Aid Category</th>
                  <th className="py-3.5 px-6">Repayment</th>
                  <th className="py-3.5 px-6">Typical Range</th>
                  <th className="py-3.5 px-6">How It Works</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {AID_TYPES.map((row) => (
                  <tr key={row.type}>
                    <td className="py-4 px-6 font-semibold text-slate-900 whitespace-nowrap">
                      {row.type}
                    </td>
                    <td className="py-4 px-6 text-slate-600 whitespace-nowrap">{row.repayment}</td>
                    <td className="py-4 px-6 font-mono text-slate-900 tabular-nums whitespace-nowrap">
                      {row.typicalRange}
                    </td>
                    <td className="py-4 px-6 text-slate-600">{row.criteria}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Annual Timeline */}
        <section>
          <h2 className="text-xl font-bold text-slate-900">Annual Financial Aid Calendar</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((item, idx) => (
              <div
                key={item.period}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    0{idx + 1}. {item.period}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <AdBanner
          slot={AD_SLOTS.financialAidBottom}
          format="horizontal"
          label="Financial Aid Bottom Banner"
        />
      </div>
    </div>
  );
}
