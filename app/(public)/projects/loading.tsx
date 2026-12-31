export default function ProjectsLoading() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#F4F9F6] py-16 transition-colors duration-200 dark:bg-[#070B0F] sm:py-24"
    >
      {/* Top indeterminate emerald scanner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2px] overflow-hidden bg-[#059669]/12 dark:bg-[#2EE686]/12"
      >
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header wireframe */}
        <div className="mb-12 max-w-2xl space-y-4">
          <div className="h-6 w-36 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
          <div className="space-y-2 pt-1">
            <div className="h-4 w-full animate-pulse rounded-md bg-[#E3EEE8] dark:bg-white/[0.06]" />
            <div className="h-4 w-2/3 animate-pulse rounded-md bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>
        </div>

        {/* Filter dock wireframe */}
        <div className="mb-8 flex flex-col gap-4 border-b border-[#D7E3DD] pb-6 dark:border-white/10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#CFE0D8] bg-white/90 p-1.5 dark:border-white/12 dark:bg-[#0C1319]/90">
            <div className="h-8 w-16 animate-pulse rounded-xl bg-[#059669]/20 dark:bg-[#2EE686]/20" />
            <div className="h-8 w-28 animate-pulse rounded-xl bg-[#E3EEE8] dark:bg-white/[0.06]" />
            <div className="h-8 w-24 animate-pulse rounded-xl bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-7 w-14 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]/70" />
            <div className="h-10 w-full animate-pulse rounded-lg border border-[#CFE0D8] bg-white dark:border-white/12 dark:bg-[#0C1319] sm:w-72" />
          </div>
        </div>

        {/* 3-column card skeleton grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92"
            >
              <div className="flex items-center justify-between border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="h-3 w-24 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
                <div className="h-4 w-20 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]" />
              </div>
              <div className="aspect-[16/10] w-full animate-pulse border-b border-[#DDE9E3] bg-[#E6EFEA] dark:border-white/10 dark:bg-[#0A1118]" />
              <div className="space-y-3 p-5 sm:p-6">
                <div className="h-5 w-3/4 animate-pulse rounded-md bg-[#DDE9E3] dark:bg-white/10" />
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  <div className="h-3.5 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                </div>
                <div className="flex gap-1.5 pt-2">
                  <div className="h-5 w-14 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-5 w-16 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-5 w-12 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
