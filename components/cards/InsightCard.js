'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

export default function InsightCard({ insight }) {
  const { title, slug, excerpt, category, published_at, cover_image_url } = insight;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group flex flex-col h-full bg-cream-50 border-b border-cream-200 py-10"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
        <div className="flex flex-col gap-3">
          <Badge variant="default" className="w-fit">{category}</Badge>
          <h3 className="font-display text-2xl font-medium text-cream-900 group-hover:text-accent transition-colors">
            <Link href={`/insights/${slug}`}>{title}</Link>
          </h3>
        </div>
        <span className="text-[10px] uppercase tracking-widest font-bold text-cream-800/40 whitespace-nowrap pt-1.5">
          {formatDate(published_at)}
        </span>
      </div>
      
      <p className="text-sm text-cream-800/70 leading-relaxed max-w-2xl mb-8 flex-grow">
        {excerpt}
      </p>

      <Link 
        href={`/insights/${slug}`}
        className="text-xs uppercase tracking-widest font-bold text-cream-900 group-hover:text-accent flex items-center gap-2 transition-colors"
      >
        Read Article <span>→</span>
      </Link>
    </motion.div>
  );
}
