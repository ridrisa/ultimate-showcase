import React from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  X,
  Keyboard,
  Search,
  Grid3X3,
  LayoutDashboard,
  Info,
  HelpCircle,
  BookOpen,
  MessageCircle
} from 'lucide-react'

interface HelpDrawerProps {
  onClose: () => void
}

export function HelpDrawer({ onClose }: HelpDrawerProps) {
  const shortcuts = [
    { keys: ['⌘', 'K'], action: 'Focus search', icon: <Search className="h-4 w-4" /> },
    { keys: ['⌘', 'G'], action: 'Grid view', icon: <Grid3X3 className="h-4 w-4" /> },
    { keys: ['⌘', 'D'], action: 'Dashboard view', icon: <LayoutDashboard className="h-4 w-4" /> },
    { keys: ['⌘', '/'], action: 'Show help', icon: <HelpCircle className="h-4 w-4" /> },
    { keys: ['↑', '↓', '←', '→'], action: 'Navigate grid', icon: null },
    { keys: ['Enter'], action: 'Open selected card', icon: null },
    { keys: ['Shift', 'Enter'], action: 'Open detail view', icon: null },
    { keys: ['Esc'], action: 'Close modals', icon: null },
    { keys: ['1', '2', '3', '4'], action: 'Switch tabs in detail view', icon: null },
  ]

  const faqs = [
    {
      question: 'How do I search for projects?',
      answer: 'Use the search bar at the top or press ⌘K to focus it. Search by project name, tags, owner, or description.'
    },
    {
      question: 'What are the different view modes?',
      answer: 'Grid View shows interactive 3D cards you can flip. Dashboard View provides a split-panel layout with a project list and details side by side.'
    },
    {
      question: 'How do the 3D cards work?',
      answer: 'Hover over cards to see the 3D tilt effect. Click to flip them and reveal action buttons. The cards respond to mouse movement for an interactive experience.'
    },
    {
      question: 'Can I use keyboard navigation?',
      answer: 'Yes! Use arrow keys to navigate the grid, Enter to interact with cards, and number keys to switch tabs. See the shortcuts section for all available commands.'
    },
    {
      question: 'What do the status badges mean?',
      answer: 'Live (green) = In production, In Progress (blue) = Under development, Design (purple) = Planning phase, In Pilot (orange) = Testing with limited users.'
    },
    {
      question: 'How do I view project metrics?',
      answer: 'Open any project detail and click the Metrics tab to see performance charts, KPIs, and trend analysis.'
    }
  ]

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Drawer */}
      <motion.div
        className="relative w-full max-w-md bg-card h-full shadow-2xl overflow-hidden"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-6 py-4 border-b bg-gradient-to-r from-primary/10 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <HelpCircle className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Help & Support</h2>
                  <p className="text-sm text-muted-foreground">Quick reference guide</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {/* Keyboard Shortcuts */}
            <section className="p-6 border-b">
              <div className="flex items-center gap-2 mb-4">
                <Keyboard className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold">Keyboard Shortcuts</h3>
              </div>
              <div className="space-y-2">
                {shortcuts.map((shortcut, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {shortcut.icon && (
                        <span className="text-muted-foreground">{shortcut.icon}</span>
                      )}
                      <span className="text-sm">{shortcut.action}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, i) => (
                        <React.Fragment key={i}>
                          <kbd className="px-2 py-1 text-xs bg-muted rounded border">
                            {key}
                          </kbd>
                          {i < shortcut.keys.length - 1 && (
                            <span className="text-xs text-muted-foreground">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* FAQs */}
            <section className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold">Frequently Asked Questions</h3>
              </div>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    className="space-y-2"
                  >
                    <h4 className="font-medium text-sm flex items-start gap-2">
                      <Info className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      {faq.question}
                    </h4>
                    <p className="text-sm text-muted-foreground pl-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Tips */}
            <section className="p-6 border-t">
              <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
                <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  Pro Tip
                </h4>
                <p className="text-sm text-muted-foreground">
                  Hold Shift while hovering over cards for enhanced 3D effects.
                  Try different sort options to discover projects in new ways!
                </p>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="p-4 border-t bg-muted/30">
            <p className="text-xs text-center text-muted-foreground">
              Need more help? Press <kbd className="px-1 py-0.5 bg-background rounded text-xs">⌘/</kbd> anytime
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}