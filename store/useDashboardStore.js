import { create } from 'zustand'

export const useDashboardStore = create((set) => ({
  // Projects
  projects: [],
  setProjects: (list) => set({ projects: list }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  updateProject: (id, patch) => set((state) => ({
    projects: state.projects.map((p) => p.id === id ? { ...p, ...patch } : p)
  })),
  removeProject: (id) => set((state) => ({
    projects: state.projects.filter((p) => p.id !== id)
  })),

  // Insights
  insights: [],
  setInsights: (list) => set({ insights: list }),
  addInsight: (insight) => set((state) => ({ insights: [insight, ...state.insights] })),
  updateInsight: (id, patch) => set((state) => ({
    insights: state.insights.map((i) => i.id === id ? { ...i, ...patch } : i)
  })),
  removeInsight: (id) => set((state) => ({
    insights: state.insights.filter((i) => i.id !== id)
  })),

  // Filters
  domainFilter: 'all',
  setDomainFilter: (domain) => set({ domainFilter: domain }),
  statusFilter: 'all',
  setStatusFilter: (status) => set({ statusFilter: status }),
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),
}))
