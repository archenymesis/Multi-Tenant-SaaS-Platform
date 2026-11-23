import { InkIn } from "./ink-in";

const steps = [
  {
    n: "01",
    title: "Create an organization",
    body: (
      <>
        Spin up a workspace for each team or project, with Clerk-powered auth and organization management.
      </>
    ),
    code: 'palimpsest org create "acme-research"',
  },
  {
    n: "02",
    title: "Upload documents",
    body: (
      <>
        Drop <code className="font-mono text-[12px]">.pdf</code>, <code className="font-mono text-[12px]">.txt</code>,
        and <code className="font-mono text-[12px]">.md</code> files into your organization&apos;s document vault.
      </>
    ),
    code: "palimpsest upload ./briefing.pdf",
  },
  {
    n: "03",
    title: "Reveal the layer beneath",
    body: (
      <>
        Pick an analysis — summary, Q&amp;A, sentiment, entities, extraction — and watch insight write
        itself over your document.
      </>
    ),
    code: "palimpsest analyze --type summary",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 bg-parchment-deep overflow-hidden">
      <div className="watermark text-[110px] -bottom-[30px] right-[2%]">scrībere iterum</div>
      <div className="mx-auto max-w-[1120px] px-8">
        <InkIn as="p" className="font-mono text-[11px] tracking-[.22em] uppercase text-landing-accent mb-4">
          How it works
        </InkIn>
        <InkIn as="h2" className="font-serif text-[38px] max-md:text-[30px] font-medium leading-[1.15] tracking-[-.01em]">
          Three strokes of the pen.
        </InkIn>
        <div className="grid md:grid-cols-3 gap-7 mt-14">
          {steps.map((s, i) => (
            <InkIn key={s.n} className="relative">
              <div className="relative bg-landing-card border border-line rounded p-[30px] pb-[26px] h-full">
                <div className="font-serif italic text-[44px] text-landing-accent-warm leading-none mb-[18px]">{s.n}</div>
                <h3 className="font-serif text-xl font-semibold mb-2.5">{s.title}</h3>
                <p className="text-sm leading-[1.65] text-ink-soft">{s.body}</p>
                <div className="mt-3.5 font-mono text-[11px] text-ink-faint bg-parchment-deep rounded-md px-2.5 py-2 border border-line">
                  {s.code}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 text-ink-faint font-serif text-[22px] z-10">
                    →
                  </div>
                )}
              </div>
            </InkIn>
          ))}
        </div>
      </div>
    </section>
  );
}