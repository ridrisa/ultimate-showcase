import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Target,
  CheckCircle,
  Sparkles
} from 'lucide-react'

interface GuidedTourProps {
  onComplete: () => void
}

interface TourStep {
  target: string
  title: string
  description: string
  position: 'top' | 'bottom' | 'left' | 'right'
}

export function GuidedTour({ onComplete }: GuidedTourProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null)

  const steps: TourStep[] = [
    {
      target: '#search-input',
      title: 'Search Projects',
      description: 'Find projects instantly by name, tags, or owner. Press ⌘K for quick access!',
      position: 'bottom'
    },
    {
      target: '.grid > div:first-child',
      title: '3D Interactive Cards',
      description: 'Hover to see 3D effects, click to flip and reveal actions. Try it now!',
      position: 'right'
    },
    {
      target: '[aria-label="Switch to dashboard view"]',
      title: 'View Modes',
      description: 'Toggle between Grid and Dashboard views for different workflows.',
      position: 'bottom'
    },
    {
      target: '[aria-label="Toggle theme"]',
      title: 'Dark Mode',
      description: 'Switch between light and dark themes for comfortable viewing.',
      position: 'bottom'
    },
    {
      target: '[aria-label="Help & Shortcuts"]',
      title: 'Get Help',
      description: 'Access keyboard shortcuts and FAQs anytime with ⌘/',
      position: 'bottom'
    }
  ]

  const currentStepData = steps[currentStep]

  useEffect(() => {
    const updateTargetPosition = () => {
      const element = document.querySelector(currentStepData.target)
      if (element) {
        setTargetRect(element.getBoundingClientRect())
      }
    }

    updateTargetPosition()
    window.addEventListener('resize', updateTargetPosition)
    window.addEventListener('scroll', updateTargetPosition)

    // Retry finding element if not found initially
    const timer = setTimeout(updateTargetPosition, 100)

    return () => {
      window.removeEventListener('resize', updateTargetPosition)
      window.removeEventListener('scroll', updateTargetPosition)
      clearTimeout(timer)
    }
  }, [currentStepData])

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  const getTooltipPosition = () => {
    if (!targetRect) return { top: '50%', left: '50%' }

    const padding = 20
    const tooltipWidth = 320
    const tooltipHeight = 150

    let top = 0
    let left = 0

    switch (currentStepData.position) {
      case 'top':
        top = targetRect.top - tooltipHeight - padding
        left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2
        break
      case 'bottom':
        top = targetRect.bottom + padding
        left = targetRect.left + targetRect.width / 2 - tooltipWidth / 2
        break
      case 'left':
        top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2
        left = targetRect.left - tooltipWidth - padding
        break
      case 'right':
        top = targetRect.top + targetRect.height / 2 - tooltipHeight / 2
        left = targetRect.right + padding
        break
    }

    // Keep tooltip within viewport
    top = Math.max(padding, Math.min(top, window.innerHeight - tooltipHeight - padding))
    left = Math.max(padding, Math.min(left, window.innerWidth - tooltipWidth - padding))

    return { top: `${top}px`, left: `${left}px` }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop with spotlight */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-auto"
        onClick={handleSkip}
      >
        <defs>
          <mask id="tour-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {targetRect && (
              <motion.rect
                x={targetRect.x - 8}
                y={targetRect.y - 8}
                width={targetRect.width + 16}
                height={targetRect.height + 16}
                rx="8"
                fill="black"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.7)"
          mask="url(#tour-mask)"
        />
      </svg>

      {/* Highlight border */}
      {targetRect && (
        <motion.div
          className="absolute border-2 border-primary rounded-lg pointer-events-none"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            top: targetRect.y - 8,
            left: targetRect.x - 8,
            width: targetRect.width + 16,
            height: targetRect.height + 16,
          }}
        >
          <motion.div
            className="absolute inset-0 border-2 border-primary rounded-lg"
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>
      )}

      {/* Tooltip */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="absolute bg-card rounded-xl shadow-2xl border p-6 w-80 pointer-events-auto"
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -10 }}
          transition={{ duration: 0.3 }}
          style={getTooltipPosition()}
        >
          {/* Progress indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium text-muted-foreground">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={handleSkip}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
              {currentStepData.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentStepData.description}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between mt-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex gap-1">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === currentStep
                      ? 'w-6 bg-primary'
                      : index < currentStep
                      ? 'w-1.5 bg-primary/50'
                      : 'w-1.5 bg-muted'
                  }`}
                />
              ))}
            </div>

            <Button
              size="sm"
              onClick={handleNext}
              className="gap-1"
            >
              {currentStep === steps.length - 1 ? (
                <>
                  Complete
                  <CheckCircle className="h-4 w-4" />
                </>
              ) : (
                <>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Pulse animation on target */}
      {targetRect && (
        <motion.div
          className="absolute pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            top: targetRect.y + targetRect.height / 2,
            left: targetRect.x + targetRect.width / 2,
          }}
        >
          <motion.div
            className="w-8 h-8 -translate-x-1/2 -translate-y-1/2"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            <div className="w-full h-full rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}