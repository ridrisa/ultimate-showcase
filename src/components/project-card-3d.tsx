import React, { useState, useRef, useCallback, useEffect, memo } from 'react'
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import { Project } from '@/types/project'
import { ProjectManager } from '@/lib/project-manager'
import { useAppStore } from '@/store/app-store'
import {
  ExternalLink,
  FileText,
  Play,
  ChevronRight,
  Calendar,
  User,
  Hash,
  Edit3,
  Trash2
} from 'lucide-react'

interface ProjectCard3DProps {
  project: Project
  onSelect: (project: Project) => void
  onAction: (project: Project, action: 'open' | 'prd' | 'demo') => void
  isCompact?: boolean
  isSelected?: boolean
}

function ProjectCard3DComponent({
  project,
  onSelect,
  onAction,
  isSelected = false
}: ProjectCard3DProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const { setProjectFormOpen, deleteProject } = useAppStore()
  const isUserProject = ProjectManager.isUserProject(project.id)

  // Mouse tracking for 3D tilt effect
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]))
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]))

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current || isFlipped) return

      const rect = cardRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const x = (e.clientX - centerX) / rect.width
      const y = (e.clientY - centerY) / rect.height

      mouseX.set(x)
      mouseY.set(y)
    },
    [mouseX, mouseY, isFlipped]
  )

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }, [mouseX, mouseY])

  const handleCardClick = useCallback(() => {
    setIsFlipped(!isFlipped)
    setIsAnimating(true)

    // Reset tilt when flipping
    if (!isFlipped) {
      mouseX.set(0)
      mouseY.set(0)
    }

    // Reset animation state after animation completes
    setTimeout(() => {
      setIsAnimating(false)
    }, 800)
  }, [isFlipped, mouseX, mouseY])

  const handleAction = useCallback(
    async (e: React.MouseEvent, action: 'open' | 'prd' | 'demo') => {
      e.stopPropagation()
      setIsLoading(true)

      // Simulate loading for better UX feedback
      await new Promise(resolve => setTimeout(resolve, 300))

      onAction(project, action)
      setIsLoading(false)
    },
    [project, onAction]
  )

  const handleEdit = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      setProjectFormOpen(true, 'edit', project.id)
    },
    [project.id, setProjectFormOpen]
  )

  const handleDelete = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      if (confirm(`Are you sure you want to delete "${project.name}"? This action cannot be undone.`)) {
        deleteProject(project.id)
      }
    },
    [project.id, project.name, deleteProject]
  )

  // Keyboard navigation support
  useEffect(() => {
    if (!isSelected) return

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        setIsFlipped(!isFlipped)
      } else if (e.key === 'Enter' && e.shiftKey) {
        onSelect(project)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isSelected, isFlipped, project, onSelect])

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Live': return 'bg-green-500'
      case 'In Progress': return 'bg-blue-500'
      case 'Design': return 'bg-purple-500'
      case 'In Pilot': return 'bg-orange-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div
      ref={cardRef}
      className={cn(
        'perspective-1000 cursor-pointer group',
        'h-[16rem]',
        isSelected && 'ring-2 ring-[#FFB71B] ring-offset-4 ring-offset-background rounded-2xl'
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      role="article"
      aria-label={`Project card for ${project.name}`}
      tabIndex={0}
    >
      <motion.div
        className="relative w-full h-full transform-style-3d"
        style={{
          rotateX: isFlipped ? 0 : rotateX,
          rotateY: isFlipped ? 180 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isFlipped ? [1, 0.95, 1.05, 1] : (isHovered ? 1.02 : 1),
          rotateY: isFlipped ? [0, 90, 180, 180] : 0,
          rotateX: isFlipped ? [0, -5, 5, 0] : 0,
          z: isFlipped ? [0, 50, 0, 0] : 0,
        }}
        transition={{
          scale: isFlipped
            ? { duration: 0.8, times: [0, 0.3, 0.7, 1], ease: "easeInOut" }
            : { duration: 0.2 },
          rotateY: isFlipped
            ? { duration: 0.8, times: [0, 0.4, 0.8, 1], ease: [0.6, 0.01, 0.05, 0.95] }
            : { duration: 0.6, ease: [0.4, 0.0, 0.2, 1] },
          rotateX: isFlipped
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 0 },
          z: isFlipped
            ? { duration: 0.8, ease: "easeInOut" }
            : { duration: 0 },
        }}
      >
        {/* Genie glow effect during animation */}
        {isAnimating && (
          <motion.div
            className="absolute inset-0 rounded-xl pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.6, 0.3, 0],
              boxShadow: [
                '0 0 0px #FFB71B00',
                '0 0 40px #FFB71BCC',
                '0 0 60px #FFB71B99',
                '0 0 0px #FFB71B00',
              ],
            }}
            transition={{
              duration: 0.8,
              times: [0, 0.3, 0.7, 1],
            }}
            style={{
              background: 'radial-gradient(circle, #FFB71B4D 0%, transparent 70%)',
            }}
          />
        )}

        {/* Sparkle particles during flip */}
        {isAnimating && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full pointer-events-none"
                style={{ backgroundColor: '#FFB71B' }}
                initial={{
                  top: '50%',
                  left: '50%',
                  opacity: 0,
                }}
                animate={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
              />
            ))}
          </>
        )}
        {/* Front of card - Clean & Light Design */}
        <motion.div
          className={cn(
            'absolute inset-0 w-full h-full backface-hidden rounded-xl p-4',
            'bg-white dark:bg-[#1a1f2e]',
            'shadow-sm hover:shadow-md',
            'border border-gray-200 dark:border-gray-800',
            'flex flex-col relative overflow-hidden',
            'hover:border-[#FFB71B]/30',
            'transition-all duration-200'
          )}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(0deg)',
          }}
        >

          {/* Status badge - Clean design */}
          <div className="flex items-center justify-between mb-3 relative z-10">
            <span
              className={cn(
                'inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold text-white',
                getStatusColor(project.status)
              )}
            >
              {project.status}
            </span>
            {isLoading && (
              <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              />
            )}
          </div>

          {/* Project info - Clean typography */}
          <div className="flex-1 relative z-10">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
              {project.name}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
              {project.tagline}
            </p>

            {/* Tags - Simple chip design */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-[#0f1419] text-xs font-medium text-gray-700 dark:text-gray-300 dark:border dark:border-gray-800"
                >
                  <Hash className="h-3 w-3 text-[#FFB71B]" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer - Modern metadata display */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-800 relative z-10">
            <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400">
              <User className="h-3.5 w-3.5 text-[#FFB71B]" />
              {project.owner}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400">
              <Calendar className="h-3.5 w-3.5 text-[#FFB71B]" />
              {formatDate(project.updated)}
            </span>
          </div>

          {/* Hover indicator - Animated arrow */}
          <motion.div
            className="absolute bottom-4 right-4"
            initial={{ opacity: 0, x: -10 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              x: isHovered ? [0, 6, 0] : -10,
            }}
            transition={{
              opacity: { duration: 0.2 },
              x: {
                repeat: isHovered ? Infinity : 0,
                duration: 1.5,
                ease: "easeInOut"
              }
            }}
          >
            <div className="flex items-center gap-1 text-[#FFB71B] font-semibold text-sm">
              <span>View</span>
              <ChevronRight className="h-4 w-4" />
            </div>
          </motion.div>

          {/* Shine effect on hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/0 pointer-events-none"
            animate={{
              background: isHovered
                ? 'linear-gradient(135deg, transparent 0%, rgba(255, 183, 27, 0.1) 50%, transparent 100%)'
                : 'linear-gradient(135deg, transparent 0%, rgba(255, 183, 27, 0) 50%, transparent 100%)'
            }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Back of card */}
        <motion.div
          className={cn(
            'absolute inset-0 w-full h-full backface-hidden rounded-xl p-6',
            'shadow-xl flex flex-col justify-between border border-amber-600/30'
          )}
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: 'linear-gradient(135deg, #3A341E 0%, #2D2818 50%, #3A341E 100%)',
          }}
        >
          {/* BARQ Yellow accent overlay */}
          <div
            className="absolute inset-0 rounded-xl opacity-10"
            style={{
              background: 'radial-gradient(circle at top right, #FFB71B 0%, transparent 50%)',
            }}
          />

          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5 rounded-xl"
               style={{
                 backgroundImage: 'radial-gradient(circle at 2px 2px, #FFB71B 1px, transparent 0)',
                 backgroundSize: '24px 24px'
               }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">
                {project.name}
              </h3>
              <span className={cn(
                'px-2 py-0.5 rounded-full text-xs font-medium',
                getStatusColor(project.status)
              )}>
                {project.status}
              </span>
            </div>
            <p className="text-amber-50/90 text-sm leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          <div className="space-y-2.5 relative z-10">
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start bg-[#FFB71B]/10 border-[#FFB71B]/30 text-amber-50 hover:bg-[#FFB71B]/20 hover:border-[#FFB71B]/50 transition-all"
              onClick={(e) => handleAction(e, 'open')}
              loading={isLoading}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Open Details
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start bg-[#FFB71B]/10 border-[#FFB71B]/30 text-amber-50 hover:bg-[#FFB71B]/20 hover:border-[#FFB71B]/50 transition-all"
              onClick={(e) => handleAction(e, 'prd')}
              loading={isLoading}
            >
              <FileText className="h-4 w-4 mr-2" />
              View PRD
            </Button>
            {project.demoUrl && (
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start bg-[#FFB71B]/10 border-[#FFB71B]/30 text-amber-50 hover:bg-[#FFB71B]/20 hover:border-[#FFB71B]/50 transition-all"
                onClick={(e) => handleAction(e, 'demo')}
                loading={isLoading}
              >
                <Play className="h-4 w-4 mr-2" />
                Watch Demo
              </Button>
            )}

            {/* Edit and Delete buttons for user-created projects */}
            {isUserProject && (
              <>
                <div className="h-px bg-[#FFB71B]/20 my-3" />
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start bg-blue-500/10 border-blue-500/30 text-amber-50 hover:bg-blue-500/20 hover:border-blue-500/50 transition-all"
                    onClick={handleEdit}
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start bg-red-500/10 border-red-500/30 text-amber-50 hover:bg-red-500/20 hover:border-red-500/50 transition-all"
                    onClick={handleDelete}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// Memoize component to prevent unnecessary re-renders
export const ProjectCard3D = memo(ProjectCard3DComponent, (prevProps, nextProps) => {
  // Only re-render if these props change
  return (
    prevProps.project.id === nextProps.project.id &&
    prevProps.project.updated === nextProps.project.updated &&
    prevProps.isCompact === nextProps.isCompact &&
    prevProps.isSelected === nextProps.isSelected
  )
})