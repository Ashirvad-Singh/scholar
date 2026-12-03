import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApp } from '../../context/AppContext';
import { EducationLevel, ScholarshipCategory } from '../../lib/types';
import { SCHOLARSHIP_CATEGORIES } from '../../services/mockData';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { FormInput, FormSelect, FormTextarea } from '../../components/shared/FormInput';
import { Button } from '../../components/ui/Button';

const submitSchema = z.object({
  title: z.string().min(5, 'Please enter the official scholarship title (at least 5 characters)'),
  organization: z.string().min(3, 'Organization or foundation name is required'),
  contactEmail: z.string().email('Please enter a valid contact email'),
  website: z.string().url('Please include a valid URL starting with https://'),
  awardAmount: z.coerce.number().min(250, 'Award amount must be at least $250'),
  deadline: z.string().min(8, 'Please choose an application deadline'),
  category: z.string().min(1, 'Select a category'),
  educationLevel: z.string().min(1, 'Select an education level'),
  major: z.string().min(2, 'Specify eligible major or "All Majors"'),
  state: z.string().min(2, 'Specify eligible state or "National"'),
  eligibilitySummary: z.string().min(10, 'Provide a concise summary of key eligibility criteria'),
  description: z.string().min(30, 'Please provide at least 30 characters describing the award'),
});

type SubmitFormValues = z.infer<typeof submitSchema>;

export function SubmitScholarshipPage() {
  const { submitNewScholarship } = useApp();
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SubmitFormValues>({
    resolver: zodResolver(submitSchema) as never,
    defaultValues: {
      category: 'Merit-Based',
      educationLevel: 'Undergraduate',
      major: 'All Majors',
      state: 'National',
      awardAmount: 5000,
      deadline: '2027-05-01',
    },
  });

  const onSubmit = (values: SubmitFormValues) => {
    submitNewScholarship({
      title: values.title,
      organization: values.organization,
      contactEmail: values.contactEmail,
      website: values.website,
      awardAmount: values.awardAmount,
      deadline: values.deadline,
      category: values.category as ScholarshipCategory,
      educationLevel: values.educationLevel as EducationLevel,
      major: values.major,
      state: values.state,
      eligibilitySummary: values.eligibilitySummary,
      description: values.description,
    });
    setSubmittedTitle(values.title);
    reset();
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Submit a Scholarship' },
            ]}
          />
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
            Submit a Scholarship Program
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Foundations, universities, and civic organizations can list verified scholarship opportunities at zero cost. Submissions enter our editorial review queue immediately.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {submittedTitle ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
            <p className="text-xs font-semibold text-emerald-700">Submission Received</p>
            <h2 className="text-2xl font-bold text-slate-900">
              “{submittedTitle}” is queued for review
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Our editorial team verifies provider URLs, deadlines, and zero-fee student eligibility within 2 business days. You can also preview and approve it right now in the Admin Submissions queue.
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => setSubmittedTitle(null)}>
                Submit Another Scholarship
              </Button>
              <Link
                to="/admin/submissions"
                className="h-10 px-4 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                View in Admin Submissions
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormInput
                label="Scholarship Title"
                required
                placeholder="e.g. Meridian Clean Energy Undergraduate Award"
                error={errors.title?.message}
                {...register('title')}
              />
              <FormInput
                label="Sponsoring Organization"
                required
                placeholder="e.g. Meridian Science Foundation"
                error={errors.organization?.message}
                {...register('organization')}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormInput
                label="Contact Email"
                type="email"
                required
                placeholder="grants@organization.org"
                error={errors.contactEmail?.message}
                {...register('contactEmail')}
              />
              <FormInput
                label="Official Application Website"
                type="url"
                required
                placeholder="https://organization.org/scholarship"
                error={errors.website?.message}
                {...register('website')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <FormInput
                label="Award Amount (USD)"
                type="number"
                required
                error={errors.awardAmount?.message}
                {...register('awardAmount')}
              />
              <FormInput
                label="Application Deadline"
                type="date"
                required
                error={errors.deadline?.message}
                {...register('deadline')}
              />
              <FormSelect
                label="Category"
                required
                error={errors.category?.message}
                options={SCHOLARSHIP_CATEGORIES.map((c) => ({ label: c.name, value: c.name }))}
                {...register('category')}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <FormSelect
                label="Education Level"
                required
                error={errors.educationLevel?.message}
                options={[
                  { label: 'High School Senior', value: 'High School Senior' },
                  { label: 'Undergraduate', value: 'Undergraduate' },
                  { label: 'Graduate', value: 'Graduate' },
                  { label: 'Doctoral', value: 'Doctoral' },
                ]}
                {...register('educationLevel')}
              />
              <FormInput
                label="Eligible Major / Field"
                required
                placeholder="All Majors or STEM"
                error={errors.major?.message}
                {...register('major')}
              />
              <FormInput
                label="Eligible State / Scope"
                required
                placeholder="National or State Name"
                error={errors.state?.message}
                {...register('state')}
              />
            </div>

            <FormInput
              label="Eligibility Summary"
              required
              placeholder="e.g. 3.2+ GPA, enrolled full-time at an accredited U.S. institution"
              error={errors.eligibilitySummary?.message}
              {...register('eligibilitySummary')}
            />

            <FormTextarea
              label="Program Description"
              required
              placeholder="Describe the scholarship’s mission, selection criteria, and how funds are disbursed..."
              error={errors.description?.message}
              {...register('description')}
            />

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                ScholarPath only lists scholarships with zero application fees for students.
              </p>
              <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                Submit Scholarship for Review
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
