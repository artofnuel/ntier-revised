'use client';

import Link from 'next/link';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  const { title, slug, domain, summary, cover_image_url } = project;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group bg-cream-50 border border-cream-200 overflow-hidden flex flex-col h-full"
    >
      <Link href={`/work/${slug}`} className="relative h-64 overflow-hidden block">
        {cover_image_url ? (
          <Image
            src={cover_image_url}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-cream-200 flex items-center justify-center text-cream-800/20 font-display text-4xl">
            n-Tier
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="accent">{domain}</Badge>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="font-display text-2xl font-medium text-cream-900 mb-3 leading-tight group-hover:text-accent transition-colors">
          <Link href={`/work/${slug}`}>{title}</Link>
        </h3>
        <p className="text-sm text-cream-800/70 leading-relaxed mb-6 flex-grow">
          {summary}
        </p>
        <Link 
          href={`/work/${slug}`}
          className="text-xs uppercase tracking-widest font-bold text-cream-900 group-hover:text-accent flex items-center gap-2 transition-colors"
        >
          View Case Study <span>→</span>
        </Link>
      </div>
    </motion.div>
  );
}
