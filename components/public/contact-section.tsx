"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import type { Profile } from "@/types/database";
import { ContactForm } from "@/components/public/contact-form";
import { PageBackBar } from "@/components/public/page-back-bar";
import { FadeIn } from "@/components/shared/motion-primitives";

function splitHeading(heading: string): { lead: string; accent: string } {
  const words = heading.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return { lead: "", accent: heading.trim() };
  const accent = words.pop() ?? "";
  return { lead: words.join(" "), accent };
}

export function ContactSection({
  profile,
  isStandalonePage = false,
}: {
  profile: Profile;
  isStandalonePage?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const rawHeading = isStandalonePage
    ? `Contact ${profile.full_name}`
    : profile.contact_heading || "Let's start a conversation";
  const { lead, accent } = splitHeading(rawHeading);
  const showLocation = Boolean(
    profile.location && !profile.location.startsWith("[")
  );
  const hasContactDetails = Boolean(
    profile.email || profile.phone || showLocation
  );

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="contact"
      className={`hero-grid relative overflow-x-clip border-b border-border bg-[#F4F9F6] text-[#0B1411] transition-colors duration-200 dark:border-white/10 dark:bg-[#070B0F] dark:text-[#F3F6F8] ${
        isStandalonePage
          ? "min-h-[calc(100vh-4rem)] pb-16 pt-10 sm:pb-24 sm:pt-14"
          : "py-16 sm:py-24 lg:py-28"
      }`}
    >
      {/* Subtle Ambient Emerald Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/4 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[120px] dark:bg-[#2EE686]/8"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full bg-[#059669]/8 blur-[120px] dark:bg-[#2EE686]/6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F9F6]/65 via-transparent to-[#F4F9F6]/90 dark:from-[#070B0F]/60 dark:via-transparent dark:to-[#070B0F]/90"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 xl:px-16">
        {isStandalonePage && (
          <PageBackBar
            href="/"
            label="Back to Home"
            mobileCrumb="// Contact"
            crumb="CONNECT // /contact"
          />
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
          {/* Left Column: Heading & Direct Contact Details */}
          <FadeIn className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-[#059669]/25 bg-[#ECFDF5] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#047857] shadow-xs dark:border-[#2EE686]/35 dark:bg-[#0D211B]/85 dark:text-[#2EE686] dark:shadow-none">
                08 {"//"} CONTACT
              </div>

              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0B1411] dark:text-white sm:text-4xl lg:text-[2.6rem]">
                {lead ? `${lead} ` : null}
                <span className="relative inline-block text-[#059669] dark:text-[#2EE686]">
                  <span>{accent}</span>
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1.5 left-0 h-3 w-full text-[#059669] dark:text-[#2EE686]"
                  >
                    <motion.path
                      d="M2 8.5C48 2.5 130 2.5 178 7.5"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      initial={
                        prefersReducedMotion
                          ? { pathLength: 1 }
                          : { pathLength: 0 }
                      }
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </svg>
                </span>
              </h2>

              {profile.contact_description && (
                <p className="max-w-lg text-[15px] leading-[1.7] text-[#3F524B] dark:text-[#98A4B3]">
                  {profile.contact_description}
                </p>
              )}
            </div>

            {hasContactDetails && (
              <div className="space-y-3">
                {profile.email && (
                  <div className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#CFE0D8] bg-white/95 p-3.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/45 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/40 sm:flex-nowrap sm:p-4">
                    <a
                      href={`mailto:${profile.email}`}
                      className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#059669]/20 bg-[#ECFDF5] text-[#059669] transition-colors group-hover:border-[#059669]/40 dark:border-[#2EE686]/25 dark:bg-[#0D211B] dark:text-[#2EE686] dark:group-hover:border-[#2EE686]/45">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#566C63] dark:text-[#8A96A8]">
                          Email
                        </p>
                        <p className="truncate text-sm font-semibold text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#2EE686]">
                          {profile.email}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        copiedEmail ? "Email copied" : "Copy email address"
                      }
                      className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] font-medium transition-all duration-200 ${
                        copiedEmail
                          ? "border-[#059669]/40 bg-[#ECFDF5] text-[#047857] dark:border-[#2EE686]/40 dark:bg-[#0D211B] dark:text-[#2EE686]"
                          : "border-[#D5E2DC] bg-[#F4F9F6] text-[#3F524B] hover:border-[#059669]/45 hover:text-[#047857] dark:border-white/12 dark:bg-[#101820] dark:text-[#C5CFD9] dark:hover:border-[#2EE686]/45 dark:hover:text-[#2EE686]"
                      }`}
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {profile.phone && (
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#CFE0D8] bg-white/95 p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/45 dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg dark:hover:border-[#2EE686]/40"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#059669]/20 bg-[#ECFDF5] text-[#059669] transition-colors group-hover:border-[#059669]/40 dark:border-[#2EE686]/25 dark:bg-[#0D211B] dark:text-[#2EE686] dark:group-hover:border-[#2EE686]/45">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#566C63] dark:text-[#8A96A8]">
                          Phone
                        </p>
                        <p className="truncate font-mono text-sm font-medium text-[#0B1411] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#2EE686]">
                          {profile.phone}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B8178] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#059669] dark:text-[#64748B] dark:group-hover:text-[#2EE686]" />
                  </a>
                )}

                {showLocation && (
                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#CFE0D8] bg-white/95 p-4 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-lg">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#059669]/20 bg-[#ECFDF5] text-[#059669] dark:border-[#2EE686]/25 dark:bg-[#0D211B] dark:text-[#2EE686]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#566C63] dark:text-[#8A96A8]">
                        Location
                      </p>
                      <p className="truncate text-sm font-medium text-[#0B1411] dark:text-white">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </FadeIn>

          {/* Right Column: Elevated Contact Form Card */}
          <FadeIn delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#CFE0D8] bg-white/95 shadow-card dark:border-white/12 dark:bg-[#0C1319]/92 dark:shadow-xl">
              {/* Top Emerald Accent Hairline */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-[#059669] via-[#10B981]/60 to-transparent dark:from-[#2EE686] dark:via-[#2EE686]/50"
              />

              <div className="border-b border-[#E4EEE9] bg-[#F1F7F4]/80 px-5 py-3.5 dark:border-white/10 dark:bg-white/[0.025] sm:px-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A5E56] dark:text-[#8A96A8]">
                  Send a Message
                </p>
              </div>

              <div className="p-5 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
