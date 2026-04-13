import { createAdminClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Edit2, Trash2, ExternalLink } from 'lucide-react';
import Button from '@/components/ui/Button';
import SlideUp from '@/components/motion/SlideUp';
import Badge from '@/components/ui/Badge';
import StatusPill from '@/components/ui/StatusPill';

export const metadata = {
  title: 'Manage Projects — n-Tier Admin',
};

export default async function AdminProjectsPage() {
  const supabase = createAdminClient();
  
  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-display-md font-display mb-1">Projects</h1>
          <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Manage your portfolio</p>
        </div>
        <Link href="/admin/projects/new">
          <Button className="rounded-none">
            <Plus size={18} className="mr-2" />
            New Project
          </Button>
        </Link>
      </header>

      <SlideUp>
        <div className="bg-white border border-cream-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-cream-50 border-b border-cream-200">
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Project</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Domain</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Status</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Featured</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {projects && projects.length > 0 ? (
                  projects.map((project) => (
                    <tr key={project.id} className="hover:bg-cream-50 transition-colors group">
                      <td className="px-6 py-6">
                        <div className="font-medium text-cream-900">{project.title}</div>
                        <div className="text-xs text-cream-800/40 font-mono mt-1">{project.slug}</div>
                      </td>
                      <td className="px-6 py-6">
                        <Badge variant="accent">{project.domain}</Badge>
                      </td>
                      <td className="px-6 py-6">
                        <StatusPill status={project.status} />
                      </td>
                      <td className="px-6 py-6 font-mono text-xs">
                        {project.featured ? (
                          <span className="text-emerald-600 font-bold">YES</span>
                        ) : (
                          <span className="text-cream-800/20">—</span>
                        )}
                      </td>
                      <td className="px-6 py-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/work/${project.slug}`} 
                            target="_blank"
                            className="p-2 text-cream-800/40 hover:text-accent transition-colors"
                            title="View Public Link"
                          >
                            <ExternalLink size={16} />
                          </Link>
                          <Link 
                            href={`/admin/projects/${project.id}`}
                            className="p-2 text-cream-800/40 hover:text-accent transition-colors"
                            title="Edit Project"
                          >
                            <Edit2 size={16} />
                          </Link>
                          <button 
                            className="p-2 text-cream-800/40 hover:text-red-600 transition-colors"
                            title="Delete Project"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-cream-800/40 italic">
                      No projects found. Create your first case study.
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
