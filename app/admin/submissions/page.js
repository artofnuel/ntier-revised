import { createAdminClient } from '@/lib/supabase/server';
import SlideUp from '@/components/motion/SlideUp';
import { formatDate } from '@/lib/utils';

export const metadata = {
  title: 'Submissions — n-Tier Admin',
};

export default async function AdminSubmissionsPage() {
  const supabase = createAdminClient();
  
  const { data: submissions } = await supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-display-md font-display mb-1">Contact Submissions</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Inbound inquiries</p>
      </header>

      <SlideUp>
        <div className="bg-white border border-cream-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-cream-50 border-b border-cream-200">
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Contact</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Source</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Date</th>
                  <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-cream-900">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {submissions && submissions.length > 0 ? (
                  submissions.map((sub) => (
                    <tr key={sub.id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-6 py-6">
                        <div className="font-medium text-cream-900">{sub.name}</div>
                        <div className="text-xs text-cream-800/40">{sub.email}</div>
                      </td>
                      <td className="px-6 py-6 font-medium text-sm text-cream-800">
                        {sub.organization || '—'}
                      </td>
                      <td className="px-6 py-6 text-xs text-cream-800/60 whitespace-nowrap">
                        {formatDate(sub.created_at, 'MMM d, yyyy HH:mm')}
                      </td>
                      <td className="px-6 py-6">
                        <p className="text-sm text-cream-800/70 line-clamp-2 max-w-md">
                          {sub.message}
                        </p>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-cream-800/40 italic">
                      No submissions yet.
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
