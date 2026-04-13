'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Button from '@/components/ui/Button';
import { slugify } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const insightSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  category: z.string().min(1, 'Category is required'),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 chars').max(220, 'Excerpt max 220 chars'),
  body: z.string().min(1, 'Body content is required'),
  status: z.enum(['published', 'draft']),
  cover_image_url: z.string().optional(),
  published_at: z.string().optional(),
});

export default function InsightForm({ initialData, insightId }) {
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
    resolver: zodResolver(insightSchema),
    defaultValues: initialData || {
      status: 'draft',
      category: 'Data & AI',
    },
  });

  const title = watch('title');
  const body = watch('body');

  useEffect(() => {
    if (title && !insightId) {
      setValue('slug', slugify(title));
    }
  }, [title, setValue, insightId]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const url = insightId 
        ? `/api/admin/insights/${insightId}` 
        : '/api/admin/insights';
      
      const response = await fetch(url, {
        method: insightId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to save');

      router.push('/admin/insights');
      router.refresh();
    } catch (err) {
      console.error(err);
      alert('Error saving insight');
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
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Insight Title</label>
              <input
                {...register('title')}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-lg font-display focus:outline-none focus:border-accent"
                placeholder="e.g. The Future of Healthcare AI"
              />
              {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Excerpt (Short Summary)</label>
              <textarea
                {...register('excerpt')}
                rows={3}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent resize-none font-sans"
                placeholder="A brief overview of the insight..."
              />
              <div className="flex justify-between">
                {errors.excerpt && <p className="text-xs text-red-500">{errors.excerpt.message}</p>}
                <p className="text-[10px] text-cream-800/40 font-mono ml-auto">
                  {(watch('excerpt') || '').length}/220
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Body Content (Markdown)</label>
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
                  {body || <span className="text-cream-800/20 italic">No content to preview</span>}
                </div>
              ) : (
                <textarea
                  {...register('body')}
                  rows={20}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm font-mono focus:outline-none focus:border-accent resize-none"
                  placeholder="# Full Post Body..."
                />
              )}
              {errors.body && <p className="text-xs text-red-500">{errors.body.message}</p>}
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
              {errors.slug && <p className="text-xs text-red-500">{errors.slug.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Category</label>
              <input
                {...register('category')}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-2 text-sm focus:outline-none focus:border-accent"
                placeholder="e.g. Life Sciences"
              />
              {errors.category && <p className="text-xs text-red-500">{errors.category.message}</p>}
            </div>

            <div className="space-y-4 pt-4 border-t border-cream-100">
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
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Publish Date (Optional)</label>
                <input
                  type="date"
                  {...register('published_at')}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-2 text-xs focus:outline-none focus:border-accent"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 mt-8"
            >
              {isSubmitting ? 'Saving...' : insightId ? 'Update Insight' : 'Create Insight'}
            </Button>
          </section>
        </div>
      </div>
    </form>
  );
}
