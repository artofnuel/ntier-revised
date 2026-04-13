'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Briefcase, FileText, MessageSquare, Settings, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const ADMIN_LINKS = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Projects', href: '/admin/projects', icon: Briefcase },
  { name: 'Insights', href: '/admin/insights', icon: FileText },
  { name: 'Submissions', href: '/admin/submissions', icon: MessageSquare },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isAdminSidebarOpen, toggleAdminSidebar } = useUIStore();

  const handleSignOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/auth/login');
    router.refresh();
  };

  return (
    <motion.aside
      animate={{ width: isAdminSidebarOpen ? 280 : 80 }}
      className="fixed left-0 top-0 bottom-0 bg-cream-900 text-white z-50 flex flex-col transition-all duration-300 overflow-hidden"
    >
      <div className="p-6 flex items-center justify-between">
        {isAdminSidebarOpen && (
          <span className="font-display text-xl font-bold tracking-tight">n-Tier Admin</span>
        )}
        <button 
          onClick={toggleAdminSidebar}
          className="p-1 hover:bg-white/10 rounded transition-colors"
        >
          {isAdminSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} className="mx-auto" />}
        </button>
      </div>

      <nav className="grow py-8">
        <ul className="space-y-2 px-4">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-4 px-4 py-3 rounded-md transition-all group",
                    isActive ? "bg-accent text-white" : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon size={20} className={cn("min-w-[20px]", isActive ? "" : "group-hover:text-accent-muted")} />
                  {isAdminSidebarOpen && <span className="text-sm font-medium tracking-tight whitespace-nowrap">{link.name}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-md text-white/60 hover:text-white hover:bg-white/5 transition-all group"
        >
          <LogOut size={20} className="min-w-[20px]" />
          {isAdminSidebarOpen && <span className="text-sm font-medium tracking-tight">Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  );
}
