import { Logo } from "../header";

export function Footer() {
  return (
    <footer className="py-11 border-t border-line bg-parchment">
      <div className="mx-auto max-w-[1120px] px-8 flex flex-wrap gap-6 justify-between items-center text-[13px] text-ink-faint">
        <Logo light={false} />
        <div className="flex gap-6">
          <a href="#" className="hover:text-landing-accent">Docs</a>
          <a href="#" className="hover:text-landing-accent">GitHub</a>
          <a href="#" className="hover:text-landing-accent">Privacy</a>
          <a href="#" className="hover:text-landing-accent">Terms</a>
        </div>
        <div>© 2026 Palimpsest</div>
      </div>
    </footer>
  );
}