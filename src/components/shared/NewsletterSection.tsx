import React, { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '../ui/Button';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    toast.success('Subscribed to weekly scholarship deadline alerts.');
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="max-w-lg">
        <h3 className="text-base font-semibold text-slate-900">
          Weekly Scholarship Deadline Digest
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          Receive curated national and regional awards matched to upcoming deadlines. No spam, unsubscribe anytime.
        </p>
      </div>
      {subscribed ? (
        <p className="text-sm font-medium text-emerald-700">
          You are subscribed. Watch your inbox every Monday morning.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
            aria-label="Email address for newsletter"
            className="h-10 w-full sm:w-64 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
          <Button type="submit" variant="navy" size="md">
            Subscribe
          </Button>
        </form>
      )}
    </div>
  );
}
