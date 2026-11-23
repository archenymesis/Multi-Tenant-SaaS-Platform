'use client'

import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"
import { Button } from "./ui/button"
import { usePathname } from "next/navigation";
import { cn } from "cn";

export function Logo({ light = false }: { light?: boolean }) {
  const pathname = usePathname()
  const isOrgPage = pathname.startsWith('/org')
  return (
    <div className={`flex items-center gap-2.5 font-serif text-xl font-semibold tracking-[.01em] ${isOrgPage ? "text-parchment" : "text-ink" }`}>
      <span className="relative block w-[26px] h-[26px] border-2 border-ink rounded-[5px] overflow-hidden">
        <span className="absolute inset-[4px] border-[1.5px] border-landing-accent-warm rounded-[2px] opacity-75" />
      </span>
      Palimpsest
    </div>
  );
}

export function Header({ children }: { children?: React.ReactNode }){
  const pathname = usePathname()
  const isOrgPage = pathname.startsWith('/org')

  return(
    <header className={cn(
      "header sticky top-0 z-50 w-full border-b backdrop-blur-md px-32",
      isOrgPage ? "" : "bg-parchment/85 border-line"
      )}>
      <div className="container h-14 flex items-center justify-between">
        <Logo />
        {!isOrgPage && (
        <div className="hidden md:flex gap-7 text-sm font-medium text-ink-soft">
          <a href="#how" className="hover:text-landing-accent">How it works</a>
          <a href="#features" className="hover:text-landing-accent">Features</a>
          <a href="#dashboard" className="hover:text-landing-accent">Dashboard</a>
        </div>
        )}
        <div className="space-x-2 flex flex-row items-center">
          {children}
        <Show when="signed-out">
          <SignInButton>
            <Button className="px-4 py-2 rounded-md cursor-pointer bg-secondary text-secondary-foreground hover:bg-secondary/80 text-base">
              Sign In
            </Button>
           </SignInButton>
           <SignUpButton>
           <Button className="px-4 py-2 rounded-md cursor-pointer ml-2 text-base">
              Sign Up
           </Button>
           </SignUpButton>
        </Show>
        <Show when="signed-in">
           <UserButton />
        </Show>
        </div>
      </div>
    </header>
  )
}