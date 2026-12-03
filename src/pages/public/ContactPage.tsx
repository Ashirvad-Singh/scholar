import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Breadcrumb } from '../../components/shared/Breadcrumb';
import { FormInput, FormSelect, FormTextarea } from '../../components/shared/FormInput';
import { Button } from '../../components/ui/Button';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  topic: z.string().min(1, 'Please select a topic'),
  message: z.string().min(15, 'Please share at least 15 characters so we can assist you'),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: 'Student Support',
    },
  });

  const onSubmit = () => {
    setSent(true);
    reset();
    toast.success('Message received. Our team responds within 1 business day.');
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Contact Us' },
            ]}
          />
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">Contact Us</h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            Questions about a scholarship listing, university profile update, or foundation partnership? Send our editorial and support desk a note.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4">
                <p className="text-xs font-semibold text-emerald-700">Message Sent</p>
                <h2 className="text-xl font-bold text-slate-900">
                  Thank you for reaching out
                </h2>
                <p className="text-sm text-slate-600">
                  A member of the ScholarPath support team will reply to your email within one business day.
                </p>
                <Button variant="outline" onClick={() => setSent(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormInput
                    label="Full Name"
                    required
                    placeholder="Jordan Rivera"
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />
                  <FormInput
                    label="Email Address"
                    type="email"
                    required
                    placeholder="jordan@university.edu"
                    error={errors.email?.message}
                    {...register('email')}
                  />
                </div>

                <FormSelect
                  label="Inquiry Topic"
                  required
                  error={errors.topic?.message}
                  options={[
                    { label: 'Student Support & Account Help', value: 'Student Support' },
                    { label: 'Scholarship Provider / Foundation Inquiry', value: 'Provider Inquiry' },
                    { label: 'Report Outdated Deadline or Listing', value: 'Report Listing' },
                    { label: 'University Financial Aid Data Correction', value: 'College Data' },
                  ]}
                  {...register('topic')}
                />

                <FormTextarea
                  label="Message"
                  required
                  placeholder="Share relevant scholarship names, institution details, or questions..."
                  error={errors.message?.message}
                  {...register('message')}
                />

                <Button type="submit" variant="primary" size="lg">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Direct Channels</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Student Support Desk</p>
                  <p className="font-medium text-slate-900">support@scholarpath.edu</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Foundation & University Partnerships</p>
                  <p className="font-medium text-slate-900">partners@scholarpath.edu</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Editorial Office</p>
                  <p className="font-medium text-slate-900">
                    220 Congress Ave, Suite 410, Boston, MA 02110
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-800">Typical Response Times</p>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Student questions and deadline corrections are reviewed Monday through Friday between 9:00 AM and 6:00 PM EST.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
