import type { ReactNode } from "react";
import { whatsappLink } from "@/config/site";

const styles = {
  accent: "bg-accent text-ground hover:bg-accent-soft",
  dark: "bg-ground text-ink hover:bg-surface",
};

export function WhatsAppButton({
  children = "Написать в WhatsApp",
  variant = "accent",
  className = "",
}: {
  children?: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-center text-[17px] font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M3.5 20.5l1.2-4.3A8.6 8.6 0 1 1 8 19.4l-4.5 1.1Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 7.8c-.8.5-1.2 1.4-.8 2.6.8 2.4 2.8 4.4 5.2 5.2 1.2.4 2.1 0 2.6-.8l-2-1.5-1.1.8c-1.1-.5-2-1.4-2.5-2.5l.8-1.1-1.5-2.1Z"
          fill="currentColor"
        />
      </svg>
      {children}
    </a>
  );
}
