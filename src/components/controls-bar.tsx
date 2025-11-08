import { useCallback, useEffect, useState } from 'react'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { AddProjectButton } from '@/components/add-project-button'
import { debounce } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  X,
  Grid3X3,
  LayoutDashboard,
  List,
  SortAsc,
  SortDesc,
  Filter,
  Moon,
  Sun,
  HelpCircle,
  Play,
  Maximize2,
  Minimize2,
  ChevronDown
} from 'lucide-react'

export function ControlsBar() {
  const {
    viewMode,
    setViewMode,
    isDarkMode,
    toggleDarkMode,
    searchQuery,
    setSearchQuery,
    sortOption,
    setSortOption,
    densityMode,
    setDensityMode,
    setShowHelpDrawer,
    setShowTour
  } = useAppStore()

  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [showSearchHint, setShowSearchHint] = useState(false)
  const [showSortMenu, setShowSortMenu] = useState(false)

  // Debounced search update
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      setSearchQuery(query)
    }, 300),
    [setSearchQuery]
  )

  useEffect(() => {
    debouncedSearch(localSearchQuery)
  }, [localSearchQuery, debouncedSearch])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K for search focus
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        document.getElementById('search-input')?.focus()
      }
      // Cmd/Ctrl + / for help
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault()
        setShowHelpDrawer(true)
      }
      // Cmd/Ctrl + G for grid view
      if ((e.metaKey || e.ctrlKey) && e.key === 'g') {
        e.preventDefault()
        setViewMode('grid')
      }
      // Cmd/Ctrl + D for dashboard view
      if ((e.metaKey || e.ctrlKey) && e.key === 'd') {
        e.preventDefault()
        setViewMode('dashboard')
      }
      // ESC to close sort menu
      if (e.key === 'Escape') {
        setShowSortMenu(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setShowHelpDrawer, setViewMode])

  const getSortLabel = () => {
    switch (sortOption) {
      case 'name-asc': return 'A → Z'
      case 'name-desc': return 'Z → A'
      case 'status': return 'Status'
      case 'updated': return 'Recent'
      default: return 'Sort'
    }
  }

  return (
    <motion.div
      className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="container mx-auto px-4 py-4">
        {/* Main Controls Row */}
        <div className="flex items-center justify-between gap-4">
          {/* Left: Search */}
          <div className="flex-1 max-w-md relative">
            <div className={cn(
              'relative flex items-center rounded-lg border-2 transition-all duration-200',
              isSearchFocused
                ? 'border-[#FFB71B] ring-4 ring-[#FFB71B]/20 shadow-lg'
                : 'border-border/50 hover:border-[#FFB71B]/50'
            )}>
              <Search className={cn(
                'absolute left-3 h-4 w-4 transition-colors',
                isSearchFocused ? 'text-[#FFB71B]' : 'text-muted-foreground'
              )} />
              <input
                id="search-input"
                type="text"
                placeholder="Search projects, tags, or owners..."
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                onFocus={() => {
                  setIsSearchFocused(true)
                  setShowSearchHint(true)
                  setTimeout(() => setShowSearchHint(false), 3000)
                }}
                onBlur={() => setIsSearchFocused(false)}
                className={cn(
                  'w-full bg-transparent pl-10 pr-10 py-2.5 text-sm font-medium',
                  'placeholder:text-muted-foreground/60',
                  'focus:outline-none'
                )}
              />
              {localSearchQuery && (
                <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={() => setLocalSearchQuery('')}
                  className="absolute right-3 p-1 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              )}
            </div>

            {/* Search hint */}
            <AnimatePresence>
              {showSearchHint && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 left-0 px-3 py-1.5 bg-[#FFB71B]/10 border border-[#FFB71B]/30 text-xs rounded-md flex items-center gap-2"
                >
                  <span className="text-foreground/80">Press</span>
                  <kbd className="px-2 py-0.5 bg-background rounded border font-mono">⌘K</kbd>
                  <span className="text-foreground/80">to focus</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: View Controls */}
          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-accent/50 rounded-lg p-1 border">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={cn(
                  "gap-2 transition-all",
                  viewMode === 'grid' && 'bg-[#FFB71B] hover:bg-[#FFB71B]/90 text-white'
                )}
              >
                <Grid3X3 className="h-4 w-4" />
                <span className="hidden md:inline">Grid</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={cn(
                  "gap-2 transition-all",
                  viewMode === 'list' && 'bg-[#FFB71B] hover:bg-[#FFB71B]/90 text-white'
                )}
              >
                <List className="h-4 w-4" />
                <span className="hidden md:inline">List</span>
              </Button>
              <Button
                variant={viewMode === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('dashboard')}
                className={cn(
                  "gap-2 transition-all",
                  viewMode === 'dashboard' && 'bg-[#FFB71B] hover:bg-[#FFB71B]/90 text-white'
                )}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </div>

            {/* Density Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDensityMode(densityMode === 'comfortable' ? 'compact' : 'comfortable')}
              title={`Switch to ${densityMode === 'comfortable' ? 'compact' : 'comfortable'} view`}
              className="gap-2"
            >
              {densityMode === 'comfortable' ? (
                <>
                  <Minimize2 className="h-4 w-4" />
                  <span className="hidden lg:inline">Compact</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4" />
                  <span className="hidden lg:inline">Comfortable</span>
                </>
              )}
            </Button>
          </div>

          {/* Right: Settings & Actions */}
          <div className="flex items-center gap-2">
            {/* Add Project Button */}
            <AddProjectButton variant="toolbar" />

            {/* Divider */}
            <div className="h-8 w-px bg-border hidden lg:block" />

            {/* Sort Dropdown */}
            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSortMenu(!showSortMenu)}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                <span className="hidden sm:inline">{getSortLabel()}</span>
                <ChevronDown className={cn(
                  "h-3 w-3 transition-transform",
                  showSortMenu && "rotate-180"
                )} />
              </Button>

              <AnimatePresence>
                {showSortMenu && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowSortMenu(false)}
                    />

                    {/* Dropdown Menu */}
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full mt-2 right-0 bg-popover rounded-lg shadow-xl border-2 p-1.5 min-w-[180px] z-50"
                    >
                      <div className="text-xs font-semibold text-muted-foreground px-3 py-1.5">
                        Sort By
                      </div>
                      <button
                        onClick={() => {
                          setSortOption('name-asc')
                          setShowSortMenu(false)
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors',
                          sortOption === 'name-asc' && 'bg-[#FFB71B]/10 text-[#FFB71B] font-medium'
                        )}
                      >
                        <SortAsc className="h-4 w-4" />
                        Name (A → Z)
                      </button>
                      <button
                        onClick={() => {
                          setSortOption('name-desc')
                          setShowSortMenu(false)
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors',
                          sortOption === 'name-desc' && 'bg-[#FFB71B]/10 text-[#FFB71B] font-medium'
                        )}
                      >
                        <SortDesc className="h-4 w-4" />
                        Name (Z → A)
                      </button>
                      <div className="h-px bg-border my-1.5" />
                      <button
                        onClick={() => {
                          setSortOption('status')
                          setShowSortMenu(false)
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors',
                          sortOption === 'status' && 'bg-[#FFB71B]/10 text-[#FFB71B] font-medium'
                        )}
                      >
                        <Filter className="h-4 w-4" />
                        By Status
                      </button>
                      <button
                        onClick={() => {
                          setSortOption('updated')
                          setShowSortMenu(false)
                        }}
                        className={cn(
                          'w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors',
                          sortOption === 'updated' && 'bg-[#FFB71B]/10 text-[#FFB71B] font-medium'
                        )}
                      >
                        <SortDesc className="h-4 w-4" />
                        Recently Updated
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Divider */}
            <div className="h-8 w-px bg-border hidden sm:block" />

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              title="Toggle theme"
              className="relative overflow-hidden"
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDarkMode ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDarkMode ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </motion.div>
            </Button>

            {/* Help Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowHelpDrawer(true)}
              title="Help & Shortcuts"
              className="relative"
            >
              <HelpCircle className="h-4 w-4" />
            </Button>

            {/* Tour Button */}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowTour(true)}
              title="Start guided tour"
              className="hidden sm:flex"
            >
              <Play className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Active filters indicator */}
        <AnimatePresence>
          {(localSearchQuery || sortOption !== 'name-asc') && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 pt-3 border-t flex items-center gap-2 text-sm flex-wrap"
            >
              <span className="text-muted-foreground font-medium">Active:</span>
              {localSearchQuery && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFB71B]/10 border border-[#FFB71B]/30 text-[#FFB71B] rounded-full font-medium"
                >
                  <Search className="h-3 w-3" />
                  "{localSearchQuery}"
                  <button
                    onClick={() => setLocalSearchQuery('')}
                    className="ml-1 hover:bg-[#FFB71B]/20 rounded-full p-0.5 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </motion.span>
              )}
              {sortOption !== 'name-asc' && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent border rounded-full font-medium"
                >
                  <Filter className="h-3 w-3" />
                  {getSortLabel()}
                  <button
                    onClick={() => setSortOption('name-asc')}
                    className="ml-1 hover:bg-accent-foreground/10 rounded-full p-0.5 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </motion.span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
