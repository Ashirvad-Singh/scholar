import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApp } from '../../context/AppContext';
import { FormInput } from '../../components/shared/FormInput';
import { Button } from '../../components/ui/Button';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { login, studentProfile } = useApp();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginValues) => {
    const isAdmin = values.email.toLowerCase().includes('admin');
    login({
      name: isAdmin ? 'Claire Bennett' : `${studentProfile.firstName} ${studentProfile.lastName}`,
      email: values.email,
      role: isAdmin ? 'admin' : 'student',
    });
    navigate(isAdmin ? '/admin/dashboard' : '/student/dashboard');
  };

  const quickDemoLogin = (role: 'student' | 'admin') => {
    if (role === 'admin') {
      login({
        name: 'Claire Bennett',
        email: 'admin@scholarpath.edu',
        role: 'admin',
      });
      navigate('/admin/dashboard');
    } else {
      login({
        name: `${studentProfile.firstName} ${studentProfile.lastName}`,
        email: studentProfile.email,
        role: 'student',
      });
      navigate('/student/dashboard');
    }
  };

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_-14px_rgba(15,23,42,0.08)]">
        <div className="text-center">
          <Link to="/" className="text-lg font-bold tracking-tight text-slate-900 font-display">
            Scholar<span className="text-blue-600">Path</span>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">Sign in to your account</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Access your saved scholarships, deadlines, and applications.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-4">
          <FormInput
            label="Email Address"
            type="email"
            required
            placeholder="you@university.edu"
            error={errors.email?.message}
            {...register('email')}
          />

          <FormInput
            label="Password"
            type="password"
            required
            placeholder="••••••••"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
            Sign In
          </Button>
        </form>

        {/* Quick Portal Access for Demo Evaluation */}
        <div className="mt-6 pt-6 border-t border-slate-200 space-y-3">
          <p className="text-xs font-medium text-slate-500 text-center">
            Instant Portal Access
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => quickDemoLogin('student')}
            >
              Student Portal
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => quickDemoLogin('admin')}
            >
              Admin Panel
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to ScholarPath?{' '}
          <Link to="/register" className="font-medium text-blue-600 hover:text-blue-800">
            Create a free account
          </Link>
        </p>
      </div>
    </div>
  );
}
