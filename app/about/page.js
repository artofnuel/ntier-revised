import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import StaggerChildren from '@/components/motion/StaggerChildren';

export const metadata = {
  title: 'About',
  description: 'n-Tier is a boutique independent technology consultancy focused on healthcare, life sciences, and data/AI.',
};

const CONTRIBUTIONS = [
  {
    title: 'Evidence-based strategy',
    desc: 'Aligning technological solutions with clinical research and healthcare delivery goals.'
  },
  {
    title: 'Advanced analytics',
    desc: 'Integrating AI and machine learning into existing workflows to drive meaningful outcomes.'
  },
  {
    title: 'Interdisciplinary research',
    desc: 'Bridges the gap between complex life sciences theory and technical execution.'
  },
  {
    title: 'Infrastructure modernization',
    desc: 'Building resilient, scalable public health systems for the modern regulatory landscape.'
  }
];

export default function AboutPage() {
  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 bg-cream-50">
        <div className="container-custom">
          <header className="max-w-4xl mb-24">
            <SlideUp>
              <h1 className="text-display-lg font-display mb-10 leading-tight">
                Independent expertise.<br />
                <span className="text-accent">Real-world outcomes.</span>
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-8">
                  <p className="text-xl text-cream-800 font-sans leading-relaxed">
                    n-Tier is a boutique technology consultancy built on deep domain expertise. 
                    We partner with organizations operating on consequential problems where 
                    precision and clarity are the primary drivers of success.
                  </p>
                </div>
              </div>
            </SlideUp>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-20 py-16 border-t border-cream-200">
            <div className="lg:col-span-5">
              <SlideUp>
                <h2 className="text-display-md font-display mb-6">Our Practice</h2>
                <p className="text-cream-800/80 leading-relaxed mb-6">
                  Founded as an independent collaborative practice, n-Tier prioritizes impact 
                  over corporate scale. We operate with a bias toward action and a focus on 
                  the high-stakes intersections of healthcare and data innovation.
                </p>
                <p className="text-cream-800/80 leading-relaxed">
                  Whether building distributed research networks or modernizing public health infrastructure, 
                  our work is grounded in technical rigor and informed by the operational 
                  realities of our clients.
                </p>
              </SlideUp>
            </div>

            <div className="lg:col-span-7">
              <StaggerChildren initialDelay={0.3}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                  {CONTRIBUTIONS.map((item, i) => (
                    <div key={i} className="group">
                      <span className="font-mono text-xs text-accent font-bold mb-4 block underline underline-offset-8">0{i + 1}</span>
                      <h4 className="font-display text-xl text-cream-900 mb-4 leading-tight group-hover:text-accent transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-cream-800/70 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </StaggerChildren>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
