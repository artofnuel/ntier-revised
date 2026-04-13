import InsightForm from '@/components/forms/admin/InsightForm';

export const metadata = {
  title: 'New Insight — n-Tier Admin',
};

export default function NewInsightPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-display-md font-display mb-1">New Insight</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Share the firm's expertise</p>
      </header>
      
      <InsightForm />
    </div>
  );
}
