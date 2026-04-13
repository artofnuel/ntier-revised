'use client';

import SlideUp from '@/components/motion/SlideUp';
import StaggerChildren from '@/components/motion/StaggerChildren';

const CONTRIBUTIONS = [
  'Evidence-based strategy for healthcare delivery',
  'Advanced analytics and AI integration',
  'Interdisciplinary research in life sciences',
  'Public health infrastructure modernization',
];

export default function AboutStrip() {
  return (
    <section className="py-24 bg-cream-50 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <SlideUp>
              <h2 className="text-display-md font-display mb-8 leading-tight">
                Building bridges between complex theory and real-world impact.
              </h2>
              <p className="text-lg text-cream-800/80 font-sans leading-relaxed">
                n-Tier works at the intersection of domain expertise and technical execution. 
                We partner with organizations to solve consequential problems in healthcare, 
                life sciences, and data science through a focused, independent lens.
              </p>
            </SlideUp>
          </div>

          <div className="lg:col-span-5">
            <StaggerChildren initialDelay={0.2}>
              <ul className="space-y-6">
                {CONTRIBUTIONS.map((item, i) => (
                  <li key={i} className="flex gap-4 items-start group">
                    <span className="font-mono text-xs text-accent mt-1.5 font-bold">0{i + 1}</span>
                    <span className="text-cream-900 font-sans font-medium group-hover:text-accent transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </StaggerChildren>
          </div>
        </div>
      </div>
    </section>
  );
}
