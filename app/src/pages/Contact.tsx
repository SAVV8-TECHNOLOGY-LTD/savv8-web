import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { contact, sectorBySlug } from "@/content/site";

const Contact = () => {
  const [params] = useSearchParams();
  const sector = sectorBySlug(params.get("type"));

  return (
  <div className="pt-[92px] pb-24 text-ink md:pt-28 md:pb-32">
    <div className="wrap grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <section
        className="on-dark flex flex-col justify-between gap-12 rounded-[32px] bg-pine p-8 text-white sm:p-12"
        aria-labelledby="contact-title"
      >
        <div>
          <h1 id="contact-title" className="display-1 rise max-w-[9ch]">
            Talk to Savv8
          </h1>
          <p className="lede rise mt-7 max-w-md text-pine-soft" style={{ ["--d" as string]: "120ms" }}>
            Book a free website check, ask about packages, or tell us what's not working with your
            current site.
          </p>
        </div>
        <ul className="space-y-5">
          <li className="flex gap-4">
            <Mail className="mt-1 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
            <span>
              <span className="block text-sm text-pine-soft">Email</span>
              <a href={`mailto:${contact.email}`} className="font-display text-2xl font-medium text-white underline">
                {contact.email}
              </a>
            </span>
          </li>
          <li className="flex gap-4">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
            <span>
              <span className="block text-sm text-pine-soft">Prefer a call?</span>
              <span className="text-white">Leave your number in the form and we'll ring you.</span>
            </span>
          </li>
          <li className="flex gap-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-lime" aria-hidden="true" />
            <span>
              <span className="block text-sm text-pine-soft">Where we work</span>
              <span className="text-white">
                Based in {contact.area}, visiting businesses across the county.
              </span>
            </span>
          </li>
        </ul>
        <p className="border-t border-pine-line pt-6 text-sm text-pine-soft">
          Already a client? Use the change request form we sent you, or email us with your business name.
        </p>
      </section>

      <section className="rounded-[32px] bg-white p-6 ring-1 ring-inset ring-border sm:p-10 lg:p-12" aria-labelledby="form-title">
        <h2 id="form-title" className="display-3">Book a free website check</h2>
        <p className="mt-3 max-w-lg text-stone">
          We'll look at your website and Google listing with you and show you what's costing you
          bookings.
        </p>
        <div className="mt-8">
          <LeadForm key={sector?.slug ?? "none"} defaultType={sector?.name} />
        </div>
      </section>
    </div>
  </div>
);
};

export default Contact;
