export default function BlogLoading() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#F4F9F6] pb-16 pt-8 transition-colors duration-200 dark:bg-[#070B0F] sm:pb-24 sm:pt-12"
    >
      {/* Top indeterminate emerald scanner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2px] overflow-hidden bg-[#059669]/12 dark:bg-[#2EE686]/12"
      >
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#D7E3DD] pb-3 dark:border-white/10 sm:mb-8 sm:pb-4">
          <div className="h-3.5 w-24 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
          <div className="h-3.5 w-24 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
        </div>

        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <div className="h-6 w-28 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
          <div className="h-10 w-64 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
          <div className="h-4 w-full max-w-lg animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-8 flex flex-col gap-4 border-b border-[#D7E3DD] pb-6 dark:border-white/10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <div className="h-8 w-24 animate-pulse rounded-lg bg-[#DDE9E3] dark:bg-white/10" />
            <div className="h-8 w-28 animate-pulse rounded-lg bg-[#E3EEE8] dark:bg-white/[0.06]" />
            <div className="h-8 w-20 animate-pulse rounded-lg bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>
          <div className="h-9 w-full animate-pulse rounded-lg border border-[#CFE0D8] bg-white dark:border-white/12 dark:bg-[#0C1319] md:w-72" />
        </div>

        {/* 3-Column Article Cards Skeleton */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92"
            >
              <div className="aspect-[16/9] w-full animate-pulse border-b border-[#DDE9E3] bg-[#E6EFEA] dark:border-white/10 dark:bg-[#0A1118]" />
              <div className="space-y-3 p-4 sm:p-5">
                <div className="h-5 w-24 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]/70" />
                <div className="h-5 w-4/5 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  <div className="h-3.5 w-3/4 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                </div>
                <div className="flex items-center justify-between border-t border-[#E4EEE9] pt-3.5 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 animate-pulse rounded-full bg-[#DDE9E3] dark:bg-white/10" />
                    <div className="h-3 w-28 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  </div>
                  <div className="h-3.5 w-10 animate-pulse rounded bg-[#059669]/20 dark:bg-[#2EE686]/20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
