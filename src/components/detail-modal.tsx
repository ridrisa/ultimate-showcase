import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Project } from '@/types/project'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'
import {
  X,
  ExternalLink,
  FileText,
  Play,
  Calendar,
  User,
  Hash,
  Maximize2,
  CheckCircle
} from 'lucide-react'

interface DetailModalProps {
  project: Project
  initialTab?: 'overview' | 'prd' | 'demo'
  onClose: () => void
}

export function DetailModal({ project, initialTab = 'overview', onClose }: DetailModalProps) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
      // Tab navigation with number keys
      if (e.key === '1') setActiveTab('overview')
      if (e.key === '2') setActiveTab('prd')
      if (e.key === '3') setActiveTab('demo')
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Live': return 'bg-green-500 text-white'
      case 'In Progress': return 'bg-blue-500 text-white'
      case 'Design': return 'bg-purple-500 text-white'
      case 'In Pilot': return 'bg-orange-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }


  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Enhanced Backdrop with BARQ yellow tint and better blur */}
      <motion.div
        className="absolute inset-0 bg-black/75 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          background: 'radial-gradient(circle at center, rgba(255, 183, 27, 0.12) 0%, rgba(0, 0, 0, 0.85) 60%, rgba(0, 0, 0, 0.95) 100%)'
        }}
      />

      {/* Modal with Enhanced Genie Animation and better styling */}
      <motion.div
        className={cn(
          'relative bg-gradient-to-br from-white via-gray-50/50 to-white dark:from-gray-900/98 dark:via-gray-800/95 dark:to-gray-900/98',
          'rounded-3xl shadow-2xl dark:shadow-[0_32px_128px_rgba(0,0,0,0.8)] overflow-hidden',
          'border-2 border-gray-200/50 dark:border-[#FFB71B]/25 backdrop-blur-2xl',
          isFullscreen ? 'w-full h-full m-0 rounded-none' : 'w-[90vw] h-[85vh] max-w-6xl'
        )}
        layoutId={project.id}
        initial={{
          scale: 0.85,
          opacity: 0,
          y: 80,
          rotateX: 20
        }}
        animate={{
          scale: 1,
          opacity: 1,
          y: 0,
          rotateX: 0,
          transition: {
            type: 'spring',
            stiffness: 280,
            damping: 28,
            mass: 0.9
          }
        }}
        exit={{
          scale: 0.92,
          opacity: 0,
          y: 50,
          rotateX: -12,
          transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1]
          }
        }}
      >
        {/* Subtle animated glow */}
        <motion.div
          className="absolute inset-0 opacity-0 pointer-events-none"
          animate={{
            opacity: [0, 0.05, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background: 'radial-gradient(circle at 50% 0%, #FFB71B 0%, transparent 70%)',
          }}
        />
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{project.name}</h2>
                  <span className={cn(
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    getStatusColor(project.status)
                  )}>
                    {project.status}
                  </span>
                </div>
                <p className="text-muted-foreground">{project.tagline}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {project.owner}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(project.updated)}
                  </span>
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="flex items-center gap-1">
                      <Hash className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  title="Toggle fullscreen"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  title="Close (Esc)"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-between px-6 border-b">
            <div className="flex">
              {[
                { key: 'overview', label: 'Overview', shortcut: '1' },
                { key: 'prd', label: 'PRD', shortcut: '2' },
                { key: 'demo', label: 'Demo', shortcut: '3' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={cn(
                    'px-4 py-3 text-sm font-medium transition-all duration-200',
                    'hover:bg-accent/50 relative group',
                    activeTab === tab.key && 'text-primary'
                  )}
                >
                  <span className="flex items-center gap-2">
                    {tab.label}
                    <kbd className="hidden group-hover:inline-block px-1 py-0.5 text-xs bg-muted rounded">
                      {tab.shortcut}
                    </kbd>
                  </span>
                  {activeTab === tab.key && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                      layoutId="tab-indicator"
                    />
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {project.demoUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(project.demoUrl, '_blank')}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open Demo
                </Button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    {/* Description */}
                    <section>
                      <h3 className="text-lg font-semibold mb-4">About This Project</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </section>

                    {/* Features Grid */}
                    <section>
                      <h3 className="text-lg font-semibold mb-4">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                          >
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </section>

                  </div>
                )}

                {activeTab === 'prd' && (
                  <motion.div
                    className="prose dark:prose-invert max-w-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <ReactMarkdown>{project.prd}</ReactMarkdown>
                  </motion.div>
                )}

                {activeTab === 'demo' && (
                  <div className="flex flex-col items-center justify-center py-20">
                    {project.demoUrl ? (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                      >
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                          <Play className="h-10 w-10 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Demo Available</h3>
                        <p className="text-muted-foreground mb-6">
                          Experience the live demo of this project
                        </p>
                        <Button
                          size="lg"
                          onClick={() => window.open(project.demoUrl, '_blank')}
                        >
                          <Play className="h-5 w-5 mr-2" />
                          Launch Demo
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center"
                      >
                        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
                          <FileText className="h-10 w-10 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Demo Coming Soon</h3>
                        <p className="text-muted-foreground">
                          A live demo for this project is currently in development
                        </p>
                      </motion.div>
                    )}
                  </div>
                )}

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}