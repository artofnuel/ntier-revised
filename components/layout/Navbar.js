'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { name: 'Work', href: '/work' },
  { name: 'Insights', href: '/insights' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { isNavOpen, toggleNav, setNavOpen } = useUIStore();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close nav on route change
  useEffect(() => {
    setNavOpen(false);
  }, [pathname, setNavOpen]);

  return (
    <header 
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-cream-50/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container-custom flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2">
          <span className="font-display text-2xl font-bold tracking-tight text-cream-900">
            n-Tier<span className="text-accent group-hover:text-accent-light transition-colors">.</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                'text-sm font-medium tracking-tight transition-colors hover:text-accent',
                pathname === link.href ? 'text-accent' : 'text-cream-800'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={toggleNav}
          className="md:hidden p-2 text-cream-900 focus:outline-none"
          aria-label="Toggle Navigation"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <motion.span 
              animate={isNavOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current block" 
            />
            <motion.span 
              animate={isNavOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-full h-0.5 bg-current block" 
            />
            <motion.span 
              animate={isNavOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-full h-0.5 bg-current block" 
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[72px] bg-cream-50 z-40 md:hidden flex flex-col items-center justify-center gap-8 px-6"
          >
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  'text-3xl font-display font-medium tracking-tight hover:text-accent transition-colors',
                  pathname === link.href ? 'text-accent' : 'text-cream-900'
                )}
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
