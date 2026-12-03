import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApp } from '../../context/AppContext';
import { EducationLevel } from '../../lib/types';
import { FormInput, FormSelect } from '../../components/shared/FormInput';
import { Button } from '../../components/ui/Button';

const registerSchema = z
  .object({
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Enter a valid email address'),
    educationLevel: z.string().min(1, 'Select your education level'),
    intendedMajor: z.string().min(2, 'Enter your intended major'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const { login, studentProfile, updateStudentProfile } = useApp();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      educationLevel: 'Undergraduate',
    },
  });

  const onSubmit = (values: RegisterValues) => {
    updateStudentProfile({
      ...studentProfile,
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
      educationLevel: values.educationLevel as EducationLevel,
      intendedMajor: values.intendedMajor,
    });
    login({
      name: `${values.firstName} ${values.lastName}`,
      email: values.email,
      role: 'student',
    });
    navigate('/student/dashboard');
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.08)]">
        <div className="text-center">
          <Link to="/" className="text-lg font-bold tracking-tight text-slate-900 font-display">
            Scholar<span className="text-blue-600">Path</span>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Create your free student profile
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Save scholarships, track application deadlines, and receive personalized matches.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="First Name"
              required
              placeholder="Maya"
              error={errors.firstName?.message}
              {...register('firstName')}
            />
            <FormInput
              label="Last Name"
              required
              placeholder="Patel"
              error={errors.lastName?.message}
              {...register('lastName')}
            />
          </div>

          <FormInput
            label="Email Address"
            type="email"
            required
            placeholder="maya@university.edu"
            error={errors.email?.message}
            {...register('email')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormSelect
              label="Current Education Level"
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
              label="Intended Major"
              required
              placeholder="Computer Science"
              error={errors.intendedMajor?.message}
              {...register('intendedMajor')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput
              label="Password"
              type="password"
              required
              placeholder="Min. 8 characters"
              error={errors.password?.message}
              {...register('password')}
            />
            <FormInput
              label="Confirm Password"
              type="password"
              required
              placeholder="Repeat password"
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-800">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
