'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Button from '@/components/ui/Button';
import { slugify, DOMAINS } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const projectSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  domain: z.string().min(1, 'Domain is required'),
  summary: z.string().min(10, 'Summary must be at least 10 chars').max(160, 'Summary max 160 chars'),
  description: z.string().optional(),
  status: z.enum(['published', 'draft']),
  featured: z.boolean().default(false),
  cover_image_url: z.string().optional(),
  display_order: z.number().int().default(0),
});

export default function ProjectForm({ initialData, projectId }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: initialData || {
      status: 'draft',
      featured: false,
      display_order: 0,
      domain: DOMAINS[0],
    },
  });

  const title = watch('title');
  const description = watch('description');

  // Auto-slug generation
  useEffect(() => {
    if (title && !projectId) {
      setValue('slug', slugify(title));
    }
  }, [title, setValue, projectId]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const url = projectId 
        ? `/api/admin/projects/${projectId}` 
        : '/api/admin/projects';
      
      const response = await fetch(url, {
        method: projectId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to save');

      router.push('/admin/projects');
      router.refresh();
    } catch (err) {
      console.error(err);
      alert('Error saving project');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 border border-cream-200 space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-bold text-cream-900 border-b border-cream-100 pb-4">Content</h3>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Project Title</label>
              <input
                {...register('title')}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-lg font-display focus:outline-none focus:border-accent"
                placeholder="e.g. Careinformatics Integration"
              />
              {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Summary (Card Text)</label>
              <textarea
                {...register('summary')}
                rows={2}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent resize-none font-sans"
                placeholder="One-line outcome description..."
              />
              <div className="flex justify-between">
                {errors.summary && <p className="text-xs text-red-500">{errors.summary.message}</p>}
                <p className="text-[10px] text-cream-800/40 font-mono ml-auto">
                  {(watch('summary') || '').length}/160
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Detailed Description (Markdown)</label>
                <button 
                  type="button"
                  onClick={() => setShowPreview(!showPreview)}
                  className="text-[10px] uppercase tracking-widest font-bold text-accent px-2 py-1 bg-accent/5"
                >
                  {showPreview ? 'Edit' : 'Preview'}
                </button>
              </div>
              
              {showPreview ? (
                <div className="min-h-[400px] bg-cream-50 border border-cream-200 p-6 prose prose-cream max-w-none whitespace-pre-wrap font-sans">
                  {description || <span className="text-cream-800/20 italic">No content to preview</span>}
                </div>
              ) : (
                <textarea
                  {...register('description')}
                  rows={20}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm font-mono focus:outline-none focus:border-accent resize-none"
                  placeholder="# Case Study Detail..."
                />
              )}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-white p-8 border border-cream-200 space-y-6 sticky top-8">
            <h3 className="text-xs uppercase tracking-widest font-bold text-cream-900 border-b border-cream-100 pb-4">Settings</h3>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Slug</label>
              <input
                {...register('slug')}
                className="w-full bg-cream-100 border border-cream-200 px-4 py-2 text-xs font-mono focus:outline-none focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Domain / Practice Area</label>
              <select
                {...register('domain')}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-2 text-sm focus:outline-none focus:border-accent"
              >
                {DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="space-y-4 pt-4 border-t border-cream-100">
              <div className="flex items-center justify-between">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900">Featured</label>
                <input type="checkbox" {...register('featured')} className="w-4 h-4 accent-accent" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Status</label>
                <div className="flex gap-4">
                  {['draft', 'published'].map(s => (
                    <label key={s} className="flex items-center gap-2 text-xs font-medium capitalize cursor-pointer">
                      <input type="radio" value={s} {...register('status')} className="accent-accent" />
                      {s}
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Display Order</label>
                <input
                  type="number"
                  {...register('display_order', { valueAsNumber: true })}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-2 text-sm focus:outline-none focus:border-accent"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 mt-8"
            >
              {isSubmitting ? 'Saving...' : projectId ? 'Update Project' : 'Create Project'}
            </Button>
          </section>
        </div>
      </div>
    </form>
  );
}
