'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import SlideUp from '@/components/motion/SlideUp';
import FadeIn from '@/components/motion/FadeIn';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden bg-cream-50 pt-20">
      {/* Topographic Background Pattern */}
      <div className="absolute bottom-0 right-0 w-full h-full opacity-[0.12] pointer-events-none">
        <svg
          viewBox="0 0 1000 1000"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 right-0 w-[80%] h-auto transform translate-x-1/4 translate-y-1/4"
        >
          <path
            d="M0,500 Q250,450 500,500 T1000,500"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-accent"
          />
          <path
            d="M0,520 Q250,470 500,520 T1000,520"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-accent"
          />
          <path
            d="M0,480 Q250,430 500,480 T1000,480"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-accent"
          />
          {/* More paths can be added for a more complex pattern */}
          <path d="M100,200 Q300,100 500,200 T900,200" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-accent" />
          <path d="M100,220 Q300,120 500,220 T900,220" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-accent" />
          <path d="M50,800 Q350,700 650,800 T950,800" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-accent" />
        </svg>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          <SlideUp duration={0.8}>
            <h1 className="text-display-xl font-display mb-8">
              Independent expertise.<br />
              <span className="text-accent">Real-world outcomes.</span>
            </h1>
          </SlideUp>

          <SlideUp delay={0.2} duration={0.8}>
            <p className="text-lg md:text-xl text-cream-800/70 font-sans leading-relaxed max-w-2xl mb-12">
              n-Tier is a collaborative practice delivering technology and research solutions 
              across healthcare, life sciences, and data/AI — built on deep domain knowledge 
              and a bias toward impact.
            </p>
          </SlideUp>

          <FadeIn delay={0.4}>
            <Link href="/work">
              <Button size="lg" className="rounded-none group shadow-lg shadow-accent/5">
                Explore Our Work
                <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </Button>
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
