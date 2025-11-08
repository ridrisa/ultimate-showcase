import { useEffect, useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import { useAppStore } from '@/store/app-store'
import { Project } from '@/types/project'
import { ProjectCard3D } from '@/components/project-card-3d'
import { DashboardView } from '@/components/dashboard-view'
import { ListView } from '@/components/list-view'
import { DetailModal } from '@/components/detail-modal'
import { OnboardingBanner } from '@/components/onboarding-banner'
import { HelpDrawer } from '@/components/help-drawer'
import { GuidedTour } from '@/components/guided-tour'
import { HeroBanner } from '@/components/hero-banner'
import { ControlsBar } from '@/components/controls-bar'
import { PageLoader } from '@/components/ui/loading-spinner'
import { Button } from '@/components/ui/button'
import { AddProjectButton } from '@/components/add-project-button'
import { ProjectFormModal } from '@/components/project-form-modal'
import { useHotkeys } from 'react-hotkeys-hook'
import { AlertCircle } from 'lucide-react'

function App() {
  const {
    viewMode,
    searchQuery,
    sortOption,
    densityMode,
    setSelectedProjectId,
    isDetailOpen,
    setDetailOpen,
    showOnboarding,
    setShowOnboarding,
    showHelpDrawer,
    setShowHelpDrawer,
    showTour,
    setShowTour,
    hasCompletedOnboarding,
    setHasCompletedOnboarding,
    isLoading,
    setIsLoading,
    getAllProjects
  } = useAppStore()

  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [detailAction, setDetailAction] = useState<'open' | 'prd' | 'demo'>('open')
  const [gridSelectedIndex, setGridSelectedIndex] = useState(0)
  const [initialLoadComplete, setInitialLoadComplete] = useState(false)

  // Show onboarding for first-time users
  useEffect(() => {
    if (!hasCompletedOnboarding && !initialLoadComplete) {
      setShowOnboarding(true)
      setInitialLoadComplete(true)
    } else {
      setInitialLoadComplete(true)
    }
  }, [hasCompletedOnboarding, setShowOnboarding, initialLoadComplete])

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filtered = [...getAllProjects()]

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          project.owner.toLowerCase().includes(query)
      )
    }

    // Apply sorting
    switch (sortOption) {
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name))
        break
      case 'status':
        const statusOrder = { 'Live': 0, 'In Progress': 1, 'In Pilot': 2, 'Design': 3 }
        filtered.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])
        break
      case 'updated':
        filtered.sort((a, b) => new Date(b.updated).getTime() - new Date(a.updated).getTime())
        break
    }

    return filtered
  }, [searchQuery, sortOption, getAllProjects])


  // Handle project selection
  const handleSelectProject = useCallback((project: Project) => {
    setSelectedProject(project)
    setSelectedProjectId(project.id)
    setDetailOpen(true)
  }, [setSelectedProjectId, setDetailOpen])

  // Handle project actions
  const handleProjectAction = useCallback(
    (project: Project, action: 'open' | 'prd' | 'demo') => {
      setSelectedProject(project)
      setDetailAction(action)
      setDetailOpen(true)

      // Simulate loading for demo
      if (action === 'demo' && project.demoUrl) {
        setIsLoading(true)
        setTimeout(() => {
          window.open(project.demoUrl, '_blank')
          setIsLoading(false)
        }, 500)
      }
    },
    [setDetailOpen, setIsLoading]
  )

  // Keyboard navigation for grid view
  useHotkeys('left', () => {
    if (viewMode === 'grid' && !isDetailOpen) {
      setGridSelectedIndex((prev) => Math.max(0, prev - 1))
    }
  }, [viewMode, isDetailOpen])

  useHotkeys('right', () => {
    if (viewMode === 'grid' && !isDetailOpen) {
      setGridSelectedIndex((prev) => Math.min(filteredProjects.length - 1, prev + 1))
    }
  }, [viewMode, isDetailOpen, filteredProjects.length])

  useHotkeys('up', () => {
    if (viewMode === 'grid' && !isDetailOpen) {
      const cols = 3 // Always 3 columns in grid view
      setGridSelectedIndex((prev) => Math.max(0, prev - cols))
    }
  }, [viewMode, isDetailOpen])

  useHotkeys('down', () => {
    if (viewMode === 'grid' && !isDetailOpen) {
      const cols = 3 // Always 3 columns in grid view
      setGridSelectedIndex((prev) => Math.min(filteredProjects.length - 1, prev + cols))
    }
  }, [viewMode, isDetailOpen, filteredProjects.length])

  useHotkeys('enter', () => {
    if (viewMode === 'grid' && !isDetailOpen && filteredProjects[gridSelectedIndex]) {
      handleSelectProject(filteredProjects[gridSelectedIndex])
    }
  }, [viewMode, isDetailOpen, gridSelectedIndex, filteredProjects, handleSelectProject])

  useHotkeys('escape', () => {
    if (isDetailOpen) {
      setDetailOpen(false)
    }
    if (showHelpDrawer) {
      setShowHelpDrawer(false)
    }
    if (showTour) {
      setShowTour(false)
    }
  }, [isDetailOpen, showHelpDrawer, showTour, setDetailOpen, setShowHelpDrawer, setShowTour])

  // Simulate initial loading
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [setIsLoading])

  if (isLoading && !initialLoadComplete) {
    return <PageLoader message="Loading showcase..." />
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Clean background - Soft dark mode */}
      <div className="absolute inset-0 bg-white dark:bg-[#0f1419]" />

      {/* Subtle top gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 via-transparent to-transparent dark:from-black/20" />

      {/* Very subtle accent - minimal and clean */}
      <div
        className="absolute top-0 right-0 w-[800px] h-[800px] opacity-[0.03] dark:opacity-[0.02] pointer-events-none blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FFB71B 0%, transparent 60%)',
        }}
      />

      <LayoutGroup>
        {/* Onboarding Banner */}
        <AnimatePresence>
          {showOnboarding && (
            <OnboardingBanner
              onComplete={() => {
                setShowOnboarding(false)
                setHasCompletedOnboarding(true)
              }}
              onStartTour={() => {
                setShowOnboarding(false)
                setShowTour(true)
              }}
            />
          )}
        </AnimatePresence>

        {/* Controls Bar */}
        <ControlsBar />

        {/* Hero Banner */}
        <HeroBanner />

        {/* Main Content */}
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 relative z-10">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold mb-2">No projects found</h2>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filters
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  const store = useAppStore.getState()
                  store.setSearchQuery('')
                  store.setSortOption('name-asc')
                }}
              >
                Clear filters
              </Button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layoutId={project.id}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                      ease: [0.4, 0.0, 0.2, 1]
                    }}
                    className="group"
                  >
                    <ProjectCard3D
                      project={project}
                      onSelect={handleSelectProject}
                      onAction={handleProjectAction}
                      isCompact={densityMode === 'compact'}
                      isSelected={gridSelectedIndex === index}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : viewMode === 'list' ? (
            <ListView
              projects={filteredProjects}
              onSelectProject={handleSelectProject}
              onProjectAction={handleProjectAction}
            />
          ) : (
            <DashboardView
              projects={filteredProjects}
              onSelectProject={handleSelectProject}
              onProjectAction={handleProjectAction}
            />
          )}
        </main>

        {/* Detail Modal */}
        <AnimatePresence>
          {isDetailOpen && selectedProject && (
            <DetailModal
              project={selectedProject}
              initialTab={detailAction === 'prd' ? 'prd' : 'overview'}
              onClose={() => setDetailOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Help Drawer */}
        <AnimatePresence>
          {showHelpDrawer && (
            <HelpDrawer onClose={() => setShowHelpDrawer(false)} />
          )}
        </AnimatePresence>

        {/* Guided Tour */}
        <AnimatePresence>
          {showTour && (
            <GuidedTour onComplete={() => setShowTour(false)} />
          )}
        </AnimatePresence>

        {/* Add Project Button (FAB) */}
        <AddProjectButton variant="fab" />

        {/* Project Form Modal */}
        <ProjectFormModal />
      </LayoutGroup>
    </div>
  )
}

export default App