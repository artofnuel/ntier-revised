'use client';

import StaggerChildren from '@/components/motion/StaggerChildren';
import SlideUp from '@/components/motion/SlideUp';

const CAPABILITIES = [
  { name: 'Data & AI Innovation', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )},
  { name: 'Healthcare Innovation', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  )},
  { name: 'Life Sciences', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 01-.586 1.414l-5 5c-.126.126-.255.244-.388.353m-1.42 1.42a1 1 0 001.414 1.414l5-5c.126-.126.244-.255.353-.388m-1.42-1.42a1 1 0 011.414-1.414" />
    </svg>
  )},
  { name: 'Public Health Systems', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  )},
  { name: 'Bioinformatics', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )},
  { name: 'Global Development Research', icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  )},
];

export default function Capabilities() {
  return (
    <section className="bg-cream-100 py-20 border-y border-cream-200">
      <div className="container-custom">
        <SlideUp>
          <h2 className="text-xs uppercase tracking-widest font-bold text-accent mb-12">Expertise Areas</h2>
        </SlideUp>
        
        <StaggerChildren staggerDelay={0.1}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CAPABILITIES.map((cap) => (
              <div 
                key={cap.name} 
                className="bg-cream-50 p-8 border border-cream-200 hover:border-accent/20 hover:shadow-sm transition-all duration-300 group"
              >
                <div className="text-accent/60 group-hover:text-accent transition-colors mb-4">
                  {cap.icon}
                </div>
                <h3 className="font-display text-lg font-medium text-cream-900 leading-tight">
                  {cap.name}
                </h3>
              </div>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </section>
  );
}
