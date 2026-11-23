"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[9px] text-sm font-semibold transition-all duration-150 cursor-pointer";

export function SignUpCTA({
  children,
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
}) {
  const styles = {
    primary: `${base} bg-ink text-parchment px-[22px] py-[11px] hover:-translate-y-px hover:shadow-[0_6px_18px_rgba(26,22,17,.22)]`,
    ghost: `${base} border border-ink/80 text-ink px-[22px] py-[11px] hover:bg-ink/5`,
    light: `${base} bg-parchment text-ink px-[26px] py-[13px] hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(0,0,0,.4)]`,
  }[variant];
  return (
    <SignUpButton mode="modal" fallbackRedirectUrl="/org">
      <button className={`${styles} ${className}`}>{children}</button>
    </SignUpButton>
  );
}

export function SignInCTA({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <SignInButton mode="modal" fallbackRedirectUrl="/org">
      <button
        className={`${base} border border-ink/80 text-ink px-4 py-2 text-sm hover:bg-ink/5 ${className}`}
      >
        {children}
      </button>
    </SignInButton>
  );
}