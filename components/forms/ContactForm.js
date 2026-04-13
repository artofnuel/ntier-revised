'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  organization: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Something went wrong. Please try again later.');
      }

      setIsSuccess(true);
      reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-accent/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-accent text-3xl">✓</span>
        </div>
        <h3 className="font-display text-2xl text-cream-900 mb-4">Message sent</h3>
        <p className="text-cream-800/70 mb-8">
          Thank you for reaching out. We will review your message and get back to you shortly.
        </p>
        <Button variant="outline" onClick={() => setIsSuccess(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-xs uppercase tracking-widest font-bold text-cream-900">Name</label>
          <input
            id="name"
            {...register('name')}
            className={cn(
              "w-full bg-cream-50 border px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors",
              errors.name ? "border-red-500" : "border-cream-200"
            )}
            placeholder="Your name"
          />
          {errors.name && <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight">{errors.name.message}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-xs uppercase tracking-widest font-bold text-cream-900">Email</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={cn(
              "w-full bg-cream-50 border px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors",
              errors.email ? "border-red-500" : "border-cream-200"
            )}
            placeholder="email@example.com"
          />
          {errors.email && <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="organization" className="text-xs uppercase tracking-widest font-bold text-cream-900">Organization (Optional)</label>
        <input
          id="organization"
          {...register('organization')}
          className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
          placeholder="Company or institution"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-xs uppercase tracking-widest font-bold text-cream-900">Message</label>
        <textarea
          id="message"
          rows={5}
          {...register('message')}
          className={cn(
            "w-full bg-cream-50 border px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors resize-none",
            errors.message ? "border-red-500" : "border-cream-200"
          )}
          placeholder="How can we help?"
        />
        {errors.message && <p className="text-[10px] text-red-500 font-bold uppercase tracking-tight">{errors.message.message}</p>}
      </div>

      {error && <p className="text-sm text-red-500 italic mt-4">{error}</p>}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-none py-4"
      >
        {isSubmitting ? 'Sending...' : 'Send Message →'}
      </Button>
    </form>
  );
}
