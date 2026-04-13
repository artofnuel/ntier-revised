import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import StaggerChildren from '@/components/motion/StaggerChildren';
import InsightCard from '@/components/cards/InsightCard';

export const metadata = {
  title: 'Insights',
  description: 'Technical notes and strategic perspectives on the intersection of healthcare, technology, and research.',
};

export default async function InsightsPage() {
  const supabase = createClient();
  
  const { data: insights } = await supabase
    .from('insights')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen bg-cream-50">
        <div className="container-custom">
          <header className="max-w-3xl mb-16">
            <SlideUp>
              <h1 className="text-display-lg font-display mb-6">Insights</h1>
              <p className="text-lg text-cream-800/70 font-sans leading-relaxed">
                Observations and analysis from our work in healthcare, life sciences, and data innovation. 
                Brief perspectives on technology and strategy.
              </p>
            </SlideUp>
          </header>

          <div className="max-w-4xl">
            {insights && insights.length > 0 ? (
              <StaggerChildren staggerDelay={0.08}>
                <div className="flex flex-col">
                  {insights.map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                </div>
              </StaggerChildren>
            ) : (
              <div className="py-24 text-center border-t border-cream-200">
                <p className="text-cream-800/40 italic">New insights are in preparation. Please check back soon.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
