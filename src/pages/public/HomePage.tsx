import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import {
  ASSET_IMAGES,
  RESOURCE_ARTICLES,
  SCHOLARSHIP_CATEGORIES,
} from '../../services/mockData';
import { SearchBar } from '../../components/shared/SearchBar';
import { ScholarshipCard } from '../../components/shared/ScholarshipCard';
import { CategoryCard } from '../../components/shared/CategoryCard';
import { CollegeCard } from '../../components/shared/CollegeCard';
import { ImageWithFallback } from '../../components/shared/ImageWithFallback';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

const PROOF_METRICS = [
  { value: '$42M+', label: 'Verified annual funding indexed across national & local awards' },
  { value: '2,840+', label: 'Active scholarships vetted for legitimacy and current deadlines' },
  { value: '640+', label: 'Accredited U.S. colleges with institutional aid benchmarks' },
  { value: '100% Free', label: 'Zero application fees or student paywalls across every tool' },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Create Your Profile',
    description:
      'Enter your academic level, intended major, GPA, and state once to establish your eligibility baseline.',
    actionLabel: 'Build student profile',
    to: '/register',
  },
  {
    number: '02',
    title: 'Discover Scholarships',
    description:
      'Filter vetted awards by major, award size, and upcoming deadline, then bookmark high-fit opportunities.',
    actionLabel: 'Explore directory',
    to: '/scholarships',
  },
  {
    number: '03',
    title: 'Apply and Track Progress',
    description:
      'Organize required transcripts, essays, and recommendation letters inside one clean application dashboard.',
    actionLabel: 'Open student dashboard',
    to: '/student/dashboard',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { scholarships, colleges } = useApp();

  const featuredScholarships = scholarships
    .filter((s) => s.status === 'Published' && s.featured)
    .slice(0, 6);

  const featuredColleges = colleges.filter((c) => c.featured).slice(0, 4);

  const handleHeroSearch = (query: string, category: string) => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category && category !== 'All') params.set('category', category);
    navigate(`/scholarships${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold text-blue-700 tracking-wide">
                Verified National & Institutional Scholarship Directory
              </p>
              <h1
                className="mt-4 font-bold text-slate-900 tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
              >
                Find Scholarships. Fund Your Future.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Discover thousands of scholarship opportunities and take the next step towards your educational goals.
              </p>

              <div className="mt-8">
                <SearchBar onSearch={handleHeroSearch} />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                <span>Manually verified providers</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Updated daily for 2027 deadlines</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Trusted by 120,000+ students & counselors</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={ASSET_IMAGES.heroCampus}
                  alt="University students studying together inside a sunlit campus library atrium"
                  fallbackTitle="ScholarPath Campus Community"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Quantitative Proof Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PROOF_METRICS.map((item) => (
              <div key={item.label}>
                <p className="text-2xl font-bold text-slate-900 font-mono tabular-nums tracking-tight">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Scholarships */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">Curated Opportunities</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Featured Scholarships
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                High-impact national fellowships and tuition awards with upcoming 2027 deadlines.
              </p>
            </div>
            <Link
              to="/scholarships"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              View all scholarships
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredScholarships.map((scholarship) => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>

          <div className="mt-12">
            <AdBanner
              slot={AD_SLOTS.homeMidBanner}
              format="horizontal"
              label="Homepage Horizontal Banner — Below Featured Scholarships"
            />
          </div>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-violet-700">Browse By Focus</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
              Explore Scholarship Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Narrow your search directly to awards matched to your academic discipline, background, or degree level.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SCHOLARSHIP_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.name}
                name={category.name}
                description={category.description}
                count={category.count}
                avgAward={category.avgAward}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-blue-700">Application Workflow</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
              How ScholarPath Works
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              A structured three-step workflow designed to replace scattered spreadsheets and missed deadlines.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="pt-6 border-t border-slate-300 flex flex-col justify-between">
                <div>
                  <span className="text-sm font-mono font-semibold text-blue-700 tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    to={step.to}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-blue-700 transition-colors"
                  >
                    {step.actionLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">Institutional Aid Benchmarks</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Featured Colleges
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Compare average financial aid packages, acceptance rates, and campus merit programs before applying.
              </p>
            </div>
            <Link
              to="/colleges"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Explore all colleges
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>

          <div className="mt-12">
            <AdBanner
              slot={AD_SLOTS.homeLowerBanner}
              format="horizontal"
              label="Homepage Horizontal Banner — Below Featured Colleges"
            />
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-violet-700">Guides & Playbooks</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
                Resources for Stronger Applications
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                Practical playbooks written by former financial aid officers and scholarship selection reviewers.
              </p>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Browse all resources
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Feature Article */}
            <article className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <ImageWithFallback
                  src={ASSET_IMAGES.resourceDesk}
                  alt="Study desk with notebook, pen, laptop, and admissions guides"
                  fallbackTitle="Application Strategy Desk"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-blue-700">{RESOURCE_ARTICLES[0].category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{RESOURCE_ARTICLES[0].readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-slate-900">
                    <Link to={RESOURCE_ARTICLES[0].linkTo} className="hover:text-blue-700 transition-colors">
                      {RESOURCE_ARTICLES[0].title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {RESOURCE_ARTICLES[0].summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{RESOURCE_ARTICLES[0].author}</span>
                  <Link
                    to={RESOURCE_ARTICLES[0].linkTo}
                    className="font-medium text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                  >
                    Read guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Editorial Resource List */}
            <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl px-6">
              {RESOURCE_ARTICLES.slice(1).map((article) => (
                <article key={article.id} className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-violet-700">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-slate-900">
                      <Link to={article.linkTo} className="hover:text-blue-700 transition-colors">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <Link
                    to={article.linkTo}
                    className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
                  >
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-2xl px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-blue-300 tracking-wide">
                Start Your 2027 Scholarship Plan
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Your Future Deserves an Opportunity.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Create your free student profile to save matched scholarships, monitor upcoming deadlines, and manage every application from one place.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/register"
                className="h-11 px-6 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition-colors whitespace-nowrap"
              >
                Create Free Account
              </Link>
              <Link
                to="/scholarships"
                className="h-11 px-5 inline-flex items-center justify-center rounded-lg border border-slate-700 text-slate-200 text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                Browse Scholarships
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
