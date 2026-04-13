'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import SlideUp from '@/components/motion/SlideUp';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <SlideUp>
          <div className="bg-white p-8 md:p-12 border border-cream-200 shadow-xl shadow-cream-800/5">
            <div className="text-center mb-10">
              <span className="font-display text-2xl font-bold tracking-tight text-cream-900 block mb-2">
                n-Tier Admin
              </span>
              <p className="text-xs uppercase tracking-widest font-bold text-cream-800/40">Secure Access</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-cream-900">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-cream-50 border border-cream-200 px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
                  required
                />
              </div>

              {error && <p className="text-xs text-red-500 italic">{error}</p>}

              <Button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-none"
              >
                {loading ? 'Authenticating...' : 'Sign In →'}
              </Button>
            </form>
          </div>
        </SlideUp>
      </div>
    </div>
  );
}
