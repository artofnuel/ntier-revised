'use client';

import Link from 'next/link';
import ProjectCard from '@/components/cards/ProjectCard';
import SlideUp from '@/components/motion/SlideUp';
import StaggerChildren from '@/components/motion/StaggerChildren';
import Button from '@/components/ui/Button';

export default function SelectedWork({ projects = [] }) {
  return (
    <section className="py-24 bg-cream-50">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <SlideUp>
            <h2 className="text-display-lg font-display">Selected Work</h2>
          </SlideUp>
          <SlideUp delay={0.1}>
            <Link href="/work">
              <Button variant="ghost" className="p-0 border-b border-accent rounded-none hover:bg-transparent hover:text-accent">
                View all work <span>→</span>
              </Button>
            </Link>
          </SlideUp>
        </div>

        {projects.length > 0 ? (
          <StaggerChildren staggerDelay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </StaggerChildren>
        ) : (
          <div className="py-20 text-center border border-dashed border-cream-200 rounded-lg">
            <p className="text-cream-800/50 font-sans italic">Case studies are being prepared.</p>
          </div>
        )}
      </div>
    </section>
  );
}
