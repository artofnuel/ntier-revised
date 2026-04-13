import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/motion/PageTransition';
import SlideUp from '@/components/motion/SlideUp';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

export const revalidate = 60;

export async function generateStaticParams() {
  const supabase = createClient();
  const { data: insights } = await supabase.from('insights').select('slug');
  return insights?.map((insight) => ({ slug: insight.slug })) || [];
}

export default async function InsightDetailPage({ params }) {
  const { slug } = params;
  const supabase = createClient();

  const { data: insight } = await supabase
    .from('insights')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!insight) {
    notFound();
  }

  return (
    <PageTransition>
      <Navbar />
      <main className="pt-32 pb-24 bg-cream-50 min-h-screen">
        <article className="container-custom max-w-4xl mx-auto">
          <SlideUp>
            <div className="mb-12 text-center">
              <Link href="/insights" className="text-xs uppercase tracking-widest font-bold text-accent hover:text-accent-light transition-colors mb-8 inline-block">
                ← Back to Insights
              </Link>
              <div className="flex items-center justify-center gap-4 mb-6">
                <Badge variant="default">{insight.category}</Badge>
                <span className="text-[10px] uppercase tracking-widest font-bold text-cream-800/40">
                  {formatDate(insight.published_at)}
                </span>
              </div>
              <h1 className="text-display-lg font-display mb-6 tracking-tight leading-tight">
                {insight.title}
              </h1>
              <p className="text-xl text-cream-800/80 font-sans leading-relaxed italic max-w-2xl mx-auto">
                {insight.excerpt}
              </p>
            </div>
          </SlideUp>

          <hr className="border-cream-200 mb-16" />

          <SlideUp delay={0.2}>
            <div className="prose prose-cream prose-lg max-w-none font-sans text-cream-800/90 leading-relaxed whitespace-pre-wrap">
              {insight.body}
            </div>
          </SlideUp>

          <footer className="mt-20 pt-10 border-t border-cream-200">
            <SlideUp>
              <div className="bg-cream-100 p-8 text-center">
                <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-4">Practice Focus</h4>
                <p className="font-display text-xl text-accent leading-tight">{insight.category}</p>
              </div>
            </SlideUp>
          </footer>
        </article>
      </main>
      <Footer />
    </PageTransition>
  );
}
