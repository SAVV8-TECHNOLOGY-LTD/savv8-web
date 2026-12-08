import LeadForm from "@/components/LeadForm";
import { contact } from "@/content/site";
import { Eyebrow } from "./Home";

const Contact = () => (
  <div className="bg-white pt-28 pb-24 text-[#040405] md:pt-36">
    <div className="container grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-[-0.03em]">
          Talk to Savv8
        </h1>
        <p className="mt-5 text-lg text-gray-700">
          Book a free website check, ask about packages, or tell us what's not working with your
          current site.
        </p>
        <p className="mt-6 text-gray-700">
          Email{" "}
          <a
            className="font-semibold text-malachite-deep underline underline-offset-4"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        </p>
        <p className="mt-6 text-sm text-gray-600">
          Already a client? Use the change request form we sent you, or email us with your venue name.
        </p>
      </div>
      <LeadForm />
    </div>
  </div>
);

export default Contact;
