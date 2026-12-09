import LeadForm from "@/components/LeadForm";
import { contact, websiteCheck } from "@/content/site";

type Props = {
  /** Fixed business type for the form, e.g. on a sector page. */
  businessType?: string;
};

/** The pine contact panel that ends the home and sector pages: what happens next, then the form. */
const CheckContact = ({ businessType }: Props) => (
  <section id="contact" className="scroll-mt-20 pb-24 md:pb-32" aria-labelledby="contact-title">
    <div className="wrap">
      <div className="on-dark grid gap-10 rounded-[32px] bg-pine p-5 text-white sm:gap-12 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-14">
        <div className="lg:flex lg:flex-col">
          <h2 id="contact-title" className="display-2 max-w-[12ch]">
            See what your customers see.
          </h2>
          <p className="lede mt-6 max-w-md text-pine-soft">{websiteCheck.pitch} Free, and no hard sell.</p>

          <h3 className="mt-10 text-sm font-semibold text-white">What happens next</h3>
          <ol className="mt-4 space-y-4">
            {websiteCheck.next.map((step, i) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 text-pine-soft">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full bg-pine-raised font-display text-sm font-medium text-lime ring-1 ring-inset ring-pine-line"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-pine-soft lg:mt-auto lg:pt-10">
            Prefer email?{" "}
            <a className="font-semibold text-lime underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            {contact.phone && (
              <>
                <br />
                Or call{" "}
                <a className="font-semibold text-lime underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                  {contact.phone}
                </a>
              </>
            )}
          </p>
        </div>
        <div className="min-w-0 rounded-[24px] bg-white p-5 text-ink [--focus:#040405] sm:p-8">
          <LeadForm businessType={businessType} />
        </div>
      </div>
    </div>
  </section>
);

export default CheckContact;
