import { createClient } from '@/lib/supabase/server';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Capabilities from '@/components/sections/Capabilities';
import SelectedWork from '@/components/sections/SelectedWork';
import AboutStrip from '@/components/sections/AboutStrip';
import CollaboratorCTA from '@/components/sections/CollaboratorCTA';
import PageTransition from '@/components/motion/PageTransition';

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const supabase = createClient();
  
  // Fetch featured projects
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('display_order', { ascending: true })
    .limit(6);

  return (
    <PageTransition>
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <SelectedWork projects={projects || []} />
        <AboutStrip />
        <CollaboratorCTA />
      </main>
      <Footer />
    </PageTransition>
  );
}
