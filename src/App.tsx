import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Public Pages (14)
import { HomePage } from './pages/public/HomePage';
import { ScholarshipsPage } from './pages/public/ScholarshipsPage';
import { ScholarshipDetailPage } from './pages/public/ScholarshipDetailPage';
import { CollegesPage } from './pages/public/CollegesPage';
import { CollegeDetailPage } from './pages/public/CollegeDetailPage';
import { ResourcesPage } from './pages/public/ResourcesPage';
import { FinancialAidPage } from './pages/public/FinancialAidPage';
import { EssayExamplesPage } from './pages/public/EssayExamplesPage';
import { InterviewPrepPage } from './pages/public/InterviewPrepPage';
import { SubmitScholarshipPage } from './pages/public/SubmitScholarshipPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';

// Student Portal Pages (5)
import { StudentDashboardPage } from './pages/student/StudentDashboardPage';
import { StudentProfilePage } from './pages/student/StudentProfilePage';
import { SavedScholarshipsPage } from './pages/student/SavedScholarshipsPage';
import { StudentApplicationsPage } from './pages/student/StudentApplicationsPage';
import { StudentNotificationsPage } from './pages/student/StudentNotificationsPage';

// Admin Panel Pages (5)
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminScholarshipsPage } from './pages/admin/AdminScholarshipsPage';
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage';
import { AdminCollegesPage } from './pages/admin/AdminCollegesPage';
import { AdminSubmissionsPage } from './pages/admin/AdminSubmissionsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toaster position="bottom-right" richColors closeButton />
        <Routes>
          {/* Public Website (14 Pages) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/scholarships" element={<ScholarshipsPage />} />
            <Route path="/scholarships/:slug" element={<ScholarshipDetailPage />} />
            <Route path="/colleges" element={<CollegesPage />} />
            <Route path="/colleges/:slug" element={<CollegeDetailPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/financial-aid" element={<FinancialAidPage />} />
            <Route path="/essay-examples" element={<EssayExamplesPage />} />
            <Route path="/interview-prep" element={<InterviewPrepPage />} />
            <Route path="/submit-scholarship" element={<SubmitScholarshipPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Student Portal (5 Pages) */}
          <Route path="/student" element={<DashboardLayout mode="student" />}>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboardPage />} />
            <Route path="profile" element={<StudentProfilePage />} />
            <Route path="saved-scholarships" element={<SavedScholarshipsPage />} />
            <Route path="applications" element={<StudentApplicationsPage />} />
            <Route path="notifications" element={<StudentNotificationsPage />} />
          </Route>

          {/* Admin Panel (5 Pages) */}
          <Route path="/admin" element={<DashboardLayout mode="admin" />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="scholarships" element={<AdminScholarshipsPage />} />
            <Route path="students" element={<AdminStudentsPage />} />
            <Route path="colleges" element={<AdminCollegesPage />} />
            <Route path="submissions" element={<AdminSubmissionsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
