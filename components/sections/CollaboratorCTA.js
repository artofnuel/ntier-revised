'use client';

import Link from 'next/link';
import SlideUp from '@/components/motion/SlideUp';
import Button from '@/components/ui/Button';

export default function CollaboratorCTA() {
  return (
    <section className="py-24 bg-cream-200 border-t border-cream-100">
      <div className="container-custom text-center max-w-3xl mx-auto">
        <SlideUp>
          <h2 className="text-display-lg font-display mb-8">Work with us</h2>
          <p className="text-lg text-cream-800/80 mb-12 leading-relaxed">
            We partner with organizations and independent experts working on consequential problems. 
            If you're operating in healthcare, life sciences, public health, or data/AI — let's talk.
          </p>
          <Link href="/contact">
            <Button variant="primary" size="lg" className="rounded-none">
              Get in touch
              <span className="ml-2">→</span>
            </Button>
          </Link>
        </SlideUp>
      </div>
    </section>
  );
}
