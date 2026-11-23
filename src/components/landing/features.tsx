import { InkIn } from "./ink-in";

const feats = [
  { icon: "📄", title: "Smart Summaries", body: "Condense any document into its essentials in a single click — tuned for long reports and dense contracts." },
  { icon: "💬", title: "Document Q&A", body: "Ask questions in plain language and get answers grounded in your file's actual content, with citations." },
  { icon: "🎭", title: "Sentiment Analysis", body: "Gauge tone and emotional trajectory across single documents or entire folders." },
  { icon: "🏷️", title: "Entity Extraction", body: "Automatically surface people, places, organizations, and key terms — exportable as structured data." },
  { icon: "👥", title: "Team Organizations", body: "Separate workspaces, shared documents, and member counts at a glance. Everyone sees the same layer." },
  { icon: "📥", title: "Export Anywhere", body: "Download any analysis as raw text — ready to paste into docs, tickets, or your knowledge base." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      <div className="watermark text-[130px] top-2.5 left-[3%]">inter līneās</div>
      <div className="mx-auto max-w-[1120px] px-8">
        <InkIn as="p" className="font-mono text-[11px] tracking-[.22em] uppercase text-landing-accent mb-4">
          Features
        </InkIn>
        <InkIn as="h2" className="font-serif text-[38px] max-md:text-[30px] font-medium leading-[1.15] tracking-[-.01em]">
          What Palimpsest reads between the lines.
        </InkIn>
        <InkIn as="p" className="mt-4 text-ink-soft text-base leading-[1.6] max-w-[520px]">
          Six analysis primitives, one document vault, shared across your whole organization.
        </InkIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[22px] mt-[52px]">
          {feats.map((f) => (
            <InkIn key={f.title}>
              <div className="bg-landing-card border border-line rounded p-[26px] h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-lift">
                <div className="w-[42px] h-[42px] rounded-[10px] flex items-center justify-center text-[19px] bg-parchment-deep border border-line mb-[18px]">
                  {f.icon}
                </div>
                <h3 className="font-serif text-[17px] font-semibold mb-2">{f.title}</h3>
                <p className="text-[13.5px] leading-[1.6] text-ink-soft">{f.body}</p>
              </div>
            </InkIn>
          ))}
        </div>
      </div>
    </section>
  );
}