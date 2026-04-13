import { create } from 'zustand'

export const useUIStore = create((set) => ({
  isNavOpen: false,
  setNavOpen: (val) => set({ isNavOpen: val }),
  toggleNav: () => set((state) => ({ isNavOpen: !state.isNavOpen })),

  isAdminSidebarOpen: true,
  toggleAdminSidebar: () => set((state) => ({ isAdminSidebarOpen: !state.isAdminSidebarOpen })),

  toast: null, // { message, type: 'success'|'error' }
  showToast: (message, type = 'success') => {
    set({ toast: { message, type } })
    setTimeout(() => set({ toast: null }), 3000)
  },
  clearToast: () => set({ toast: null }),
}))
