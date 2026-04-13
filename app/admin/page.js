import { createAdminClient } from '@/lib/supabase/server';
import { Briefcase, FileText, MessageSquare, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import SlideUp from '@/components/motion/SlideUp';

export default async function AdminDashboard() {
  const supabase = createAdminClient();

  // Fetch counts
  const { count: projectCount } = await supabase.from('projects').select('*', { count: 'exact', head: true });
  const { count: insightCount } = await supabase.from('insights').select('*', { count: 'exact', head: true });
  const { count: submissionCount } = await supabase.from('contact_submissions').select('*', { count: 'exact', head: true });

  const stats = [
    { title: 'Projects', value: projectCount || 0, icon: Briefcase, color: 'text-blue-600', href: '/admin/projects' },
    { title: 'Insights', value: insightCount || 0, icon: FileText, color: 'text-indigo-600', href: '/admin/insights' },
    { title: 'Submissions', value: submissionCount || 0, icon: MessageSquare, color: 'text-emerald-600', href: '/admin/submissions' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-display-md font-display mb-2">Dashboard Overview</h1>
        <p className="text-sm text-cream-800/60 font-medium uppercase tracking-widest">Management Console</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <SlideUp key={stat.title} delay={i * 0.1}>
              <Link 
                href={stat.href}
                className="bg-white p-8 border border-cream-200 block hover:shadow-lg hover:shadow-cream-800/5 transition-all group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={cn("p-3 bg-cream-50 rounded-lg group-hover:scale-110 transition-transform", stat.color)}>
                    <Icon size={24} />
                  </div>
                  <TrendingUp size={16} className="text-cream-800/20" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest font-bold text-cream-800/40 mb-1">{stat.title}</h3>
                  <p className="font-display text-4xl text-cream-900">{stat.value}</p>
                </div>
              </Link>
            </SlideUp>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity or Quick Links can go here */}
        <section className="bg-white border border-cream-200 p-8">
          <h2 className="font-display text-xl mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/admin/projects/new" className="p-4 bg-cream-50 border border-cream-100 text-sm font-medium hover:bg-accent hover:text-white transition-colors text-center">
              + New Project
            </Link>
            <Link href="/admin/insights/new" className="p-4 bg-cream-50 border border-cream-100 text-sm font-medium hover:bg-accent hover:text-white transition-colors text-center">
              + New Insight
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
