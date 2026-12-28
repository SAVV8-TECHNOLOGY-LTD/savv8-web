import LeadForm from "@/components/LeadForm";
import { contact, websiteCheck } from "@/content/site";

type Props = {
  /** Fixed business type for the form, e.g. on a sector page. */
  businessType?: string;
  /** Pre-selected type, e.g. picked in the home page's chooser. */
  defaultType?: string;
};

/**
 * The green contact band that ends the home and sector pages. On phones the form comes
 * straight after the heading, so the "Book a free website check" jump lands near the
 * fields; "What happens next" follows it. From lg the heading and the steps share the
 * left column beside the form.
 */
const CheckContact = ({ businessType, defaultType }: Props) => (
  <section id="contact" className="scroll-mt-16 bg-malachite py-16 text-ink md:py-24" aria-labelledby="contact-title">
    <div className="wrap">
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="contact-title" className="display-1 max-w-[9ch]">
            See what your customers see.
          </h2>
          <p className="lede mt-5 max-w-md font-medium sm:mt-6">{websiteCheck.pitch} Free, and no hard sell.</p>
        </div>

        <div className="min-w-0 rounded-[14px] border-[3px] border-ink bg-white p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <LeadForm key={defaultType ?? "none"} businessType={businessType} defaultType={defaultType} />
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col">
          <h3 className="display-3">What happens next</h3>
          <ol className="mt-4 space-y-4">
            {websiteCheck.next.map((step, i) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 text-[17px] font-medium">
                <span
                  className="grid h-8 w-8 place-items-center rounded-[7px] bg-ink font-semibold text-white"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-[17px] font-medium">
            Prefer email?{" "}
            <a className="font-semibold underline" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            {contact.phone && (
              <>
                <br />
                Or call{" "}
                <a className="font-semibold underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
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
