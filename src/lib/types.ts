export type ScholarshipCategory =
  | 'Merit-Based'
  | 'Need-Based'
  | 'Undergraduate'
  | 'Graduate'
  | 'STEM'
  | 'International Students'
  | 'Women Scholarships'
  | 'Minority Scholarships';

export type EducationLevel =
  | 'High School Senior'
  | 'Undergraduate'
  | 'Graduate'
  | 'Doctoral';

export type ScholarshipStatus = 'Published' | 'Draft' | 'Closed';

export interface Scholarship {
  id: string;
  slug: string;
  title: string;
  organization: string;
  providerWebsite: string;
  providerBio: string;
  awardAmount: number;
  awardDisplay: string;
  renewable: boolean;
  deadline: string; // YYYY-MM-DD
  category: ScholarshipCategory;
  educationLevel: EducationLevel;
  major: string;
  state: string;
  eligibilitySummary: string;
  eligibilityTags: string[];
  shortDescription: string;
  fullDescription: string;
  requirements: string[];
  requiredDocuments: string[];
  applicationProcess: string[];
  featured: boolean;
  status: ScholarshipStatus;
  applicantsCount: number;
}

export interface College {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  type: 'Private Research' | 'Public Research' | 'Liberal Arts' | 'Technical Institute';
  image: string;
  acceptanceRate: number;
  tuitionAnnual: number;
  avgFinancialAid: number;
  enrollment: number;
  graduationRate: number;
  description: string;
  topMajors: string[];
  scholarshipPrograms: {
    name: string;
    amount: string;
    criteria: string;
  }[];
  featured: boolean;
  website: string;
}

export interface ResourceArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Financial Aid' | 'Essay Strategy' | 'Application Guides' | 'Interviews';
  readTime: string;
  publishedDate: string;
  author: string;
  authorRole: string;
  summary: string;
  keyTakeaways: string[];
  image?: string;
  linkTo: string;
}

export interface EssayExample {
  id: string;
  title: string;
  scholarshipName: string;
  awardWon: string;
  prompt: string;
  wordCount: number;
  theme: string;
  excerpt: string;
  fullText: string[];
  reviewerNotes: string[];
}

export interface InterviewQuestion {
  id: string;
  category: 'Academic Vision' | 'Leadership & Impact' | 'Personal Resilience' | 'Financial & Career Goals';
  question: string;
  whatReviewersLookFor: string;
  strongResponseFramework: string;
  sampleAnswer: string;
}

export type ApplicationStatus =
  | 'In Progress'
  | 'Submitted'
  | 'Under Review'
  | 'Finalist'
  | 'Awarded';

export interface StudentApplication {
  id: string;
  scholarshipId: string;
  scholarshipSlug: string;
  scholarshipTitle: string;
  organization: string;
  awardAmount: number;
  deadline: string;
  status: ApplicationStatus;
  submittedDate?: string;
  progressPercent: number;
  notes: string;
}

export interface StudentProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  educationLevel: EducationLevel;
  intendedMajor: string;
  gpa: string;
  graduationYear: string;
  state: string;
  citizenship: string;
  highSchoolOrCollege: string;
  financialNeed: 'High' | 'Moderate' | 'Merit Only';
  bio: string;
  achievements: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: 'Deadline' | 'Application' | 'Match' | 'System';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export type SubmissionStatus = 'Pending' | 'Approved' | 'Rejected';

export interface ScholarshipSubmission {
  id: string;
  title: string;
  organization: string;
  contactEmail: string;
  website: string;
  awardAmount: number;
  deadline: string;
  category: ScholarshipCategory;
  educationLevel: EducationLevel;
  major: string;
  state: string;
  description: string;
  eligibilitySummary: string;
  submittedAt: string;
  status: SubmissionStatus;
}

export interface ManagedStudent {
  id: string;
  name: string;
  email: string;
  educationLevel: EducationLevel;
  major: string;
  state: string;
  gpa: string;
  applicationsCount: number;
  savedCount: number;
  joinedDate: string;
  status: 'Active' | 'Profile Incomplete';
}

export interface AuthUser {
  name: string;
  email: string;
  role: 'student' | 'admin';
}
