import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  ApplicationStatus,
  AuthUser,
  College,
  ManagedStudent,
  NotificationItem,
  Scholarship,
  ScholarshipSubmission,
  StudentApplication,
  StudentProfile,
} from '../lib/types';
import { formatCurrency, slugify } from '../lib/utils';
import {
  INITIAL_APPLICATIONS,
  INITIAL_COLLEGES,
  INITIAL_MANAGED_STUDENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SCHOLARSHIPS,
  INITIAL_STUDENT_PROFILE,
  INITIAL_SUBMISSIONS,
} from '../services/mockData';

interface AppContextValue {
  // Core catalogs
  scholarships: Scholarship[];
  colleges: College[];
  submissions: ScholarshipSubmission[];
  managedStudents: ManagedStudent[];

  // Auth
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;

  // Student interactions
  savedScholarshipIds: string[];
  toggleSaveScholarship: (id: string, title?: string) => void;
  isSaved: (id: string) => boolean;
  applications: StudentApplication[];
  applyToScholarship: (scholarship: Scholarship) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  studentProfile: StudentProfile;
  updateStudentProfile: (profile: StudentProfile) => void;
  profileCompletion: number;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  unreadNotificationsCount: number;

  // Public submission
  submitNewScholarship: (
    data: Omit<ScholarshipSubmission, 'id' | 'submittedAt' | 'status'>
  ) => void;

  // Admin CRUD actions
  addScholarship: (data: Omit<Scholarship, 'id' | 'slug' | 'applicantsCount'>) => void;
  updateScholarship: (id: string, updates: Partial<Scholarship>) => void;
  deleteScholarship: (id: string) => void;
  approveSubmission: (submissionId: string) => void;
  rejectSubmission: (submissionId: string) => void;
  addCollege: (college: Omit<College, 'id' | 'slug'>) => void;
  deleteCollege: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEY = 'scholarpath_state_v1';

interface PersistedState {
  scholarships?: Scholarship[];
  colleges?: College[];
  submissions?: ScholarshipSubmission[];
  savedScholarshipIds?: string[];
  applications?: StudentApplication[];
  studentProfile?: StudentProfile;
  notifications?: NotificationItem[];
  user?: AuthUser | null;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as PersistedState;
  } catch {
    return {};
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = loadInitialState();

  const [scholarships, setScholarships] = useState<Scholarship[]>(
    initial.scholarships ?? INITIAL_SCHOLARSHIPS
  );
  const [colleges, setColleges] = useState<College[]>(initial.colleges ?? INITIAL_COLLEGES);
  const [submissions, setSubmissions] = useState<ScholarshipSubmission[]>(
    initial.submissions ?? INITIAL_SUBMISSIONS
  );
  const [managedStudents] = useState<ManagedStudent[]>(INITIAL_MANAGED_STUDENTS);
  const [savedScholarshipIds, setSavedScholarshipIds] = useState<string[]>(
    initial.savedScholarshipIds ?? ['sch-01', 'sch-02', 'sch-03', 'sch-06']
  );
  const [applications, setApplications] = useState<StudentApplication[]>(
    initial.applications ?? INITIAL_APPLICATIONS
  );
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(
    initial.studentProfile ?? INITIAL_STUDENT_PROFILE
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initial.notifications ?? INITIAL_NOTIFICATIONS
  );
  const [user, setUser] = useState<AuthUser | null>(initial.user ?? null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        scholarships,
        colleges,
        submissions,
        savedScholarshipIds,
        applications,
        studentProfile,
        notifications,
        user,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [
    scholarships,
    colleges,
    submissions,
    savedScholarshipIds,
    applications,
    studentProfile,
    notifications,
    user,
  ]);

  const login = (nextUser: AuthUser) => {
    setUser(nextUser);
    toast.success(`Signed in as ${nextUser.name}`);
  };

  const logout = () => {
    setUser(null);
    toast.info('You have been signed out.');
  };

  const isSaved = (id: string) => savedScholarshipIds.includes(id);

  const toggleSaveScholarship = (id: string, title?: string) => {
    setSavedScholarshipIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        toast.info(title ? `Removed "${title}" from saved list` : 'Removed from saved scholarships');
        return prev.filter((item) => item !== id);
      } else {
        toast.success(title ? `Saved "${title}"` : 'Saved to your scholarship list');
        return [...prev, id];
      }
    });
  };

  const applyToScholarship = (scholarship: Scholarship) => {
    const existing = applications.find((a) => a.scholarshipId === scholarship.id);
    if (existing) {
      toast.info(`You already track "${scholarship.title}" in My Applications.`);
      return;
    }
    const newApp: StudentApplication = {
      id: `app-${Date.now()}`,
      scholarshipId: scholarship.id,
      scholarshipSlug: scholarship.slug,
      scholarshipTitle: scholarship.title,
      organization: scholarship.organization,
      awardAmount: scholarship.awardAmount,
      deadline: scholarship.deadline,
      status: 'In Progress',
      progressPercent: 25,
      notes: 'Application started via ScholarPath. Gather required transcript and essays.',
    };
    setApplications((prev) => [newApp, ...prev]);
    setNotifications((prev) => [
      {
        id: `not-${Date.now()}`,
        title: 'Application started',
        message: `You started tracking ${scholarship.title} (${scholarship.awardDisplay}).`,
        category: 'Application',
        timestamp: 'Just now',
        read: false,
        actionUrl: '/student/applications',
      },
      ...prev,
    ]);
    toast.success(`Started application for ${scholarship.title}`);
  };

  const updateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status,
              progressPercent: status === 'In Progress' ? 60 : 100,
              submittedDate:
                status !== 'In Progress' && !app.submittedDate
                  ? new Date().toISOString().slice(0, 10)
                  : app.submittedDate,
            }
          : app
      )
    );
    toast.success(`Application status updated to ${status}`);
  };

  const updateStudentProfile = (profile: StudentProfile) => {
    setStudentProfile(profile);
    toast.success('Student profile saved successfully');
  };

  const profileFields = [
    studentProfile.firstName,
    studentProfile.lastName,
    studentProfile.email,
    studentProfile.phone,
    studentProfile.educationLevel,
    studentProfile.intendedMajor,
    studentProfile.gpa,
    studentProfile.graduationYear,
    studentProfile.state,
    studentProfile.highSchoolOrCollege,
    studentProfile.bio,
  ];
  const filledCount = profileFields.filter((v) => v && String(v).trim().length > 0).length;
  const profileCompletion = Math.round((filledCount / profileFields.length) * 100);

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const submitNewScholarship = (
    data: Omit<ScholarshipSubmission, 'id' | 'submittedAt' | 'status'>
  ) => {
    const newSub: ScholarshipSubmission = {
      ...data,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString().slice(0, 10),
      status: 'Pending',
    };
    setSubmissions((prev) => [newSub, ...prev]);
    toast.success('Scholarship submitted for editorial review');
  };

  const addScholarship = (data: Omit<Scholarship, 'id' | 'slug' | 'applicantsCount'>) => {
    const newScholarship: Scholarship = {
      ...data,
      id: `sch-${Date.now()}`,
      slug: `${slugify(data.title)}-${Math.floor(100 + Math.random() * 900)}`,
      applicantsCount: 0,
    };
    setScholarships((prev) => [newScholarship, ...prev]);
    toast.success(`Added "${data.title}" to scholarships`);
  };

  const updateScholarship = (id: string, updates: Partial<Scholarship>) => {
    setScholarships((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    toast.success('Scholarship updated successfully');
  };

  const deleteScholarship = (id: string) => {
    const target = scholarships.find((s) => s.id === id);
    setScholarships((prev) => prev.filter((s) => s.id !== id));
    setSavedScholarshipIds((prev) => prev.filter((savedId) => savedId !== id));
    toast.success(target ? `Deleted "${target.title}"` : 'Scholarship deleted');
  };

  const approveSubmission = (submissionId: string) => {
    const target = submissions.find((s) => s.id === submissionId);
    if (!target) return;

    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status: 'Approved' } : s))
    );

    const publishedScholarship: Scholarship = {
      id: `sch-sub-${Date.now()}`,
      slug: `${slugify(target.title)}-${Math.floor(100 + Math.random() * 900)}`,
      title: target.title,
      organization: target.organization,
      providerWebsite: target.website,
      providerBio: `${target.organization} partners with ScholarPath to support eligible students nationwide.`,
      awardAmount: target.awardAmount,
      awardDisplay: formatCurrency(target.awardAmount),
      renewable: false,
      deadline: target.deadline,
      category: target.category,
      educationLevel: target.educationLevel,
      major: target.major,
      state: target.state,
      eligibilitySummary: target.eligibilitySummary,
      eligibilityTags: [target.category, target.educationLevel, target.state],
      shortDescription: target.description,
      fullDescription: target.description,
      requirements: [target.eligibilitySummary, 'Full-time enrollment at an accredited institution'],
      requiredDocuments: ['Academic transcript', 'Personal statement essay', 'One letter of recommendation'],
      applicationProcess: [
        'Review eligibility criteria and gather required documents',
        'Complete online application via provider website before deadline',
        'Recipients are notified directly by the scholarship provider',
      ],
      featured: false,
      status: 'Published',
      applicantsCount: 0,
    };

    setScholarships((prev) => [publishedScholarship, ...prev]);
    toast.success(`Approved & published "${target.title}"`);
  };

  const rejectSubmission = (submissionId: string) => {
    const target = submissions.find((s) => s.id === submissionId);
    setSubmissions((prev) =>
      prev.map((s) => (s.id === submissionId ? { ...s, status: 'Rejected' } : s))
    );
    toast.info(target ? `Rejected "${target.title}"` : 'Submission rejected');
  };

  const addCollege = (college: Omit<College, 'id' | 'slug'>) => {
    const newCollege: College = {
      ...college,
      id: `col-${Date.now()}`,
      slug: slugify(college.name),
    };
    setColleges((prev) => [newCollege, ...prev]);
    toast.success(`Added ${college.name} to college directory`);
  };

  const deleteCollege = (id: string) => {
    const target = colleges.find((c) => c.id === id);
    setColleges((prev) => prev.filter((c) => c.id !== id));
    toast.success(target ? `Removed ${target.name}` : 'College removed');
  };

  return (
    <AppContext.Provider
      value={{
        scholarships,
        colleges,
        submissions,
        managedStudents,
        user,
        login,
        logout,
        savedScholarshipIds,
        toggleSaveScholarship,
        isSaved,
        applications,
        applyToScholarship,
        updateApplicationStatus,
        studentProfile,
        updateStudentProfile,
        profileCompletion,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        unreadNotificationsCount,
        submitNewScholarship,
        addScholarship,
        updateScholarship,
        deleteScholarship,
        approveSubmission,
        rejectSubmission,
        addCollege,
        deleteCollege,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
