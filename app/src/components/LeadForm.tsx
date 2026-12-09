import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact, sectors } from "@/content/site";

// Sends to VITE_LEAD_FORM_ENDPOINT (e.g. a Tally or Formspree endpoint) when set.
// Without it, opens the visitor's email app addressed to Savv8 instead.
const endpoint = import.meta.env.VITE_LEAD_FORM_ENDPOINT as string | undefined;

type Status = "idle" | "sending" | "sent" | "error";

const inputCls =
  "mt-2 rounded-xl border-transparent bg-paper text-base text-ink shadow-[inset_0_0_0_1px_rgba(4,4,5,0.12)] transition-shadow hover:shadow-[inset_0_0_0_1px_rgba(4,4,5,0.3)] focus-visible:bg-white focus-visible:shadow-[inset_0_0_0_2px_#040405] focus-visible:ring-0 focus-visible:ring-offset-0 md:text-base";

const fields = [
  { id: "venue", label: "Business name", type: "text", required: true, autoComplete: "organization" },
  { id: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { id: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
  { id: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { id: "website", label: "Current website, if you have one", type: "text", required: false, autoComplete: "url" },
] as const;

type Props = {
  /** Fixed business type (sent as a hidden field), e.g. on a sector page. */
  businessType?: string;
  /** Pre-selected option for the business-type select when no fixed type is given. */
  defaultType?: string;
};

const LeadForm = ({ businessType, defaultType }: Props) => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!endpoint) {
      const body = Object.entries(data)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        `Free website check: ${data.venue}`,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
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
          We'll be in touch to arrange your free website check.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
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
            className={inputCls + " h-12 w-full appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23040405%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat px-3 pr-10 focus-visible:outline-none"}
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
        </div>
      )}
      {fields.map((f) => (
        <div key={f.id} className={f.id === "website" ? "sm:col-span-2" : ""}>
          <Label htmlFor={f.id} className="text-sm font-medium text-ink">
            {f.id === "venue" && businessType?.startsWith("Pub") ? "Venue name" : f.label}
            {!f.required && <span className="font-normal text-stone"> (optional)</span>}
          </Label>
          <Input
            id={f.id}
            name={f.id}
            type={f.type}
            required={f.required}
            autoComplete={f.autoComplete}
            className={inputCls + " h-12"}
          />
        </div>
      ))}
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="text-sm font-medium text-ink">
          Anything we should know? <span className="font-normal text-stone">(optional)</span>
        </Label>
        <Textarea id="message" name="message" rows={4} className={inputCls + " py-3"} />
      </div>
      <div className="flex flex-col items-start gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[52px] w-full items-center justify-between gap-4 whitespace-nowrap rounded-full bg-malachite py-1.5 pl-5 text-left sm:w-auto sm:pl-6 pr-1.5 text-[15px] font-semibold text-ink transition-colors hover:bg-[#3df095] disabled:cursor-wait disabled:opacity-70"
        >
          <span>
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                Book my free <span className="hidden sm:inline">website </span>check
              </>
            )}
          </span>
          <span
            aria-hidden="true"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-malachite transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.25} />
          </span>
        </button>
        <p className="text-sm text-stone">Free, no obligation. We'll call to arrange a time.</p>
      </div>
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-[#FBE4E1] px-4 py-3 text-sm font-medium text-[#8A1F14] sm:col-span-2">
          Your request didn't send. Check your connection and try again, or email {contact.email}.
        </p>
      )}
    </form>
  );
};

export default LeadForm;
