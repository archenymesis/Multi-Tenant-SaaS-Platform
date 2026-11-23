import { InkIn } from "./ink-in";
import { SignUpCTA } from "./auth-buttons";

const underText =
  "…whereas the aforesaid party shall render unto the agreement all such instruments as are required, and the undersigned being witness to the same, it is therefore resolved that the conditions heretofore enumerated shall remain in full force…";

function DocCard() {
  return (
    <div className="relative bg-landing-card border border-line rounded shadow-doc p-[26px] pb-[22px] max-w-[460px] justify-self-end">
      {/* erased text showing through beneath the analysis layer */}
      <div
        aria-hidden
        className="absolute inset-0 p-[26px] overflow-hidden rounded pointer-events-none text-landing-accent/10 font-serif text-[12.5px] leading-[1.55] italic"
      >
        {underText}
      </div>

      <div className="relative flex justify-between items-center mb-4">
        <div className="text-[13px] font-semibold flex items-center gap-2">
          quarterly-briefing.pdf
          <span className="font-mono text-[10px] bg-parchment-deep border border-line rounded-md px-1.5 py-0.5 text-ink-faint">
            PDF
          </span>
        </div>
        <div className="font-mono text-[11px] text-landing-accent-warm flex items-center gap-1.5">
          <span className="w-[7px] h-[7px] rounded-full bg-landing-accent-warm dot-pulse" />
          ANALYZING
        </div>
      </div>

      <div className="relative text-[13px] leading-[1.7] text-ink-soft">
        Revenue grew <s className="text-ink-faint decoration-landing-accent-warm/50">approximately</s>{" "}
        <span className="text-landing-accent font-semibold">14.2% quarter-over-quarter</span>, driven primarily
        by <span className="hl">expansion revenue</span> within the enterprise segment. Sentiment across
        customer correspondence shifted <s className="text-ink-faint decoration-landing-accent-warm/50">somewhat positively</s>{" "}
        <span className="text-landing-accent font-semibold">markedly positive (+0.62)</span> following the March
        release.
      </div>

      <div className="relative mt-4 pt-3.5 border-t border-dashed border-line font-mono text-[11px] text-ink-faint">
        2,341 words · summary · sentiment · entities
      </div>

      {/* floating annotations */}
      <div className="absolute -top-[26px] -right-[30px] rotate-[2.5deg] bg-landing-card border border-line rounded-[10px] shadow-lift px-4 py-3 text-[12px] max-w-[200px] max-md:right-0">
        <div className="font-mono text-[10px] tracking-[.14em] uppercase text-landing-accent mb-1">Sentiment</div>
        Markedly positive — confidence 0.91
      </div>
      <div className="absolute -bottom-[24px] -left-[34px] -rotate-2 bg-landing-card border border-line rounded-[10px] shadow-lift px-4 py-3 text-[12px] max-w-[200px] max-md:left-0">
        <div className="font-mono text-[10px] tracking-[.14em] uppercase text-landing-accent mb-1">Entities</div>
        Acme Corp · Geneva · Dr. L. Moreau · Q3 FY26
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <header className="relative py-[104px] pb-[120px] overflow-hidden">
      <div className="watermark text-[150px] -top-5 left-1/2 -translate-x-[46%]">
        strata · layer · beneath
      </div>
      <div className="mx-auto max-w-[1120px] px-8 grid md:grid-cols-[1.05fr_.95fr] gap-16 items-center">
        <div>
          <InkIn as="p" className="font-mono text-[12px] tracking-[.22em] uppercase text-landing-accent-warm font-medium mb-[22px]">
            AI-powered document intelligence
          </InkIn>
          <InkIn as="h1" className="font-serif text-[56px] max-md:text-[40px] font-medium leading-[1.08] tracking-[-.015em]">
            Every document hides
            <br />a <em className="italic text-landing-accent">second text.</em>
            <br />We surface it.
          </InkIn>
          <InkIn as="p" className="my-6 text-[17px] leading-[1.65] text-ink-soft max-w-[480px]">
            Upload PDFs, TXT, and Markdown files. Get summaries, Q&amp;A, sentiment analysis, and entity
            extraction — written over your documents like new ink on old parchment.
          </InkIn>
          <InkIn className="flex gap-3.5 items-center">
            <SignUpCTA>Start Analyzing</SignUpCTA>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-[9px] border border-ink/80 text-ink px-[22px] py-[11px] text-sm font-semibold hover:bg-ink/5 transition-colors"
            >
              See how it works
            </a>
          </InkIn>
          <InkIn as="p" className="mt-4 text-[13px] text-ink-faint">
            Free to start &nbsp;·&nbsp; .pdf .txt .md &nbsp;·&nbsp; Team workspaces
          </InkIn>
        </div>
        <DocCard />
      </div>
    </header>
  );
}