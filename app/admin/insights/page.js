import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Edit2, Trash2, ExternalLink } from 'lucide-react';
import Button from '@/components/ui/Button';
import SlideUp from '@/components/motion/SlideUp';
import Badge from '@/components/ui/Badge';
import StatusPill from '@/components/ui/StatusPill';
import { formatDate } from '@/lib/utils';

export const metadata = {
  title: 'Manage Insights — n-Tier Admin',
};

export default async function AdminInsightsPage() {
  const supabase = createClient();
  
  const { data: insights } = await supabase
    .from('insights')
    .select('*')
    .order('published_at', { ascending: false });

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-display-md font-display mb-1">Insights</h1>
          <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Thought leadership & news</p>
        </div>
        <Link href="/admin/insights/new">
          <Button className="rounded-none">
            <Plus size={18} className="mr-2" />
            New Insight
          </Button>
        </Link>
      </header>

      <SlideUp>
        <div className="bg-white border border-cream-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-cream-50 border-b border-cream-200">
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Post</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Category</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Status</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Published</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {insights && insights.length > 0 ? (
                  insights.map((insight) => (
                    <tr key={insight.id} className="hover:bg-cream-50 transition-colors group">
                      <td className="px-6 py-6 font-medium text-cream-900">
                        {insight.title}
                        <div className="text-xs text-cream-800/40 font-mono mt-1">{insight.slug}</div>
                      </td>
                      <td className="px-6 py-6">
                        <Badge variant="default">{insight.category}</Badge>
                      </td>
                      <td className="px-6 py-6">
                        <StatusPill status={insight.status} />
                      </td>
                      <td className="px-6 py-6 text-xs text-cream-800/60 font-mono">
                        {insight.published_at ? formatDate(insight.published_at) : '—'}
                      </td>
                      <td className="px-6 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/insights/${insight.slug}`} 
                            target="_blank"
                            className="p-2 text-cream-800/40 hover:text-accent transition-colors"
                          >
                            <ExternalLink size={16} />
                          </Link>
                          <Link 
                            href={`/admin/insights/${insight.id}`}
                            className="p-2 text-cream-800/40 hover:text-accent transition-colors"
                          >
                            <Edit2 size={16} />
                          </Link>
                          <button className="p-2 text-cream-800/40 hover:text-red-600 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-cream-800/40 italic">
                      No insights found. Share your thoughts.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </SlideUp>
    </div>
  );
}
