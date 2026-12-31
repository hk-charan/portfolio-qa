import { PortraitScannerBackdrop } from "@/components/public/portrait-scanner-backdrop";

export function HeroSkeleton() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-border bg-[#F4F9F6] text-[#0B1411] dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8]"
    >
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* 1. LEFT COLUMN — Portrait HUD Scanner */}
          <div className="lg:col-span-3">
            <div className="relative mx-auto w-full max-w-[310px] overflow-hidden rounded-2xl border border-[#059669]/25 bg-gradient-to-b from-[#DFF2E9] via-[#EDF7F2] to-[#F7FBF9] shadow-[0_22px_50px_-16px_rgba(5,150,105,0.22)] dark:border-[#2EE686]/25 dark:from-[#0E201D] dark:via-[#0B1618] dark:to-[#081014] lg:max-w-none">
              <div className="relative aspect-[3/4] w-full">
                <PortraitScannerBackdrop />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#F4F9F6]/95 via-[#F4F9F6]/55 to-transparent dark:from-[#070B0F] dark:via-[#070B0F]/65"
                />
              </div>

              <div className="absolute inset-x-3.5 bottom-3.5 z-[3] space-y-2 rounded-xl border border-[#059669]/18 bg-white/90 px-3.5 py-3 backdrop-blur-md dark:border-white/12 dark:bg-[#091016]/90">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#059669]/50 dark:bg-[#2EE686]/50" />
                  <div className="h-2.5 w-32 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                </div>
                <div className="ml-4 h-2.5 w-40 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
              </div>
            </div>
          </div>

          {/* 2. CENTER COLUMN — Role pill, Headline, Intro, CTAs, Socials */}
          <div className="space-y-6 lg:col-span-5 lg:space-y-7">
            <div className="h-7 w-52 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />

            <div className="space-y-3">
              <div className="h-10 w-11/12 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
              <div className="h-10 w-4/5 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-12" />
              <div className="h-10 w-3/5 animate-pulse rounded-xl bg-[#059669]/20 dark:bg-[#2EE686]/20 sm:h-12" />
            </div>

            <div className="max-w-lg space-y-2.5">
              <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <div className="h-11 w-36 animate-pulse rounded-lg bg-[#059669]/25 dark:bg-[#2EE686]/20" />
                <div className="h-5 w-40 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.05]" />
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="h-10 w-32 animate-pulse rounded-lg border border-[#C6D6CE] bg-white dark:border-white/12 dark:bg-[#101820]" />
                <div className="h-10 w-28 animate-pulse rounded-lg border border-[#C6D6CE] bg-white dark:border-white/12 dark:bg-[#101820]" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <div className="h-4 w-16 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-16 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-14 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
            </div>
          </div>

          {/* 3. RIGHT COLUMN — 4 Zigzag Pipeline Cards + Terminal */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex flex-col gap-5">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`flex w-[86%] items-center gap-3.5 rounded-xl border border-[#D5E2DC] bg-white/90 px-4 py-3 dark:border-white/12 dark:bg-[#0C1319]/90 ${
                    i % 2 === 1 ? "ml-auto" : "mr-auto"
                  }`}
                >
                  <div className="h-8 w-8 shrink-0 animate-pulse rounded-lg bg-[#EDF4F0] dark:bg-white/[0.06]" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-3 w-28 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                    <div className="h-2.5 w-3/4 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-[#CFE0D8] bg-white/95 p-4 dark:border-white/12 dark:bg-[#0C1319]/95">
              <div className="space-y-2.5">
                <div className="h-3 w-3/5 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                <div className="h-2.5 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                <div className="h-2.5 w-2/3 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-column hero_metrics strip */}
      <div className="border-t border-[#D7E3DD] bg-[#F7FBF9]/80 dark:border-white/10 dark:bg-[#090E13]/80">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-[#DCE7E2] dark:divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-2 px-6 py-5 sm:px-8">
              <div className="h-7 w-20 animate-pulse rounded-lg bg-[#DDE9E3] dark:bg-white/10" />
              <div className="h-3 w-32 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSkeleton() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-16 dark:border-white/10 dark:bg-[#090E13] sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left column */}
          <div className="space-y-7 lg:col-span-5">
            <div className="space-y-4">
              <div className="h-6 w-36 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
              <div className="space-y-2.5">
                <div className="h-9 w-full animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-10" />
                <div className="h-9 w-4/5 animate-pulse rounded-xl bg-[#059669]/20 dark:bg-[#2EE686]/20 sm:h-10" />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white shadow-card dark:border-white/12 dark:bg-[#0C1319]/95">
              <div className="flex items-center justify-between border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="h-3 w-28 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
                <div className="h-4 w-16 animate-pulse rounded bg-[#ECFDF5] dark:bg-[#0D241C]" />
              </div>
              <div className="divide-y divide-[#E4EEE9] px-4 dark:divide-white/8">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="h-3 w-20 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                    <div className="h-3.5 w-32 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-7 lg:col-span-7">
            <div className="space-y-3 rounded-2xl border border-[#CFE0D8] bg-white/95 p-6 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 sm:p-8">
              <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-[#D5E2DC] bg-white/95 p-4 dark:border-white/12 dark:bg-[#0C1319]/90"
                >
                  <div className="h-5 w-5 shrink-0 animate-pulse rounded-full bg-[#059669]/20 dark:bg-[#2EE686]/20" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-3/4 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                    <div className="h-3 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="h-11 w-40 animate-pulse rounded-lg bg-[#059669]/25 dark:bg-[#2EE686]/20" />
              <div className="h-11 w-36 animate-pulse rounded-lg border border-[#C6D6CE] bg-white dark:border-white/12 dark:bg-[#101820]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSkeleton() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-16 dark:border-white/10 dark:bg-[#070B0F] sm:py-20"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-10 flex flex-col gap-8 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-4">
            <div className="h-6 w-40 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
            <div className="h-10 w-72 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-11" />
            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#CFE0D8] bg-white/90 p-1.5 dark:border-white/12 dark:bg-[#0C1319]/90">
            <div className="h-8 w-16 animate-pulse rounded-xl bg-[#059669]/20 dark:bg-[#2EE686]/20" />
            <div className="h-8 w-24 animate-pulse rounded-xl bg-[#E3EEE8] dark:bg-white/[0.06]" />
            <div className="h-8 w-28 animate-pulse rounded-xl bg-[#E3EEE8] dark:bg-white/[0.06]" />
            <div className="h-8 w-20 animate-pulse rounded-xl bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border border-[#D5E2DC] bg-white/95 px-4 py-3.5 dark:border-white/12 dark:bg-[#0C1319]/90"
            >
              <div className="h-8 w-8 shrink-0 animate-pulse rounded-lg bg-[#EDF4F0] dark:bg-[#101820]" />
              <div className="h-3.5 flex-1 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSkeleton() {
  return (
    <section
      aria-busy="true"
      className="hero-grid relative overflow-hidden border-b border-border bg-[#F7FBF9] py-20 dark:border-white/10 dark:bg-[#090E13] sm:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
          <div className="max-w-xl space-y-4">
            <div className="h-6 w-36 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
            <div className="h-10 w-64 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10 sm:h-11" />
            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
          </div>
          <div className="h-11 w-44 animate-pulse rounded-lg border border-[#C6D6CE] bg-white dark:border-white/12 dark:bg-[#101820]" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92"
            >
              <div className="flex items-center justify-between border-b border-[#DDE9E3] bg-[#EFF6F2] px-4 py-2 dark:border-white/10 dark:bg-white/[0.03]">
                <div className="h-3 w-24 animate-pulse rounded bg-[#D7E3DD] dark:bg-white/10" />
                <div className="h-4 w-20 animate-pulse rounded-full bg-[#ECFDF5] dark:bg-[#0D211B]" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#DDE9E3] bg-[#E6EFEA] dark:border-white/10 dark:bg-[#0A1118]">
                <div className="absolute inset-x-0 top-0 h-[2px] overflow-hidden bg-[#059669]/15 dark:bg-[#2EE686]/15">
                  <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
                </div>
                <div className="h-full w-full animate-pulse bg-[#E6EFEA] dark:bg-[#0A1118]" />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="h-5 w-3/4 animate-pulse rounded-md bg-[#DDE9E3] dark:bg-white/10" />
                <div className="mt-3 space-y-1.5">
                  <div className="h-3.5 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                  <div className="h-3.5 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                </div>
                <div className="mt-4 flex gap-1.5">
                  <div className="h-5 w-14 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-5 w-16 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                  <div className="h-5 w-12 animate-pulse rounded-md bg-[#EDF4F0] dark:bg-[#101820]" />
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E4EEE9] pt-4 dark:border-white/10">
                  <div className="h-3.5 w-20 animate-pulse rounded bg-[#059669]/20 dark:bg-[#2EE686]/20" />
                  <div className="flex gap-2">
                    <div className="h-4 w-4 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/10" />
                    <div className="h-4 w-4 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/10" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPageSkeleton() {
  return (
    <div aria-busy="true">
      <section className="hero-grid relative overflow-hidden border-b border-border bg-[#F4F9F6] py-16 dark:border-white/10 dark:bg-[#070B0F] sm:py-24">
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
            {/* Left Portrait HUD Frame */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#059669]/25 bg-gradient-to-b from-[#DFF2E9] via-[#EDF7F2] to-[#F7FBF9] shadow-[0_22px_50px_-16px_rgba(5,150,105,0.22)] dark:border-[#2EE686]/25 dark:from-[#0E201D] dark:via-[#0B1618] dark:to-[#081014] lg:max-w-none">
                <div className="relative aspect-[3/4] w-full">
                  <PortraitScannerBackdrop />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#F4F9F6]/95 via-[#F4F9F6]/55 to-transparent dark:from-[#070B0F] dark:via-[#070B0F]/65"
                  />
                </div>
                <div className="absolute inset-x-3.5 bottom-3.5 z-[3] space-y-2 rounded-xl border border-[#059669]/18 bg-white/90 px-3.5 py-3 backdrop-blur-md dark:border-white/12 dark:bg-[#091016]/90">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#059669]/50 dark:bg-[#2EE686]/50" />
                    <div className="h-2.5 w-32 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                  </div>
                  <div className="ml-4 h-2.5 w-44 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                </div>
              </div>
            </div>

            {/* Right Bio Column */}
            <div className="space-y-8 lg:col-span-8">
              <div className="space-y-4">
                <div className="h-6 w-44 animate-pulse rounded-full border border-[#CFE0D8] bg-[#ECFDF5] dark:border-[#2EE686]/25 dark:bg-[#0D211B]/70" />
                <div className="h-12 w-3/4 animate-pulse rounded-xl bg-[#DDE9E3] dark:bg-white/10" />
                <div className="max-w-2xl space-y-2">
                  <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                  <div className="h-4 w-5/6 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-[#CFE0D8] bg-white/95 p-6 shadow-card dark:border-white/12 dark:bg-[#0C1319]/90 sm:p-8">
                <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-full animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-11/12 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-[#E3EEE8] dark:bg-white/[0.06]" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[0, 1].map((i) => (
                  <div
                    key={i}
                    className="space-y-3 rounded-xl border border-[#D5E2DC] bg-white/95 p-5 dark:border-white/12 dark:bg-[#0C1319]/90"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 animate-pulse rounded-lg bg-[#ECFDF5] dark:bg-[#0D211B]" />
                      <div className="h-3.5 w-32 animate-pulse rounded bg-[#DDE9E3] dark:bg-white/10" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-3.5 w-full animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                      <div className="h-3.5 w-4/5 animate-pulse rounded bg-[#E6EFEA] dark:bg-white/[0.06]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsSkeleton />
    </div>
  );
}
