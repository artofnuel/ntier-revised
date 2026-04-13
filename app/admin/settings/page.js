'use client';

import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import SlideUp from '@/components/motion/SlideUp';
import { cn } from '@/lib/utils';

export default function AdminSettingsPage() {
  const [profile, setProfile] = useState({ full_name: '', role: 'admin' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    // For now, settings are minimal since we use env vars for auth
    setProfile({ 
      full_name: 'n-Tier Administrator', 
      role: 'admin',
      email: process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'admin@ntiertechnology.com'
    });
    setLoading(false);
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    // In a custom-auth-by-env-vars system, updating the "profile" is purely local/UI for now
    // unless we add a separate table that doesn't rely on auth.users(id).
    
    setTimeout(() => {
      setMessage({ type: 'success', text: 'Settings saved locally for this session.' });
      setSaving(false);
    }, 500);
  };

  if (loading) return <div className="p-8 text-cream-800/40 italic">Loading settings...</div>;

  return (
    <div className="space-y-8 max-w-2xl">
      <header>
        <h1 className="text-display-md font-display mb-1">Settings</h1>
        <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Admin configuration</p>
      </header>

      <SlideUp>
        <div className="bg-white border border-cream-200 p-8 space-y-8">
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Full Name</label>
              <input
                type="text"
                value={profile.full_name || ''}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent"
                placeholder="Admin User"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-cream-900/60">Admin Email (Read-only)</label>
              <input
                type="text"
                value={profile.email || ''}
                disabled
                className="w-full bg-cream-100 border border-cream-200 px-4 py-3 text-sm text-cream-800/60 cursor-not-allowed"
              />
              <p className="text-[10px] text-cream-800/40 italic">Managed via environment variables</p>
            </div>

            {message && (
              <p className={cn(
                "text-xs italic font-medium",
                message.type === 'success' ? "text-emerald-600" : "text-red-500"
              )}>
                {message.text}
              </p>
            )}

            <Button type="submit" disabled={saving} className="rounded-none">
              {saving ? 'Saving...' : 'Save Settings'}
            </Button>
          </form>

          <hr className="border-cream-100" />

          <div className="bg-cream-50 p-4 border border-cream-200">
            <h4 className="text-xs uppercase tracking-widest font-bold text-cream-900 mb-2">Authentication Note</h4>
            <p className="text-xs text-cream-800/60 leading-relaxed">
              This application is configured for <strong>Environment-Based Authentication</strong>. 
              To change the admin credentials or security secrets, please update the <code>.env.local</code> file on the server.
            </p>
          </div>
        </div>
      </SlideUp>
    </div>
  );
}
