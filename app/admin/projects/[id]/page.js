import { createAdminClient } from '@/lib/supabase/server';
import ProjectForm from '@/components/forms/admin/ProjectForm';
import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Edit Project — n-Tier Admin',
};

export default async function EditProjectPage({ params }) {
  const { id } = params;
  const supabase = createAdminClient();

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single();

  if (!project) notFound();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-display-md font-display mb-1">Edit Project</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">{project.title}</p>
      </header>
      
      <ProjectForm initialData={project} projectId={id} />
    </div>
  );
}
