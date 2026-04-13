import { createAdminClient } from '@/lib/supabase/server';
import InsightForm from '@/components/forms/admin/InsightForm';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Edit Insight — n-Tier Admin',
};

export default async function EditInsightPage({ params }) {
  const { id } = params;
  const supabase = createAdminClient();

  const { data: insight } = await supabase
    .from('insights')
    .select('*')
    .eq('id', id)
    .single();

  if (!insight) notFound();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-display-md font-display mb-1">Edit Insight</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">{insight.title}</p>
      </header>
      
      <InsightForm initialData={insight} insightId={id} />
    </div>
  );
}
