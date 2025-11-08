import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ViewMode, SortOption, DensityMode, Project } from '@/types/project'
import { PROJECTS } from '@/data/projects'
import { ProjectManager } from '@/lib/project-manager'

interface AppState {
  // View preferences
  viewMode: ViewMode
  setViewMode: (mode: ViewMode) => void

  // Theme
  isDarkMode: boolean
  toggleDarkMode: () => void

  // Search and filters
  searchQuery: string
  setSearchQuery: (query: string) => void
  sortOption: SortOption
  setSortOption: (option: SortOption) => void
  densityMode: DensityMode
  setDensityMode: (mode: DensityMode) => void

  // UI states
  selectedProjectId: string | null
  setSelectedProjectId: (id: string | null) => void
  isDetailOpen: boolean
  setDetailOpen: (open: boolean) => void

  // Guidance
  showOnboarding: boolean
  setShowOnboarding: (show: boolean) => void
  showHelpDrawer: boolean
  setShowHelpDrawer: (show: boolean) => void
  showTour: boolean
  setShowTour: (show: boolean) => void
  hasCompletedOnboarding: boolean
  setHasCompletedOnboarding: (completed: boolean) => void

  // Loading states
  isLoading: boolean
  setIsLoading: (loading: boolean) => void

  // Project management
  userProjects: Project[]
  isProjectFormOpen: boolean
  projectFormMode: 'create' | 'edit'
  editingProjectId: string | null
  setProjectFormOpen: (open: boolean, mode?: 'create' | 'edit', projectId?: string) => void
  addProject: (project: Project) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  deleteProject: (id: string) => void
  getAllProjects: () => Project[]
  getProjectById: (id: string) => Project | undefined
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // View preferences
      viewMode: 'grid',
      setViewMode: (mode) => set({ viewMode: mode }),

      // Theme
      isDarkMode: true,
      toggleDarkMode: () => set((state) => {
        const newMode = !state.isDarkMode
        // Update document class for Tailwind dark mode
        if (newMode) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
        return { isDarkMode: newMode }
      }),

      // Search and filters
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      sortOption: 'name-asc',
      setSortOption: (option) => set({ sortOption: option }),
      densityMode: 'comfortable',
      setDensityMode: (mode) => set({ densityMode: mode }),

      // UI states
      selectedProjectId: null,
      setSelectedProjectId: (id) => set({ selectedProjectId: id }),
      isDetailOpen: false,
      setDetailOpen: (open) => set({ isDetailOpen: open }),

      // Guidance
      showOnboarding: false,
      setShowOnboarding: (show) => set({ showOnboarding: show }),
      showHelpDrawer: false,
      setShowHelpDrawer: (show) => set({ showHelpDrawer: show }),
      showTour: false,
      setShowTour: (show) => set({ showTour: show }),
      hasCompletedOnboarding: false,
      setHasCompletedOnboarding: (completed) => set({ hasCompletedOnboarding: completed }),

      // Loading states
      isLoading: false,
      setIsLoading: (loading) => set({ isLoading: loading }),

      // Project management
      userProjects: [],
      isProjectFormOpen: false,
      projectFormMode: 'create',
      editingProjectId: null,

      setProjectFormOpen: (open, mode = 'create', projectId) =>
        set({
          isProjectFormOpen: open,
          projectFormMode: mode,
          editingProjectId: projectId || null,
        }),

      addProject: (project) =>
        set((state) => ({
          userProjects: [...state.userProjects, project],
        })),

      updateProject: (id, updates) =>
        set((state) => ({
          userProjects: state.userProjects.map((p) =>
            p.id === id ? { ...p, ...updates, updated: ProjectManager.getCurrentDate() } : p
          ),
        })),

      deleteProject: (id) =>
        set((state) => ({
          userProjects: state.userProjects.filter((p) => p.id !== id),
        })),

      getAllProjects: () => {
        return [...PROJECTS, ...get().userProjects]
      },

      getProjectById: (id: string) => {
        return [...PROJECTS, ...get().userProjects].find((p) => p.id === id)
      },
    }),
    {
      name: 'ultimate-showcase-storage',
      partialize: (state) => ({
        isDarkMode: state.isDarkMode,
        viewMode: state.viewMode,
        densityMode: state.densityMode,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        userProjects: state.userProjects,
      }),
    }
  )
)

// Initialize dark mode on app load
if (typeof window !== 'undefined') {
  const store = useAppStore.getState()
  if (store.isDarkMode) {
    document.documentElement.classList.add('dark')
  }
}