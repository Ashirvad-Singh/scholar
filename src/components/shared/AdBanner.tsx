import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { toast } from 'sonner';
import {
  ADSENSE_CLIENT_ID,
  ensureAdSenseScript,
  isAdSenseConfigured,
} from '../../lib/adsense';
import { cn } from '../../lib/utils';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export type AdFormat = 'horizontal' | 'rectangle' | 'in-feed';

interface AdBannerProps {
  slot: string;
  format?: AdFormat;
  label?: string;
  className?: string;
}

interface SampleAdCreative {
  brand: string;
  monogram: string;
  domain: string;
  headline: string;
  description: string;
  cta: string;
  accentBg: string;
  accentText: string;
}

const SAMPLE_CREATIVES: SampleAdCreative[] = [
  {
    brand: 'Credible Education',
    monogram: 'CE',
    domain: 'credible.com/student-rates',
    headline: 'Compare Private Student Loan Rates in 2 Minutes',
    description:
      'Check personalized fixed & variable undergraduate and graduate rates from 8+ lenders without affecting your credit score.',
    cta: 'Compare Rates',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
  },
  {
    brand: 'Apex Test Prep',
    monogram: 'AT',
    domain: 'apextestprep.edu/sat-gre',
    headline: 'Boost Your SAT, ACT & GRE Score by 140+ Points',
    description:
      'Adaptive practice exams, live small-group review sessions, and scholarship merit score guarantees for 2027 applicants.',
    cta: 'Start Free Diagnostic',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
  },
  {
    brand: 'CampusBook Rental',
    monogram: 'CB',
    domain: 'campusbook.com/textbooks',
    headline: 'Save Up to 80% on Semester College Textbooks',
    description:
      'Rent print or digital STEM, economics, and humanities textbooks with free 2-day shipping and instant eBook access.',
    cta: 'Search ISBN',
    accentBg: 'bg-slate-100',
    accentText: 'text-slate-800',
  },
  {
    brand: 'Nordic Study Laptops',
    monogram: 'NS',
    domain: 'nordictech.com/student-store',
    headline: 'Verified Student Discount: $250 Off Ultrabooks',
    description:
      'Verify your .edu email to unlock education pricing, 3-year campus warranty, and zero-interest academic bundles.',
    cta: 'Verify .edu Email',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
  },
  {
    brand: 'GlobalCare Student',
    monogram: 'GC',
    domain: 'globalcarestudent.org/f1-plans',
    headline: 'University-Compliant F-1 & J-1 Health Plans',
    description:
      'Affordable international student health coverage meeting U.S. campus waiver standards starting at $44 per month.',
    cta: 'Get Instant Quote',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
  },
  {
    brand: 'ClearCheck Banking',
    monogram: 'CC',
    domain: 'clearcheckbank.com/student',
    headline: 'Zero-Fee Student Checking With High-Yield Savings',
    description:
      'No monthly maintenance fees, worldwide ATM reimbursements, and automated tuition budgeting built for college students.',
    cta: 'Open Account',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
  },
];

function getCreativeForSlot(slot: string): SampleAdCreative {
  let hash = 0;
  for (let i = 0; i < slot.length; i++) {
    hash = (hash * 31 + slot.charCodeAt(i)) % 997;
  }
  return SAMPLE_CREATIVES[hash % SAMPLE_CREATIVES.length];
}

const FORMAT_META: Record<
  AdFormat,
  { containerClass: string; adFormat: string }
> = {
  horizontal: {
    containerClass: 'min-h-[104px] w-full',
    adFormat: 'horizontal',
  },
  rectangle: {
    containerClass: 'min-h-[250px] w-full',
    adFormat: 'rectangle',
  },
  'in-feed': {
    containerClass: 'min-h-[108px] w-full',
    adFormat: 'fluid',
  },
};

export function AdBanner({
  slot,
  format = 'horizontal',
  className,
}: AdBannerProps) {
  const pushedRef = useRef(false);
  const meta = FORMAT_META[format];
  const creative = getCreativeForSlot(slot);

  useEffect(() => {
    if (!isAdSenseConfigured || pushedRef.current) return;
    ensureAdSenseScript();
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // AdSense script still loading or blocked by browser extension
    }
  }, [slot]);

  const handleSampleClick = () => {
    toast.info(
      `Sample Google Ad preview (${creative.brand} · Slot ${slot}). Add VITE_ADSENSE_CLIENT_ID in .env to serve live AdSense ads.`
    );
  };

  if (isAdSenseConfigured) {
    return (
      <aside
        aria-label="Advertisement"
        className={cn(
          'bg-slate-50/90 border border-slate-200 rounded-xl overflow-hidden flex flex-col',
          className
        )}
      >
        <div className="px-4 py-1.5 border-b border-slate-200/70 bg-white/80 flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-medium">Advertisement</span>
          <span>Google Ads</span>
        </div>
        <div className={cn('p-2 flex items-center justify-center', meta.containerClass)}>
          <ins
            className="adsbygoogle block w-full"
            style={{ display: 'block' }}
            data-ad-client={ADSENSE_CLIENT_ID}
            data-ad-slot={slot}
            data-ad-format={meta.adFormat}
            data-full-width-responsive="true"
          />
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Sample Advertisement"
      className={cn(
        'bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col',
        className
      )}
    >
      {/* Clean top AdSense attribution strip */}
      <div className="px-4 py-1.5 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-semibold text-slate-700">Ad</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="truncate font-mono text-[10px] text-slate-400">
            {creative.domain}
          </span>
        </div>
        <button
          type="button"
          onClick={handleSampleClick}
          title="About this AdSense preview slot"
          className="inline-flex items-center gap-1 text-[10px] text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
        >
          <span>Ads by Google</span>
          <Info className="h-3 w-3" />
        </button>
      </div>

      {/* Rectangle (300x250) Sidebar Creative */}
      {format === 'rectangle' ? (
        <div
          className={cn(
            'p-5 flex flex-col justify-between bg-gradient-to-b from-white to-slate-50/60',
            meta.containerClass
          )}
        >
          <div>
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'h-10 w-10 rounded-lg flex items-center justify-center text-xs font-bold font-display shrink-0',
                  creative.accentBg,
                  creative.accentText
                )}
              >
                {creative.monogram}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 truncate">
                  {creative.brand}
                </p>
                <p className="text-[11px] text-slate-500">Sponsored Education Offer</p>
              </div>
            </div>

            <h3 className="mt-4 text-base font-semibold text-slate-900 leading-snug">
              {creative.headline}
            </h3>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {creative.description}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleSampleClick}
              className="w-full h-9 px-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors cursor-pointer"
            >
              {creative.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Horizontal / In-Feed Responsive Display Creative */
        <div
          className={cn(
            'px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-white via-white to-slate-50/80',
            meta.containerClass
          )}
        >
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div
              className={cn(
                'h-11 w-11 rounded-lg flex items-center justify-center text-sm font-bold font-display shrink-0',
                creative.accentBg,
                creative.accentText
              )}
            >
              {creative.monogram}
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                {creative.headline}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
                {creative.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSampleClick}
            className="h-9 px-4 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {creative.cta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
}
