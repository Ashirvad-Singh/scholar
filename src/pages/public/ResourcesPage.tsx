import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RESOURCE_ARTICLES } from '../../services/mockData';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { ImageWithFallback } from '../../components/shared/ImageWithFallback';
import { cn } from '../../lib/utils';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

const CATEGORIES = ['All', 'Financial Aid', 'Essay Strategy', 'Interviews'];

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? RESOURCE_ARTICLES
      : RESOURCE_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Resources' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Scholarship & Financial Aid Resources
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Evidence-based guides on FAFSA strategy, winning scholarship essays, and finalist interview preparation.
            </p>
          </div>

          {/* Dedicated Hub Links */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/financial-aid"
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 transition-all group"
            >
              <p className="text-xs font-semibold text-blue-700">01. Funding Strategy</p>
              <h2 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-blue-700">
                Financial Aid & Net Price Guide
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                FAFSA timeline, CSS Profile tips, and interactive aid gap estimator.
              </p>
            </Link>

            <Link
              to="/essay-examples"
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 transition-all group"
            >
              <p className="text-xs font-semibold text-violet-700">02. Writing Craft</p>
              <h2 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-blue-700">
                Annotated Essay Examples
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Full winning essays with selection committee margin notes.
              </p>
            </Link>

            <Link
              to="/interview-prep"
              className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 transition-all group"
            >
              <p className="text-xs font-semibold text-blue-700">03. Finalist Stage</p>
              <h2 className="mt-1.5 text-base font-semibold text-slate-900 group-hover:text-blue-700">
                Interview Preparation
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Structured panel questions, rubrics, and sample strong responses.
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        {/* Segmented Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap',
                  selectedCategory === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {filtered.length} editorial guide{filtered.length === 1 ? '' : 's'}
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((article, index) => (
            <React.Fragment key={article.id}>
              <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                {article.image && (
                  <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-semibold text-slate-900">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{article.summary}</p>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-800">Key Takeaways</p>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                        {article.keyTakeaways.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="text-xs">
                      <p className="font-medium text-slate-900">{article.author}</p>
                      <p className="text-slate-500">{article.authorRole}</p>
                    </div>
                    <Link
                      to={article.linkTo}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
                    >
                      Explore guide
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
              {index === 1 && filtered.length > 2 && (
                <div className="lg:col-span-2">
                  <AdBanner
                    slot={AD_SLOTS.resourcesInFeed}
                    format="in-feed"
                    label="Resources Mid-Content Banner"
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <AdBanner
          slot={AD_SLOTS.resourcesBottom}
          format="horizontal"
          label="Resources Bottom Banner"
        />
      </div>
    </div>
  );
}
