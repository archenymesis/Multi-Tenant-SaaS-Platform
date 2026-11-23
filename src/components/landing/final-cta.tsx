import { InkIn } from "./ink-in";
import { SignUpCTA } from "./auth-buttons";

export function FinalCta() {
  return (
    <section className="relative py-24 bg-ink text-parchment text-center overflow-hidden">
      <div className="watermark watermark-light text-[160px] -top-[30px] left-1/2 -translate-x-1/2">
        quid dīcent?
      </div>
      <div className="mx-auto max-w-[1120px] px-8">
        <InkIn as="h2" className="font-serif text-[44px] max-md:text-[32px] font-medium leading-[1.15] mx-auto">
          What will your documents <em className="italic text-landing-accent-warm">say?</em>
        </InkIn>
        <InkIn as="p" className="my-[18px] mx-auto text-parchment/65 max-w-[420px] leading-[1.6]">
          Start reading the layer beneath. Your first organization is free.
        </InkIn>
        <InkIn>
          <SignUpCTA variant="light">Get Started — it&apos;s free</SignUpCTA>
        </InkIn>
      </div>
    </section>
  );
}