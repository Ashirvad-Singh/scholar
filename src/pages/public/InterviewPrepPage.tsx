import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { INTERVIEW_QUESTIONS } from '../../services/mockData';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { cn } from '../../lib/utils';
import { AdBanner } from '../../components/shared/AdBanner';
import { AD_SLOTS } from '../../lib/adsense';

const CATEGORIES = [
  'All',
  'Academic Vision',
  'Leadership & Impact',
  'Personal Resilience',
  'Financial & Career Goals',
];

export function InterviewPrepPage() {
  const [category, setCategory] = useState('All');
  const [expandedIds, setExpandedIds] = useState<string[]>([INTERVIEW_QUESTIONS[0].id]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filtered =
    category === 'All'
      ? INTERVIEW_QUESTIONS
      : INTERVIEW_QUESTIONS.filter((q) => q.category === category);

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Resources', href: '/resources' },
              { label: 'Interview Preparation' },
            ]}
          />
          <div className="mt-4 max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Scholarship Interview Preparation
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Practice the most common finalist committee questions with clear answer frameworks, reviewer rubrics, and authentic sample responses.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        {/* Core Panel Checklist */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-slate-900">
            Four Principles of Strong Finalist Interviews
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">01.</p>
              <p className="mt-1 font-semibold text-slate-900">Keep answers under 90 seconds</p>
              <p className="mt-1 text-slate-600">
                Leave space for panelists to ask follow-up questions so the session feels conversational.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">02.</p>
              <p className="mt-1 font-semibold text-slate-900">Use concrete numbers</p>
              <p className="mt-1 text-slate-600">
                Reference real people helped, hours contributed, or project outcomes rather than abstractions.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">03.</p>
              <p className="mt-1 font-semibold text-slate-900">Know the sponsor’s mission</p>
              <p className="mt-1 text-slate-600">
                Read recent foundation reports and connect your goals naturally to their focus areas.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">04.</p>
              <p className="mt-1 font-semibold text-slate-900">Prepare two thoughtful questions</p>
              <p className="mt-1 text-slate-600">
                Ask how past scholars stay involved with mentorship or alumni research cohorts.
              </p>
            </div>
          </div>
        </section>

        <AdBanner
          slot={AD_SLOTS.interviewMid}
          format="in-feed"
          label="Interview Prep Mid-Content Banner"
        />

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap',
                category === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Question Accordion List */}
        <div className="space-y-4">
          {filtered.map((item) => {
            const expanded = expandedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={expanded}
                  className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold text-blue-700">{item.category}</p>
                    <h3 className="mt-1.5 text-base sm:text-lg font-semibold text-slate-900">
                      {item.question}
                    </h3>
                  </div>
                  <span className="mt-1 text-slate-400 shrink-0">
                    {expanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </span>
                </button>

                {expanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-5 text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <p className="text-xs font-semibold text-slate-800">
                          What Selection Committees Look For
                        </p>
                        <p className="mt-1.5 text-slate-600 leading-relaxed">
                          {item.whatReviewersLookFor}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">
                          Recommended Response Structure
                        </p>
                        <p className="mt-1.5 text-slate-600 leading-relaxed">
                          {item.strongResponseFramework}
                        </p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                      <p className="text-xs font-semibold text-violet-700">Sample Strong Response</p>
                      <p className="mt-1.5 text-slate-700 leading-relaxed">“{item.sampleAnswer}”</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <AdBanner
          slot={AD_SLOTS.interviewBottom}
          format="horizontal"
          label="Interview Prep Bottom Banner"
        />
      </div>
    </div>
  );
}
