export default function ExperienceLoading() {
  return (
    <div aria-busy="true">
      {/* Top indeterminate emerald scanner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2px] overflow-hidden bg-[#059669]/12 dark:bg-[#2EE686]/12"
      >
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      {/* Top Background Header Skeleton */}
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] pb-12 pt-8 dark:border-white/10 dark:bg-[#090E13] sm:pb-16 sm:pt-12">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#D7E3DD] pb-3 dark:border-white/10 sm:mb-8 sm:pb-4">
            <div className="h-3.5 w-24 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
            <div className="h-3.5 w-32 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="h-6 w-36 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
            <div className="h-10 w-4/5 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
            <div className="space-y-2 pt-1">
              <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline Skeleton */}
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-16 dark:border-white/10 dark:bg-[#070B0F] sm:py-24">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-10 max-w-xl space-y-3">
            <div className="h-6 w-36 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
            <div className="h-9 w-64 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10" />
          </div>

          <div className="space-y-5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#CFE0D8] bg-white/95 p-5 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-[#EDF4F0] dark:bg-[#101820]" />
                    <div className="space-y-2">
                      <div className="h-5 w-48 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                      <div className="h-3.5 w-36 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                    </div>
                  </div>
                  <div className="h-6 w-28 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]/70" />
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-3.5 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  <div className="h-3.5 w-5/6 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
