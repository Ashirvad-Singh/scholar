import { College, Scholarship } from '../lib/types';

export interface ScholarshipFilterParams {
  search?: string;
  category?: string;
  educationLevel?: string;
  major?: string;
  state?: string;
  minAward?: number;
  deadlineRange?: 'all' | '30' | '60' | '90';
  eligibility?: string;
  sortBy?: 'deadline-asc' | 'award-desc' | 'award-asc' | 'popular';
}

/**
 * Pure filtering and sorting service layer.
 * Ready to be swapped for backend API query parameters when connected to a server.
 */
export function filterAndSortScholarships(
  scholarships: Scholarship[],
  params: ScholarshipFilterParams
): Scholarship[] {
  const published = scholarships.filter((s) => s.status === 'Published');

  const filtered = published.filter((item) => {
    if (params.search && params.search.trim().length > 0) {
      const q = params.search.toLowerCase().trim();
      const haystack = [
        item.title,
        item.organization,
        item.category,
        item.major,
        item.shortDescription,
        item.state,
        ...item.eligibilityTags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    if (params.category && params.category !== 'All') {
      if (item.category !== params.category) return false;
    }

    if (params.educationLevel && params.educationLevel !== 'All') {
      if (item.educationLevel !== params.educationLevel) return false;
    }

    if (params.major && params.major !== 'All') {
      if (item.major !== 'All Majors' && item.major !== params.major) return false;
    }

    if (params.state && params.state !== 'All') {
      if (item.state !== 'National' && item.state !== params.state) return false;
    }

    if (params.minAward && params.minAward > 0) {
      if (item.awardAmount < params.minAward) return false;
    }

    if (params.deadlineRange && params.deadlineRange !== 'all') {
      const days = Number(params.deadlineRange);
      const now = new Date();
      const target = new Date(item.deadline + 'T00:00:00');
      const diffDays = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays > days) return false;
    }

    if (params.eligibility && params.eligibility !== 'All') {
      const tagMatch =
        item.eligibilitySummary.toLowerCase().includes(params.eligibility.toLowerCase()) ||
        item.eligibilityTags.some((t) =>
          t.toLowerCase().includes(params.eligibility!.toLowerCase())
        );
      if (!tagMatch) return false;
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (params.sortBy) {
      case 'award-desc':
        return b.awardAmount - a.awardAmount;
      case 'award-asc':
        return a.awardAmount - b.awardAmount;
      case 'popular':
        return b.applicantsCount - a.applicantsCount;
      case 'deadline-asc':
      default:
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    }
  });

  return sorted;
}

export function getRelatedScholarships(
  allScholarships: Scholarship[],
  current: Scholarship,
  limit = 3
): Scholarship[] {
  return allScholarships
    .filter((s) => s.id !== current.id && s.status === 'Published')
    .sort((a, b) => {
      const aScore =
        (a.category === current.category ? 2 : 0) +
        (a.educationLevel === current.educationLevel ? 1 : 0);
      const bScore =
        (b.category === current.category ? 2 : 0) +
        (b.educationLevel === current.educationLevel ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}

export function filterColleges(
  colleges: College[],
  search: string,
  stateFilter: string,
  typeFilter: string
): College[] {
  return colleges.filter((college) => {
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      const text = `${college.name} ${college.city} ${college.state} ${college.topMajors.join(' ')}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    if (stateFilter && stateFilter !== 'All' && college.state !== stateFilter) return false;
    if (typeFilter && typeFilter !== 'All' && college.type !== typeFilter) return false;
    return true;
  });
}
