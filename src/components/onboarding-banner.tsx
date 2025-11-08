import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  X,
  Sparkles,
  Search,
  MousePointerClick,
  Layers,
  ArrowRight,
  PlayCircle,
  CheckCircle
} from 'lucide-react'

interface OnboardingBannerProps {
  onComplete: () => void
  onStartTour: () => void
}

export function OnboardingBanner({ onComplete, onStartTour }: OnboardingBannerProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      icon: <Search className="h-8 w-8" />,
      title: 'Powerful Search',
      description: 'Find projects instantly with our smart search. Try pressing ⌘K!',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <MousePointerClick className="h-8 w-8" />,
      title: '3D Interactive Cards',
      description: 'Click cards to flip them and reveal actions. Hover for 3D effects!',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Layers className="h-8 w-8" />,
      title: 'Multiple Views',
      description: 'Switch between Grid and Dashboard views to work your way.',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative overflow-hidden"
    >
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              {/* Step indicator */}
              <div className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                <span className="text-sm font-medium text-muted-foreground">
                  Welcome! Let's get you started
                </span>
              </div>

              {/* Progress dots */}
              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentStep
                        ? 'w-8 bg-primary'
                        : index < currentStep
                        ? 'w-2 bg-primary/50'
                        : 'w-2 bg-muted'
                    }`}
                    animate={{
                      scale: index === currentStep ? [1, 1.2, 1] : 1,
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: index === currentStep ? Infinity : 0,
                      repeatDelay: 2,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSkip}
                className="text-muted-foreground"
              >
                Skip
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSkip}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Step content */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-6 flex items-start gap-8"
          >
            {/* Icon with gradient background */}
            <div className="relative">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${steps[currentStep].color} p-4 text-white shadow-lg`}
              >
                {steps[currentStep].icon}
              </div>
              <motion.div
                className="absolute inset-0 rounded-2xl bg-white/20"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </div>

            {/* Text content */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">{steps[currentStep].title}</h3>
              <p className="text-muted-foreground">{steps[currentStep].description}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {currentStep === steps.length - 1 ? (
                <>
                  <Button
                    variant="outline"
                    onClick={onStartTour}
                    className="gap-2"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Take a Tour
                  </Button>
                  <Button onClick={handleNext} className="gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Get Started
                  </Button>
                </>
              ) : (
                <Button onClick={handleNext} className="gap-2">
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${currentStep * 33}% 50%, rgba(var(--primary-rgb), 0.1) 0%, transparent 70%)`,
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />
    </motion.div>
  )
}