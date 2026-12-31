export default function ProjectDetailLoading() {
  return (
    <div aria-busy="true">
      {/* Top indeterminate emerald scanner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2px] overflow-hidden bg-[#059669]/12 dark:bg-[#2EE686]/12"
      >
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      {/* Hero skeleton */}
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] pb-14 pt-8 dark:border-white/10 dark:bg-[#070B0F] sm:pb-20 sm:pt-12">
        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#D7E3DD] pb-2.5 dark:border-white/10 sm:mb-8 sm:pb-4">
            <div className="h-3.5 w-24 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
            <div className="h-3.5 w-36 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>

          {/* Split Showcase + Unboxed Summary Skeleton */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-3 lg:col-span-7">
              <div className="aspect-[16/9] w-full animate-pulse rounded-2xl border border-[#CFE0D8] bg-[#E6EFEA] shadow-card dark:border-white/12 dark:bg-[#081016]" />

              <div className="flex items-center gap-2.5 py-1">
                <div className="aspect-[16/10] w-24 shrink-0 animate-pulse rounded-xl bg-[#E6EFEA] dark:bg-[#0A1118] sm:w-28" />
                <div className="aspect-[16/10] w-24 shrink-0 animate-pulse rounded-xl bg-[#E6EFEA] dark:bg-[#0A1118] sm:w-28" />
                <div className="aspect-[16/10] w-24 shrink-0 animate-pulse rounded-xl bg-[#E6EFEA] dark:bg-[#0A1118] sm:w-28" />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="flex gap-2">
                <div className="h-6 w-28 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]/70" />
                <div className="h-6 w-20 animate-pulse rounded-full bg-white dark:bg-[#101820]" />
              </div>
              <div className="h-9 w-4/5 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10" />
              <div className="space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              </div>
              <div className="flex gap-2 border-y border-[#D7E3DD] py-3 dark:border-white/10">
                <div className="h-4 w-24 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-20 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <div className="h-6 w-16 animate-pulse rounded-md bg-white dark:bg-[#101820]" />
                <div className="h-6 w-20 animate-pulse rounded-md bg-white dark:bg-[#101820]" />
                <div className="h-6 w-14 animate-pulse rounded-md bg-white dark:bg-[#101820]" />
              </div>
              <div className="flex gap-2.5 pt-1">
                <div className="h-10 w-28 animate-pulse rounded-xl bg-[#059669]/25 dark:bg-[#2EE686]/20" />
                <div className="h-10 w-32 animate-pulse rounded-xl border border-[#C6D6CE] bg-white dark:border-white/12 dark:bg-[#101820]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body skeleton (boxless) */}
      <section className="bg-[#F7FBF9] py-10 dark:bg-[#090E13] sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-4 lg:col-span-8">
            <div className="mb-6 h-4 w-44 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
            <div className="h-7 w-2/3 animate-pulse rounded-lg bg-[#DDE9E3] dark:bg-white/10" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
              <div className="h-4 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
            </div>
            <div className="h-7 w-1/2 animate-pulse rounded-lg bg-[#DDE9E3] pt-4 dark:bg-white/10" />
            <div className="space-y-2.5">
              <div className="h-4 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
              <div className="h-4 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
            </div>
          </div>

          <div className="space-y-5 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92">
              <div className="border-b border-[#DDE9E3] bg-[#EFF6F2] px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="h-3 w-28 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
              </div>
              <div className="space-y-4 p-5">
                <div className="h-4 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                <div className="flex flex-wrap gap-1.5 pt-2">
                  <div className="h-6 w-16 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-6 w-20 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-6 w-14 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
