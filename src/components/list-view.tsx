import { motion } from 'framer-motion'
import { Project } from '@/types/project'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import {
  ExternalLink,
  FileText,
  Play,
  Calendar,
  User,
  Hash,
  CheckCircle,
  Clock,
  AlertCircle,
  Activity
} from 'lucide-react'

interface ListViewProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
  onProjectAction: (project: Project, action: 'open' | 'prd' | 'demo') => void
}

export function ListView({
  projects,
  onSelectProject,
  onProjectAction
}: ListViewProps) {
  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'Live': return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20'
      case 'In Progress': return 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
      case 'Design': return 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20'
      case 'In Pilot': return 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20'
      default: return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20'
    }
  }

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'Live': return <CheckCircle className="h-3.5 w-3.5" />
      case 'In Progress': return <Clock className="h-3.5 w-3.5" />
      case 'Design': return <AlertCircle className="h-3.5 w-3.5" />
      case 'In Pilot': return <Activity className="h-3.5 w-3.5" />
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Professional Table View */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl border-2 shadow-sm overflow-hidden"
      >
        {/* Table Header */}
        <div className="bg-muted/50 border-b-2 px-6 py-4">
          <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <div className="col-span-3">Project</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Owner</div>
            <div className="col-span-2">Updated</div>
            <div className="col-span-2">Tags</div>
            <div className="col-span-1 text-right">Actions</div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className={cn(
                "grid grid-cols-12 gap-4 px-6 py-4 hover:bg-accent/30 transition-all duration-200 cursor-pointer group",
                "border-l-4 border-l-transparent hover:border-l-[#FFB71B]"
              )}
              onClick={() => onSelectProject(project)}
            >
              {/* Project Name & Description */}
              <div className="col-span-3">
                <h3 className="font-semibold text-sm mb-1 group-hover:text-[#FFB71B] transition-colors">
                  {project.name}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {project.tagline}
                </p>
              </div>

              {/* Status */}
              <div className="col-span-2 flex items-center">
                <span className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border',
                  getStatusColor(project.status)
                )}>
                  {getStatusIcon(project.status)}
                  {project.status}
                </span>
              </div>

              {/* Owner */}
              <div className="col-span-2 flex items-center">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <User className="h-3.5 w-3.5 text-[#FFB71B]" />
                  {project.owner}
                </span>
              </div>

              {/* Updated Date */}
              <div className="col-span-2 flex items-center">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-[#FFB71B]" />
                  {formatDate(project.updated)}
                </span>
              </div>

              {/* Tags */}
              <div className="col-span-2 flex items-center">
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-xs"
                    >
                      <Hash className="h-3 w-3 text-[#FFB71B]" />
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 2 && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded bg-secondary text-xs">
                      +{project.tags.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="col-span-1 flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onProjectAction(project, 'open')
                  }}
                  className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="View Details"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onProjectAction(project, 'prd')
                  }}
                  className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="View PRD"
                >
                  <FileText className="h-3.5 w-3.5" />
                </Button>
                {project.demoUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      onProjectAction(project, 'demo')
                    }}
                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="View Demo"
                  >
                    <Play className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Table Footer */}
        <div className="bg-muted/30 border-t px-6 py-3">
          <p className="text-xs text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{projects.length}</span> projects
          </p>
        </div>
      </motion.div>
    </div>
  )
}
