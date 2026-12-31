import { Globe, Mail, ExternalLink } from "lucide-react";

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function TwitterIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.03 2a10 10 0 0 0-8.65 15l-1.35 4.92 5.05-1.32A10 10 0 1 0 12.03 2zm0 18.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .78.8-2.92-.2-.31a8.2 8.2 0 1 1 6.88 3.77zm4.5-6.13c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12s-.63.8-.78.96-.29.18-.53.06a6.73 6.73 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.71c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.29z" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.03-1.98 1.26-5.6 3.7-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.89.03-.24.37-.49 1.02-.75 4-1.74 6.67-2.89 8.01-3.45 3.81-1.58 4.6-1.85 5.12-1.86.11 0 .37.03.54.17.14.11.18.27.2.43-.01.07-.01.21-.02.31z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.56 12 3.56 12 3.56s-7.5 0-9.38.51A3.01 3.01 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.01 3.01 0 0 0 2.12 2.13c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.01 3.01 0 0 0 2.12-2.13c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
    </svg>
  );
}

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.61 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.64 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.08.08 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.07 0a.08.08 0 0 1 .08.01c.12.1.24.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.23 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03zM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42z" />
    </svg>
  );
}

function SnapchatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.75c-3.15 0-5.12 2.12-5.12 5.38 0 .74.12 1.44.23 1.98-.47.17-.92.08-1.26-.05a.7.7 0 0 0-.9.42c-.12.34.04.73.38.9.48.24 1.07.47 1.39.85.15.18.14.43-.03.69-.87 1.34-2.2 2.16-3.36 2.53a.68.68 0 0 0-.45.77c.09.39.46.63.88.72 1 .22 1.78.48 2.14.95.22.29.27.67.53.95.38.4 1.06.31 1.75.22.58-.07 1.24-.16 1.85.17.56.3 1.14.89 2 .89s1.44-.59 2-.89c.61-.33 1.27-.24 1.85-.17.69.09 1.37.18 1.75-.22.26-.28.31-.66.53-.95.36-.47 1.14-.73 2.14-.95.42-.09.79-.33.88-.72a.68.68 0 0 0-.45-.77c-1.16-.37-2.49-1.19-3.36-2.53-.17-.26-.18-.51-.03-.69.32-.38.91-.61 1.39-.85.34-.17.5-.56.38-.9a.7.7 0 0 0-.9-.42c-.34.13-.79.22-1.26.05.11-.54.23-1.24.23-1.98 0-3.26-1.97-5.38-5.12-5.38z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
    </svg>
  );
}

function LeetCodeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.48 2.13a1.1 1.1 0 0 1 1.56 0l1.02 1.02a1.1 1.1 0 0 1 0 1.56L8.7 12l7.36 7.29a1.1 1.1 0 0 1 0 1.56l-1.02 1.02a1.1 1.1 0 0 1-1.56 0l-8.91-8.84a1.45 1.45 0 0 1 0-2.06l8.91-8.84zm3.94 6.53a1.1 1.1 0 0 1 1.56 0l1.59 1.59a2.47 2.47 0 0 1 0 3.5l-1.59 1.59a1.1 1.1 0 0 1-1.56-1.56l1.36-1.36a.6.6 0 0 0 0-.84l-1.36-1.36a1.1 1.1 0 0 1 0-1.56zm-6.18 2.24h7.1a1.1 1.1 0 1 1 0 2.2h-7.1a1.1 1.1 0 1 1 0-2.2z" />
    </svg>
  );
}

function HackerRankIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.7 3 6.9v10.2l9 5.2 9-5.2V6.9l-9-5.2zm3.7 14.8h-2v-3.6h-3.4v3.6h-2V7.5h2v3.5h3.4V7.5h2v9z" />
    </svg>
  );
}

export function SocialIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const key = name.toLowerCase().trim();
  if (key.includes("github")) return <GitHubIcon className={className} />;
  if (key.includes("linkedin")) return <LinkedInIcon className={className} />;
  if (key.includes("twitter") || key === "x")
    return <TwitterIcon className={className} />;
  if (key.includes("instagram") || key === "ig")
    return <InstagramIcon className={className} />;
  if (key.includes("whatsapp")) return <WhatsAppIcon className={className} />;
  if (key.includes("telegram")) return <TelegramIcon className={className} />;
  if (key.includes("youtube") || key === "yt")
    return <YouTubeIcon className={className} />;
  if (key.includes("discord")) return <DiscordIcon className={className} />;
  if (key.includes("snapchat") || key === "snap")
    return <SnapchatIcon className={className} />;
  if (key.includes("facebook") || key === "fb")
    return <FacebookIcon className={className} />;
  if (key.includes("leetcode")) return <LeetCodeIcon className={className} />;
  if (key.includes("hackerrank"))
    return <HackerRankIcon className={className} />;
  if (key.includes("mail") || key.includes("email"))
    return <Mail className={className} />;
  if (key.includes("globe") || key.includes("web"))
    return <Globe className={className} />;
  return <ExternalLink className={className} />;
}
