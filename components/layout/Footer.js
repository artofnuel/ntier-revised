import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cream-100 py-20 border-t border-cream-200">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight text-cream-900 mb-6 block">
              n-Tier Technology Group
            </Link>
            <p className="text-cream-800/80 max-w-sm text-sm leading-relaxed mb-8">
              Independent expertise for healthcare, life sciences, and data innovation. 
              Built on domain knowledge and a bias toward impact.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Work', 'Insights', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-cream-800 hover:text-accent transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-6">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:admin@ntiertechnology.com" className="text-sm text-cream-800 hover:text-accent transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-cream-800 hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream-200/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] uppercase tracking-widest text-cream-800/60 font-medium">
            &copy; {currentYear} n-Tier Technology Group LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-[11px] uppercase tracking-widest text-cream-800/60 font-medium hover:text-accent transition-colors">Privacy</Link>
            <Link href="/terms" className="text-[11px] uppercase tracking-widest text-cream-800/60 font-medium hover:text-accent transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
