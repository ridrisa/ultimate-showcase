import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store/app-store'
import { useHotkeys } from 'react-hotkeys-hook'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface AddProjectButtonProps {
  variant?: 'fab' | 'toolbar'
}

export function AddProjectButton({ variant = 'fab' }: AddProjectButtonProps) {
  const { setProjectFormOpen } = useAppStore()

  const handleClick = () => {
    setProjectFormOpen(true, 'create')
  }

  // Keyboard shortcut: Ctrl+N or Cmd+N
  useHotkeys('ctrl+n, cmd+n', (e) => {
    e.preventDefault()
    handleClick()
  })

  if (variant === 'toolbar') {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button onClick={handleClick} size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Project</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Create a new project (Ctrl+N)</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  // FAB variant
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            className="fixed bottom-8 right-8 z-40"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={handleClick}
              size="lg"
              className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
            >
              <Plus className="h-6 w-6" />
              <span className="sr-only">Add New Project</span>
            </Button>

            {/* Ripple effect */}
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Add New Project (Ctrl+N)</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
