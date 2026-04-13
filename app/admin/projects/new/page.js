import ProjectForm from '@/components/forms/admin/ProjectForm';

export const metadata = {
  title: 'New Project — n-Tier Admin',
};

export default function NewProjectPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-display-md font-display mb-1">New Project</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Create a new case study</p>
      </header>
      
      <ProjectForm />
    </div>
  );
}
