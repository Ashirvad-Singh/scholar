import React from 'react';
import { Link } from 'react-router-dom';
import { ASSET_IMAGES } from '../../services/mockData';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { ImageWithFallback } from '../../components/shared/ImageWithFallback';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Zero-Fee Verification',
    body: 'Every scholarship listed in our catalog is audited by our editorial team to confirm there are no application fees, hidden subscriptions, or sweepstakes marketing traps.',
  },
  {
    index: '02',
    title: 'Transparent Institutional Aid',
    body: 'Sticker tuition rarely tells the full story. We surface average financial aid packages, loan-free grant thresholds, and renewal terms side by side.',
  },
  {
    index: '03',
    title: 'Student-First Privacy',
    body: 'We never sell student profiles, GPA data, or phone numbers to third-party lead brokers. Your profile stays solely in service of your applications.',
  },
];

const LEADERSHIP = [
  {
    name: 'Elena Vance, M.Ed.',
    role: 'Co-Founder & Director of Financial Aid Research',
    bio: 'Twelve years advising families and leading institutional aid policy across public and private universities.',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Head of Fellowship Standards',
    bio: 'Former graduate fellowship chair overseeing verification workflows for national STEM and humanities foundations.',
  },
  {
    name: 'Marcus Delgado',
    role: 'Editorial Lead, Student Resources',
    bio: 'Scholarship selection committee reviewer focused on first-generation college access and writing pedagogy.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'About Us' },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-blue-700">Our Mission</p>
              <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                Making verified college funding clear, calm, and accessible.
              </h1>
              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-2xl">
                ScholarPath was built to replace cluttered, outdated scholarship directories with a trustworthy modern platform where students discover legitimate awards, evaluate true college costs, and manage applications without distraction.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={ASSET_IMAGES.columbiaLibrary}
                  alt="University library steps and students on campus"
                  fallbackTitle="ScholarPath Mission"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900">Editorial & Verification Standards</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((item) => (
              <div key={item.index} className="pt-6 border-t border-slate-300">
                <span className="font-mono text-xs font-semibold text-blue-700">{item.index}.</span>
                <h3 className="mt-2.5 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-slate-900">Advisory & Editorial Team</h2>
            <p className="mt-2 text-sm text-slate-600">
              Educators, former financial aid administrators, and fellowship reviewers guiding our catalog standards.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((person) => (
              <div
                key={person.name}
                className="p-6 bg-white border border-slate-200 rounded-xl"
              >
                <h3 className="text-base font-semibold text-slate-900">{person.name}</h3>
                <p className="mt-1 text-xs font-medium text-blue-700">{person.role}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Represent a scholarship foundation or university?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                List your verified scholarship program directly or contact our partnerships team.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/submit-scholarship"
                className="h-10 px-4 inline-flex items-center justify-center rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
              >
                Submit a Scholarship
              </Link>
              <Link
                to="/contact"
                className="h-10 px-4 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
