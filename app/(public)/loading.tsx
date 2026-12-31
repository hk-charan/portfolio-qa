import {
  AboutSkeleton,
  HeroSkeleton,
  ProjectsSkeleton,
  SkillsSkeleton,
} from "@/components/public/section-skeletons";

export default function HomeLoading() {
  return (
    <div aria-busy="true">
      {/* Top indeterminate emerald scanner hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-16 z-30 h-[2px] overflow-hidden bg-[#059669]/12 dark:bg-[#2EE686]/12"
      >
        <div className="animate-scan-sweep h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-[#059669] to-transparent dark:via-[#2EE686]" />
      </div>

      <HeroSkeleton />
      <AboutSkeleton />
      <SkillsSkeleton />
      <ProjectsSkeleton />
    </div>
  );
}
