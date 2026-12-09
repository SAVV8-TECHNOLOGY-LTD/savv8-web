import LeadForm from "@/components/LeadForm";
import { contact, websiteCheck } from "@/content/site";

type Props = {
  /** Fixed business type for the form, e.g. on a sector page. */
  businessType?: string;
  /** Pre-selected type, e.g. picked in the home page's chooser. */
  defaultType?: string;
};

/**
 * The pine contact panel that ends the home and sector pages. On phones the form comes
 * straight after the heading, so the "Book a free website check" jump lands near the
 * fields; "What happens next" follows it. From lg the heading and the steps share the
 * left column beside the form.
 */
const CheckContact = ({ businessType, defaultType }: Props) => (
  <section id="contact" className="scroll-mt-20 pb-24 md:pb-32" aria-labelledby="contact-title">
    <div className="wrap">
      <div className="on-dark grid gap-8 rounded-[32px] bg-pine p-5 text-white sm:gap-10 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 lg:p-14">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="contact-title" className="display-2 max-w-[12ch]">
            See what your customers see.
          </h2>
          <p className="lede mt-5 max-w-md text-pine-soft sm:mt-6">{websiteCheck.pitch} Free, and no hard sell.</p>
        </div>

        <div className="min-w-0 rounded-[24px] bg-white p-5 text-ink [--focus:#040405] sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <LeadForm key={defaultType ?? "none"} businessType={businessType} defaultType={defaultType} />
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col">
          <h3 className="text-sm font-semibold text-white">What happens next</h3>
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
      </div>
    </div>
  </section>
);

export default CheckContact;
