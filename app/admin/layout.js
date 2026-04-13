'use client';

import AdminSidebar from '@/components/layout/AdminSidebar';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';

export default function AdminLayout({ children }) {
  const { isAdminSidebarOpen } = useUIStore();

  return (
    <div className="min-h-screen bg-cream-50 flex">
      <AdminSidebar />
      <main 
        className={cn(
          "grow transition-all duration-300",
          isAdminSidebarOpen ? "ml-[280px]" : "ml-[80px]"
        )}
      >
        <div className="p-8 md:p-12 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
}
