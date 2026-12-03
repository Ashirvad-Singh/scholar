import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ESSAY_EXAMPLES } from '../../services/mockData';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { cn } from '../../lib/utils';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

export function EssayExamplesPage() {
  const [selectedId, setSelectedId] = useState(ESSAY_EXAMPLES[0].id);
  const activeEssay =
    ESSAY_EXAMPLES.find((e) => e.id === selectedId) || ESSAY_EXAMPLES[0];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'Essay Examples' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Winning Scholarship Essay Examples
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Study real narrative structures, concrete evidence, and committee reviewer feedback from high-value national awards.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Essay Selector Column */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-slate-500">Select an Essay to Read</p>
            {ESSAY_EXAMPLES.map((essay) => {
              const active = essay.id === activeEssay.id;
              return (
                <button
                  key={essay.id}
                  type="button"
                  onClick={() => setSelectedId(essay.id)}
                  className={cn(
                    'w-full text-left p-5 rounded-xl border transition-all cursor-pointer',
                    active
                      ? 'bg-white border-blue-600 shadow-sm'
                      : 'bg-white/70 border-slate-200 hover:bg-white hover:border-slate-300'
                  )}
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{essay.awardWon}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{essay.wordCount} words</span>
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-slate-900">{essay.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">{essay.scholarshipName}</p>
                </button>
              );
            })}

            <div className="p-5 bg-slate-900 text-white rounded-xl mt-6">
              <p className="text-sm font-semibold">Putting these tactics into practice?</p>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                Save scholarships in your dashboard so you can reuse and tailor your strongest narrative drafts across similar prompts.
              </p>
              <Link
                to="/scholarships"
                className="mt-4 inline-flex text-xs font-medium text-blue-300 hover:text-white"
              >
                Find scholarships to apply to →
              </Link>
            </div>

            <div className="pt-2">
              <AdBanner
                slot={AD_SLOTS.essaySidebar}
                format="rectangle"
                label="Essay Examples Sidebar Ad"
              />
            </div>
          </div>

          {/* Active Essay Reader */}
          <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
            <div className="pb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-violet-700">{activeEssay.theme}</span>
                <span aria-hidden="true">·</span>
                <span>{activeEssay.scholarshipName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeEssay.wordCount} words</span>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
                {activeEssay.title}
              </h2>
              <p className="mt-3 text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-4">
                <span className="font-semibold text-slate-800">Prompt: </span>
                {activeEssay.prompt}
              </p>
            </div>

            <div className="space-y-5 text-base text-slate-700 leading-[1.75] max-w-[68ch]">
              {activeEssay.fullText.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">
                Why This Essay Stood Out to Reviewers
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600 list-disc pl-5">
                {activeEssay.reviewerNotes.map((note) => (
                  <li key={note} className="leading-relaxed">
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <AdBanner
                slot={AD_SLOTS.essayBottom}
                format="horizontal"
                label="Essay Examples Bottom Banner"
              />
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
