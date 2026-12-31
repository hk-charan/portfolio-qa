export default function ContactLoading() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative min-h-[calc(100vh-4rem)] overflow-x-clip bg-[#F4F9F6] pb-16 pt-8 transition-colors duration-200 dark:bg-[#070B0F] sm:pb-24 sm:pt-12"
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
          <div className="h-3.5 w-28 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          {/* Left Column */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="h-6 w-32 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
              <div className="h-10 w-3/4 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
              <div className="space-y-2">
                <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-4/5 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              </div>
            </div>

            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#CFE0D8] bg-white/95 p-4 dark:border-white/12 dark:bg-[#0C1319]/92"
                >
                  <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-[#ECFDF5] dark:bg-[#0D211B]" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-2.5 w-14 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                    <div className="h-4 w-44 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form Card */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92 lg:col-span-7">
            <div className="border-b border-[#E4EEE9] bg-[#F1F7F4]/80 px-5 py-3.5 dark:border-white/10 dark:bg-white/[0.025] sm:px-8">
              <div className="h-3 w-28 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
            </div>
            <div className="space-y-5 p-5 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="h-11 animate-pulse rounded-xl bg-[#F4F9F6] dark:bg-[#101820]" />
                <div className="h-11 animate-pulse rounded-xl bg-[#F4F9F6] dark:bg-[#101820]" />
              </div>
              <div className="h-11 animate-pulse rounded-xl bg-[#F4F9F6] dark:bg-[#101820]" />
              <div className="h-32 animate-pulse rounded-xl bg-[#F4F9F6] dark:bg-[#101820]" />
              <div className="h-11 w-40 animate-pulse rounded-xl bg-[#059669]/25 dark:bg-[#2EE686]/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
