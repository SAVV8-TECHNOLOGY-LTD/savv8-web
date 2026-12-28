import { useSearchParams } from "react-router-dom";
import LeadForm from "@/components/LeadForm";
import { contact, sectorBySlug, websiteCheck } from "@/content/site";

const Contact = () => {
  const [params] = useSearchParams();
  const sector = sectorBySlug(params.get("type"));

  return (
    <div className="bg-malachite pt-[68px] text-ink lg:pt-20">
      <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <section aria-labelledby="contact-title">
          <h1 id="contact-title" className="display-1 max-w-[7ch]">Talk to Savv8</h1>
          <p className="lede mt-6 max-w-md font-medium">
            Book a free website check, ask about packages, or tell us what’s not working with your current site.
          </p>
          <dl className="mt-10 max-w-md space-y-5 border-t-[3px] border-ink pt-6 text-[17px]">
            <div>
              <dt className="font-semibold">Email</dt>
              <dd><a href={`mailto:${contact.email}`} className="display-3 underline">{contact.email}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Prefer a call?</dt>
              <dd>Leave your number in the form and we’ll ring you.</dd>
            </div>
            <div>
              <dt className="font-semibold">Where we work</dt>
              <dd>Based in {contact.area}, visiting businesses across the county.</dd>
            </div>
            <div>
              <dt className="font-semibold">Already a client?</dt>
              <dd>Use the change request form we sent you, or email us with your business name.</dd>
            </div>
          </dl>
        </section>

        <section className="self-start rounded-[14px] border-[3px] border-ink bg-white p-5 sm:p-8 lg:p-10" aria-labelledby="form-title">
          <h2 id="form-title" className="display-3">Book a free website check</h2>
          <p className="mt-2 max-w-lg text-stone">{websiteCheck.pitch} Free, and no hard sell.</p>
          <div className="mt-7">
            <LeadForm key={sector?.slug ?? "none"} defaultType={sector?.name} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
