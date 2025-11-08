import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Project } from '@/types/project'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import ReactMarkdown from 'react-markdown'
import {
  ExternalLink,
  Play,
  Calendar,
  User,
  Hash,
  Activity,
  BarChart3,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react'

interface DashboardViewProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
  onProjectAction: (project: Project, action: 'open' | 'prd' | 'demo') => void
}

export function DashboardView({
  projects,
  onProjectAction
}: DashboardViewProps) {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0])
  const [activeTab, setActiveTab] = useState<'overview' | 'prd' | 'demo'>('overview')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (!projects.find(p => p.id === selectedProject?.id)) {
      setSelectedProject(projects[0])
    }
  }, [projects, selectedProject])

  const handleProjectSelect = (project: Project) => {
    setIsLoading(true)
    setSelectedProject(project)
    setTimeout(() => setIsLoading(false), 300)
  }

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'Live': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'In Progress': return <Clock className="h-4 w-4 text-blue-500" />
      case 'Design': return <AlertCircle className="h-4 w-4 text-purple-500" />
      case 'In Pilot': return <Activity className="h-4 w-4 text-orange-500" />
      default: return null
    }
  }


  return (
    <div className="flex gap-6 h-[calc(100vh-8rem)]">
      {/* Left Sidebar - Project List */}
      <motion.div
        className="w-80 bg-card rounded-lg border shadow-sm overflow-hidden flex flex-col"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="p-4 border-b bg-muted/50">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Projects ({projects.length})
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.button
                key={project.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleProjectSelect(project)}
                className={cn(
                  'w-full p-4 text-left transition-all duration-200',
                  'hover:bg-accent/50 border-b',
                  selectedProject?.id === project.id && 'bg-accent border-l-4 border-l-primary'
                )}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-sm line-clamp-1">{project.name}</h3>
                  {getStatusIcon(project.status)}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {project.tagline}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{project.owner}</span>
                  <span className="text-muted-foreground">{formatDate(project.updated)}</span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Right Panel - Project Details */}
      <motion.div
        className="flex-1 bg-card rounded-lg border shadow-sm overflow-hidden flex flex-col"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {selectedProject ? (
          <>
            {/* Header */}
            <div className="p-6 border-b bg-gradient-to-r from-primary/5 via-primary/3 to-transparent">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold mb-2">{selectedProject.name}</h1>
                  <p className="text-muted-foreground">{selectedProject.tagline}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onProjectAction(selectedProject, 'open')}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  {selectedProject.demoUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onProjectAction(selectedProject, 'demo')}
                    >
                      <Play className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center gap-1">
                  {getStatusIcon(selectedProject.status)}
                  {selectedProject.status}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <User className="h-3 w-3" />
                  {selectedProject.owner}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  {formatDate(selectedProject.updated)}
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b">
              {['overview', 'prd', 'demo'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={cn(
                    'px-4 py-2 text-sm font-medium capitalize transition-colors',
                    'hover:bg-accent/50',
                    activeTab === tab && 'border-b-2 border-primary bg-accent/30'
                  )}
                >
                  {tab === 'prd' ? 'PRD' : tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <LoadingSpinner size="lg" label="Loading..." />
                  </div>
                ) : (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        {/* Description */}
                        <section>
                          <h3 className="font-semibold mb-3">Description</h3>
                          <p className="text-muted-foreground">{selectedProject.description}</p>
                        </section>

                        {/* Features */}
                        <section>
                          <h3 className="font-semibold mb-3">Key Features</h3>
                          <ul className="space-y-2">
                            {selectedProject.features.map((feature, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </section>

                        {/* Tags */}
                        <section>
                          <h3 className="font-semibold mb-3">Tags</h3>
                          <div className="flex flex-wrap gap-2">
                            {selectedProject.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-sm"
                              >
                                <Hash className="h-3 w-3" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </section>

                      </div>
                    )}

                    {activeTab === 'prd' && (
                      <div className="prose dark:prose-invert max-w-none">
                        <ReactMarkdown>{selectedProject.prd}</ReactMarkdown>
                      </div>
                    )}

                    {activeTab === 'demo' && (
                      <div className="flex flex-col items-center justify-center py-12">
                        {selectedProject.demoUrl ? (
                          <>
                            <Play className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground mb-4">
                              Demo available for this project
                            </p>
                            <Button
                              onClick={() => window.open(selectedProject.demoUrl, '_blank')}
                            >
                              <Play className="h-4 w-4 mr-2" />
                              Launch Demo
                            </Button>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
                            <p className="text-muted-foreground">
                              No demo available for this project yet
                            </p>
                          </>
                        )}
                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground">Select a project to view details</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}