import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EducationLevel } from '../../lib/types';
import { FormInput, FormSelect, FormTextarea } from '../../components/shared/FormInput';
import { Button } from '../../components/ui/Button';

const profileSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(7, 'Phone number required'),
  educationLevel: z.string().min(1),
  intendedMajor: z.string().min(2, 'Intended major is required'),
  gpa: z.string().min(1, 'GPA is required'),
  graduationYear: z.string().min(4, 'Enter 4-digit graduation year'),
  state: z.string().min(2, 'State is required'),
  citizenship: z.string().min(2, 'Citizenship status is required'),
  highSchoolOrCollege: z.string().min(2, 'Current school is required'),
  financialNeed: z.enum(['High', 'Moderate', 'Merit Only']),
  bio: z.string().min(20, 'Share at least 20 characters about your academic focus'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export function StudentProfilePage() {
  const { studentProfile, updateStudentProfile, profileCompletion } = useApp();
  const [achievements, setAchievements] = useState<string[]>(studentProfile.achievements);
  const [newAchievement, setNewAchievement] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: studentProfile.firstName,
      lastName: studentProfile.lastName,
      email: studentProfile.email,
      phone: studentProfile.phone,
      educationLevel: studentProfile.educationLevel,
      intendedMajor: studentProfile.intendedMajor,
      gpa: studentProfile.gpa,
      graduationYear: studentProfile.graduationYear,
      state: studentProfile.state,
      citizenship: studentProfile.citizenship,
      highSchoolOrCollege: studentProfile.highSchoolOrCollege,
      financialNeed: studentProfile.financialNeed,
      bio: studentProfile.bio,
    },
  });

  const handleAddAchievement = () => {
    if (!newAchievement.trim()) return;
    setAchievements((prev) => [...prev, newAchievement.trim()]);
    setNewAchievement('');
  };

  const handleRemoveAchievement = (index: number) => {
    setAchievements((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = (values: ProfileFormValues) => {
    updateStudentProfile({
      ...values,
      educationLevel: values.educationLevel as EducationLevel,
      achievements,
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Student Profile</h1>
          <p className="mt-1 text-sm text-slate-600">
            Keep your academic record accurate to receive relevant scholarship recommendations.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Completion</p>
          <p className="text-lg font-mono font-bold text-blue-700 tabular-nums">
            {profileCompletion}%
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div>
          <h2 className="text-base font-semibold text-slate-900">Personal Details</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormInput
              label="First Name"
              required
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <FormInput
              label="Last Name"
              required
              error={errors.lastName?.message}
              {...register('lastName')}
            />
            <FormInput
              label="Email Address"
              type="email"
              required
              error={errors.email?.message}
              {...register('email')}
            />
            <FormInput
              label="Phone Number"
              required
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200">
          <h2 className="text-base font-semibold text-slate-900">Academic Background</h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormInput
              label="Current High School or University"
              required
              error={errors.highSchoolOrCollege?.message}
              {...register('highSchoolOrCollege')}
            />
            <FormSelect
              label="Education Level"
              required
              options={[
                { label: 'High School Senior', value: 'High School Senior' },
                { label: 'Undergraduate', value: 'Undergraduate' },
                { label: 'Graduate', value: 'Graduate' },
                { label: 'Doctoral', value: 'Doctoral' },
              ]}
              error={errors.educationLevel?.message}
              {...register('educationLevel')}
            />
            <FormInput
              label="Intended Major / Field"
              required
              error={errors.intendedMajor?.message}
              {...register('intendedMajor')}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Cumulative GPA"
                required
                error={errors.gpa?.message}
                {...register('gpa')}
              />
              <FormInput
                label="Graduation Year"
                required
                error={errors.graduationYear?.message}
                {...register('graduationYear')}
              />
            </div>
            <FormInput
              label="State of Residence"
              required
              error={errors.state?.message}
              {...register('state')}
            />
            <FormInput
              label="Citizenship / Residency"
              required
              error={errors.citizenship?.message}
              {...register('citizenship')}
            />
            <FormSelect
              label="Financial Aid Focus"
              required
              options={[
                { label: 'High Financial Need', value: 'High' },
                { label: 'Moderate Financial Need', value: 'Moderate' },
                { label: 'Merit-Based Only', value: 'Merit Only' },
              ]}
              error={errors.financialNeed?.message}
              {...register('financialNeed')}
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 space-y-4">
          <FormTextarea
            label="Academic Summary & Career Goals"
            required
            error={errors.bio?.message}
            {...register('bio')}
          />

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-800">
              Honors, Research & Leadership Achievements
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newAchievement}
                onChange={(e) => setNewAchievement(e.target.value)}
                placeholder="Add an honor, lab role, or leadership award..."
                className="flex-1 h-10 px-3.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
              />
              <Button type="button" variant="outline" onClick={handleAddAchievement}>
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg bg-slate-50/50">
              {achievements.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className="px-4 py-2.5 flex items-center justify-between gap-3 text-sm text-slate-700"
                >
                  <span>{item}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveAchievement(idx)}
                    aria-label="Remove achievement"
                    className="text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <Button type="submit" variant="primary" size="lg">
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
