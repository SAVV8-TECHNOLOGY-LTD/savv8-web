import { Fragment, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact, sectors, websiteCheck } from "@/content/site";

// Where enquiries are sent. In production this is the site's own /api/lead function
// (app/api/lead.ts), unless VITE_LEAD_FORM_ENDPOINT points somewhere else.
// In local development there is no function, so the form opens the visitor's email
// app instead; it does the same in production if the function isn't set up yet (503).
const endpoint =
  (import.meta.env.VITE_LEAD_FORM_ENDPOINT as string | undefined) ||
  (import.meta.env.PROD ? "/api/lead" : undefined);

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const inputCls =
  "mt-2 rounded-xl border-transparent bg-paper text-base text-ink shadow-[inset_0_0_0_1px_rgba(4,4,5,0.12)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgba(4,4,5,0.3)] focus-visible:bg-white focus-visible:shadow-[inset_0_0_0_2px_#040405] focus-visible:ring-0 focus-visible:ring-offset-0 md:text-base";

type Field = {
  id: "venue" | "name" | "phone" | "email" | "website";
  label: string;
  type: "text" | "tel" | "email";
  required: boolean;
  autoComplete: string;
  inputMode?: "text" | "tel" | "email" | "url";
  placeholder?: string;
  /** Checks a filled-in value; returns an error message or null. */
  check?: (v: string) => string | null;
  /** Phone and email: either one is enough. */
  either?: boolean;
};

const fields: Field[] = [
  { id: "venue", label: "Business name", type: "text", required: true, autoComplete: "organization" },
  { id: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  {
    id: "phone",
    label: "Phone",
    type: "tel",
    required: false,
    either: true,
    autoComplete: "tel",
    inputMode: "tel",
    check: (v) =>
      /^[+\d][\d\s()-]{8,}$/.test(v) && v.replace(/\D/g, "").length >= 10
        ? null
        : "Enter a phone number we can call, like 07700 900123.",
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    required: false,
    either: true,
    autoComplete: "email",
    inputMode: "email",
    check: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "Enter an email address, like you@yourbusiness.co.uk."),
  },
  {
    id: "website",
    label: "Current website, if you have one",
    type: "text",
    required: false,
    autoComplete: "url",
    inputMode: "url",
    placeholder: "e.g. yourbusiness.co.uk or a Facebook page",
  },
];

const missing: Record<string, string> = {
  business: "Choose your type of business.",
  venue: "Enter your business name.",
  name: "Enter your name.",
  contact: "Enter a phone number or an email address, so we can arrange your check.",
};

// Names used in the error summary.
const names: Record<string, string> = {
  business: "Type of business",
  venue: "Business name",
  name: "Your name",
  contact: "Phone or email",
  phone: "Phone",
  email: "Email",
};

const validate = (data: Record<string, string>, needsType: boolean) => {
  const errors: Record<string, string> = {};
  if (needsType && !data.business) errors.business = missing.business;
  for (const f of fields) {
    const v = (data[f.id] ?? "").trim();
    if (!v) {
      if (f.required) errors[f.id] = missing[f.id];
    } else if (f.check) {
      const msg = f.check(v);
      if (msg) errors[f.id] = msg;
    }
  }
  if (!(data.phone ?? "").trim() && !(data.email ?? "").trim()) errors.contact = missing.contact;
  return errors;
};

type Props = {
  /** Fixed business type (sent as a hidden field), e.g. on a sector page. */
  businessType?: string;
  /** Pre-selected option for the business-type select when no fixed type is given. */
  defaultType?: string;
};

const LeadForm = ({ businessType, defaultType }: Props) => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Clear a field's error as soon as it's fixed.
  const recheck = (e: React.SyntheticEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name } = e.currentTarget;
    const keys = name === "phone" || name === "email" ? [name, "contact"] : [name];
    if (!keys.some((k) => errors[k]) || !e.currentTarget.form) return;
    const data = Object.fromEntries(new FormData(e.currentTarget.form)) as Record<string, string>;
    const next = validate(data, !businessType);
    setErrors((prev) => {
      const copy = { ...prev };
      for (const k of keys) {
        if (next[k]) copy[k] = next[k];
        else delete copy[k];
      }
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const found = validate(data, !businessType);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first === "contact" ? "phone" : first) as HTMLElement | null)?.focus();
      return;
    }

    const openEmailApp = () => {
      const body = Object.entries(data)
        .filter(([k, v]) => k !== "company_website" && v.trim())
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        `Free website check: ${data.venue}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
    };

    if (!endpoint) {
      openEmailApp();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      // The function exists but has no email key yet: hand over to the email app.
      if (res.status === 503) {
        openEmailApp();
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-[20px] bg-lime p-8 text-ink">
        <p className="font-display text-3xl font-medium tracking-[-0.02em]">Request sent</p>
        <p className="mt-2 text-ink/80">
          {contact.replyPromise || "We'll be in touch to arrange your free website check."}
        </p>
      </div>
    );
  }

  if (status === "mailto") {
    return (
      <div role="status" className="rounded-[20px] bg-paper p-8 text-ink">
        <p className="font-display text-3xl font-medium tracking-[-0.02em]">Check your email app</p>
        <p className="mt-2 text-stone">
          A message to us should have opened with your details filled in. Press send there to book your check.
        </p>
        <p className="mt-4 text-stone">
          Nothing opened? Email{" "}
          <a className="font-semibold text-malachite-deep underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          {contact.phone && (
            <>
              {" "}or call{" "}
              <a className="font-semibold text-malachite-deep underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                {contact.phone}
              </a>
            </>
          )}
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-ink underline underline-offset-4"
        >
          Back to the form
        </button>
      </div>
    );
  }

  const errorId = (id: string) => (errors[id] ? `${id}-error` : undefined);
  const errorText = (id: string) =>
    errors[id] ? (
      <p id={`${id}-error`} className="mt-2 text-sm font-medium text-alert">
        {errors[id]}
      </p>
    ) : null;
  const invalidCls = (id: string) =>
    errors[id] ? " shadow-[inset_0_0_0_2px_theme(colors.alert.DEFAULT)] hover:shadow-[inset_0_0_0_2px_theme(colors.alert.DEFAULT)]" : "";

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Spam trap: hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {businessType ? (
        <input type="hidden" name="business" value={businessType} />
      ) : (
        <div className="sm:col-span-2">
          <Label htmlFor="business" className="text-sm font-medium text-ink">
            Type of business
          </Label>
          <select
            id="business"
            name="business"
            required
            defaultValue={defaultType ?? ""}
            onBlur={recheck}
            onChange={recheck}
            aria-invalid={errors.business ? true : undefined}
            aria-describedby={errorId("business")}
            className={inputCls + invalidCls("business") + " h-12 w-full appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23040405%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-3 pr-10 focus-visible:outline-none"}
          >
            <option value="" disabled>
              Choose one
            </option>
            {sectors.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          {errorText("business")}
        </div>
      )}
      {fields.map((f) => (
        <Fragment key={f.id}>
        {f.id === "phone" && (
          <div className="-mb-2 sm:col-span-2">
            <p id="contact-hint" className="text-sm text-stone">
              Phone or email: one is enough.
            </p>
            {errorText("contact")}
          </div>
        )}
        <div className={f.id === "website" ? "sm:col-span-2" : ""}>
          <Label htmlFor={f.id} className="text-sm font-medium text-ink">
            {f.id === "venue" && businessType?.startsWith("Pub") ? "Venue name" : f.label}
            {!f.required && !f.either && <span className="font-normal text-stone"> (optional)</span>}
          </Label>
          <Input
            id={f.id}
            name={f.id}
            type={f.type}
            required={f.required}
            autoComplete={f.autoComplete}
            inputMode={f.inputMode}
            placeholder={f.placeholder}
            onBlur={recheck}
            aria-invalid={errors[f.id] || (f.either && errors.contact) ? true : undefined}
            aria-describedby={
              [f.either ? "contact-hint" : "", f.either ? errorId("contact") : "", errorId(f.id)]
                .filter(Boolean)
                .join(" ") || undefined
            }
            className={inputCls + invalidCls(f.id) + (f.either ? invalidCls("contact") : "") + " h-12 placeholder:text-stone"}
          />
          {errorText(f.id)}
        </div>
        </Fragment>
      ))}
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="text-sm font-medium text-ink">
          Anything we should know? <span className="font-normal text-stone">(optional)</span>
        </Label>
        <Textarea id="message" name="message" rows={4} className={inputCls + " py-3"} />
      </div>
      {Object.keys(errors).length > 1 && (
        <p role="alert" className="rounded-xl bg-alert-tint px-4 py-3 text-sm font-medium text-alert sm:col-span-2">
          Check these before we can book your check:{" "}
          {Object.keys(errors)
            .map((k) => names[k] ?? k)
            .join(", ")}
          .
        </p>
      )}
      <div className="flex flex-col items-start gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[52px] w-full items-center justify-between gap-4 rounded-full bg-malachite py-1.5 pl-5 pr-1.5 text-left text-[15px] font-semibold text-ink transition-colors hover:bg-malachite-hover disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:whitespace-nowrap sm:pl-6"
        >
          <span>{status === "sending" ? "Sending…" : websiteCheck.cta}</span>
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-malachite transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.25} />
          </span>
        </button>
        <p className="text-sm text-stone">
          Free, no obligation. {contact.replyPromise || "We'll call or email to arrange a time."}
          {!endpoint && " Pressing the button opens your email app with your details filled in."}
        </p>
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-alert-tint px-4 py-3 text-sm font-medium text-alert sm:col-span-2">
          Your request didn't send. Check your connection and try again, or email {contact.email}.
        </p>
      )}
    </form>
  );
};

export default LeadForm;
