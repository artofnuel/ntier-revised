import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import StaggerChildren from '@/components/motion/StaggerChildren';
import ProjectCard from '@/components/cards/ProjectCard';

export const metadata = {
  title: 'Work',
  description: 'Case studies and outcomes from our independent consulting practice in healthcare, life sciences, and data/AI.',
};

export default async function WorkPage() {
  const supabase = createClient();
  
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'published')
    .order('display_order', { ascending: true });

  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen bg-cream-50">
        <div className="container-custom">
          <header className="max-w-3xl mb-16">
            <SlideUp>
              <h1 className="text-display-lg font-display mb-6">Our Work</h1>
              <p className="text-lg text-cream-800/70 font-sans leading-relaxed">
                We focus on high-stakes problems where technical precision meets real-world application. 
                Below are selected case studies demonstrating our approach across our core practice areas.
              </p>
            </SlideUp>
          </header>

          {projects && projects.length > 0 ? (
            <StaggerChildren staggerDelay={0.08}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </StaggerChildren>
          ) : (
            <div className="py-24 text-center border-t border-cream-200">
              <p className="text-cream-800/40 italic">Portfolio documentation is currently being updated. Please check back soon.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
