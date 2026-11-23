import { InkIn } from "./ink-in";

const docs = [
  { name: "quarterly-briefing.pdf", meta: "2,341 words · analyzed 2m ago", status: "done" },
  { name: "vendor-contract-final.md", meta: "8,104 words · entities extracted", status: "done" },
  { name: "user-interviews-wave3.txt", meta: "14,977 words · queued", status: "pending" },
  { name: "release-notes-march.md", meta: "1,204 words · sentiment +0.62", status: "done" },
];

function StatusPill({ status }: { status: string }) {
  return status === "done" ? (
    <span className="font-mono text-[10px] px-2 py-[3px] rounded-full bg-landing-accent/10 text-landing-accent flex-none">
      ANALYZED
    </span>
  ) : (
    <span className="font-mono text-[10px] px-2 py-[3px] rounded-full bg-parchment-deep text-ink-faint border border-line flex-none">
      PENDING
    </span>
  );
}

function Browser() {
  return (
    <div className="bg-landing-card border border-line rounded overflow-hidden shadow-browser">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-parchment">
        <span className="w-[9px] h-[9px] rounded-full bg-line" />
        <span className="w-[9px] h-[9px] rounded-full bg-line" />
        <span className="w-[9px] h-[9px] rounded-full bg-line" />
        <div className="ml-2.5 flex-1 bg-parchment-deep border border-line rounded-md font-mono text-[11px] text-ink-faint px-2.5 py-[5px]">
          palimpsest.app/org/acme-research
        </div>
      </div>
      <div className="p-[18px]">
        <div className="flex justify-between items-center mb-3.5">
          <div className="font-serif text-lg font-semibold">Acme Research</div>
          <div className="text-xs text-ink-faint">5 members · owner: you</div>
        </div>
        {docs.map((d) => (
          <div key={d.name} className="flex items-center gap-3 px-3 py-[11px] border border-line rounded-[9px] mb-2 bg-white">
            <div className="flex-none w-[30px] h-[30px] rounded-lg bg-parchment-deep flex items-center justify-center text-sm">
              🧠
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold truncate">{d.name}</div>
              <div className="font-mono text-[10px] text-ink-faint">{d.meta}</div>
            </div>
            <StatusPill status={d.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-24 bg-parchment-deep overflow-hidden">
      <div className="watermark text-[120px] -bottom-[26px] left-[6%]">tabula</div>
      <div className="mx-auto max-w-[1120px] px-8 grid md:grid-cols-[.9fr_1.1fr] gap-14 items-center">
        <div>
          <InkIn as="p" className="font-mono text-[11px] tracking-[.22em] uppercase text-landing-accent mb-4">
            Dashboard
          </InkIn>
          <InkIn as="h2" className="font-serif text-[38px] max-md:text-[30px] font-medium leading-[1.15] tracking-[-.01em]">
            Know your workspace at a glance.
          </InkIn>
          <InkIn as="p" className="mt-4 text-ink-soft text-base leading-[1.6] max-w-[520px]">
            Every organization gets a live overview — documents, analysis status, and members, all on one
            parchment.
          </InkIn>
          <InkIn className="flex gap-8 mt-7">
            {[
              { n: "12", l: "Documents" },
              { n: "8", l: "Analyzed" },
              { n: "5", l: "Members" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-[34px] font-semibold">{s.n}</div>
                <div className="text-xs text-ink-faint tracking-[.06em] uppercase mt-0.5">{s.l}</div>
              </div>
            ))}
          </InkIn>
        </div>
        <InkIn>
          <Browser />
        </InkIn>
      </div>
    </section>
  );
}