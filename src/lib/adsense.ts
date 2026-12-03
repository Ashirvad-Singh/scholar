export const ADSENSE_CLIENT_ID =
  (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() || '';

export const isAdSenseConfigured =
  Boolean(ADSENSE_CLIENT_ID) &&
  ADSENSE_CLIENT_ID.startsWith('ca-pub-') &&
  !ADSENSE_CLIENT_ID.includes('XXXX');

/**
 * Replace placeholder slot IDs below with your real AdSense unit slot IDs
 * from Google AdSense -> Ads -> By ad unit.
 */
export const AD_SLOTS = {
  homeMidBanner: '1001000001',
  homeLowerBanner: '1001000002',
  scholarshipsSidebar: '2001000001',
  scholarshipsInFeed: '2001000002',
  scholarshipDetailSidebar: '3001000001',
  scholarshipDetailBanner: '3001000002',
  collegeDetailSidebar: '4001000001',
  collegeDetailBanner: '4001000002',
  resourcesInFeed: '5001000001',
  resourcesBottom: '5001000002',
  financialAidMid: '6001000001',
  financialAidBottom: '6001000002',
  essaySidebar: '7001000001',
  essayBottom: '7001000002',
  interviewMid: '8001000001',
  interviewBottom: '8001000002',
} as const;

let scriptInjected = false;

export function ensureAdSenseScript(): void {
  if (!isAdSenseConfigured || scriptInjected || typeof document === 'undefined') {
    return;
  }
  const existing = document.querySelector(
    'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
  );
  if (existing) {
    scriptInjected = true;
    return;
  }
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    ADSENSE_CLIENT_ID
  )}`;
  document.head.appendChild(script);
  scriptInjected = true;
}
