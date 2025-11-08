export function HeroBanner() {
  return (
    <section className="relative overflow-hidden">

      {/* Content Container - Compact */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        <div className="text-center max-w-5xl mx-auto">
          {/* Main Headline - Compact */}
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 leading-tight">
            <span className="text-gray-900 dark:text-white">Demos, PRDs & Code </span>
            <span className="text-[#FFB71B]">All in One Place</span>
          </h1>

          {/* Subtitle - Compact */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Technical showcase with live demos, PRDs, and codebase documentation
          </p>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent pointer-events-none" />
    </section>
  )
}
