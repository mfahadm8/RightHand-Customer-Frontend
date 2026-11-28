import { CONTACT_EMAIL, type CtaContext } from "@/config/site";
import { cta, finalBand } from "@/content/site/common.en";
import { CtaButton } from "./CtaButton";
import RichText from "./RichText";

interface CtaBandProps {
  context: CtaContext;
  label?: string;
}

/** Final dark CTA band with the email fallback line. */
export const CtaBand = ({ context, label }: CtaBandProps) => (
  <section aria-labelledby="final-cta-title" className="bg-neutral-900 py-16 text-white md:py-24">
    <div className="site-container flex flex-col items-center text-center">
      <h2 id="final-cta-title" className="site-h2 max-w-[760px]">
        {finalBand.title}
      </h2>
      <p className="site-lead mt-4 max-w-[640px] text-white/75">
        <RichText text={finalBand.body} />
      </p>
      <div className="mt-8">
        <CtaButton context={context} label={label} tone="dark" align="center" marker="final" />
      </div>
      <p className="mt-4 text-[14px] text-white/70">
        {cta.emailFallback}{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline-block py-2 text-secondary-100 underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  </section>
);

export default CtaBand;
