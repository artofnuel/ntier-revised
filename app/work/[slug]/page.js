import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import Badge from '@/components/ui/Badge';
import Image from 'next/image';

export const revalidate = 60;

export async function generateStaticParams() {
  const supabase = createClient();
  const { data: projects } = await supabase.from('projects').select('slug');
  return projects?.map((project) => ({ slug: project.slug })) || [];
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = params;
  const supabase = createClient();

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!project) {
    notFound();
  }

  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 bg-cream-50 min-h-screen">
        <div className="container-custom">
          <SlideUp>
            <div className="mb-8">
              <Badge variant="accent" className="mb-4">{project.domain}</Badge>
              <h1 className="text-display-lg font-display mb-6 tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="text-xl text-cream-800/80 font-sans leading-relaxed max-w-3xl">
                {project.summary}
              </p>
            </div>
          </SlideUp>

          {project.cover_image_url && (
            <SlideUp delay={0.1}>
              <div className="relative aspect-[21/9] w-full mb-20 overflow-hidden border border-cream-200">
                <Image
                  src={project.cover_image_url}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </SlideUp>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 prose prose-cream prose-lg max-w-none">
              <SlideUp delay={0.2}>
                <div className="space-y-8 font-sans text-cream-800/90 leading-relaxed whitespace-pre-wrap">
                  {project.description}
                </div>
              </SlideUp>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
              <SlideUp delay={0.3}>
                <div className="bg-cream-100 p-8 border border-cream-200">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-6">Practice Area</h4>
                  <p className="font-display text-xl text-accent mb-8 leading-tight">{project.domain}</p>
                  <hr className="border-cream-200 mb-8" />
                  <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-6">Outcome</h4>
                  <p className="text-sm text-cream-800/70 leading-relaxed">{project.summary}</p>
                </div>
              </SlideUp>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}
