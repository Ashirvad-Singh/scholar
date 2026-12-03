import React from 'react';
import { Link } from 'react-router-dom';
import { NewsletterSection } from '../shared/NewsletterSection';

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 space-y-12">
        <NewsletterSection />

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 pt-4">
          <div className="col-span-2 lg:col-span-1 space-y-3">
            <Link
              to="/"
              className="text-lg font-bold tracking-tight text-slate-900 font-display"
            >
              Scholar<span className="text-blue-600">Path</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Verified college scholarships, university aid comparisons, and application tracking for every student.
            </p>
            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-slate-500">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                X / Twitter
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-slate-900 transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/scholarships" className="hover:text-slate-950 transition-colors">
                  Find Scholarships
                </Link>
              </li>
              <li>
                <Link to="/colleges" className="hover:text-slate-950 transition-colors">
                  Find Colleges
                </Link>
              </li>
              <li>
                <Link to="/submit-scholarship" className="hover:text-slate-950 transition-colors">
                  Submit a Scholarship
                </Link>
              </li>
              <li>
                <Link to="/student/dashboard" className="hover:text-slate-950 transition-colors">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="hover:text-slate-950 transition-colors">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900">Categories</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/scholarships?category=Merit-Based" className="hover:text-slate-950 transition-colors">
                  Merit-Based
                </Link>
              </li>
              <li>
                <Link to="/scholarships?category=Need-Based" className="hover:text-slate-950 transition-colors">
                  Need-Based
                </Link>
              </li>
              <li>
                <Link to="/scholarships?category=STEM" className="hover:text-slate-950 transition-colors">
                  STEM Fellowships
                </Link>
              </li>
              <li>
                <Link to="/scholarships?category=Women+Scholarships" className="hover:text-slate-950 transition-colors">
                  Women Scholarships
                </Link>
              </li>
              <li>
                <Link to="/scholarships?category=International+Students" className="hover:text-slate-950 transition-colors">
                  International Students
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/resources" className="hover:text-slate-950 transition-colors">
                  Resource Library
                </Link>
              </li>
              <li>
                <Link to="/financial-aid" className="hover:text-slate-950 transition-colors">
                  Financial Aid Guide
                </Link>
              </li>
              <li>
                <Link to="/essay-examples" className="hover:text-slate-950 transition-colors">
                  Essay Examples
                </Link>
              </li>
              <li>
                <Link to="/interview-prep" className="hover:text-slate-950 transition-colors">
                  Interview Preparation
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900">Organization</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/about" className="hover:text-slate-950 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-950 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-slate-950 transition-colors">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-slate-950 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ScholarPath Education Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-slate-900 transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
