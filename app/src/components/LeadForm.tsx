import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/content/site";

// Sends to VITE_LEAD_FORM_ENDPOINT (e.g. a Tally or Formspree endpoint) when set.
// Without it, opens the visitor's email app addressed to Savv8 instead.
const endpoint = import.meta.env.VITE_LEAD_FORM_ENDPOINT as string | undefined;

type Status = "idle" | "sending" | "sent" | "error";

const fields = [
  { id: "venue", label: "Venue name", type: "text", required: true, autoComplete: "organization" },
  { id: "name", label: "Your name", type: "text", required: true, autoComplete: "name" },
  { id: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
  { id: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { id: "website", label: "Current website (if you have one)", type: "text", required: false, autoComplete: "url" },
] as const;

const LeadForm = () => {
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
      <div role="status" className="rounded-2xl bg-malachite-tint p-8">
        <p className="font-display text-2xl font-semibold">Request sent</p>
        <p className="mt-2 text-gray-700">
          We'll be in touch to arrange your free website check.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.id} className={f.id === "website" ? "sm:col-span-2" : ""}>
          <Label htmlFor={f.id} className="text-sm font-medium">
            {f.label}
          </Label>
          <Input
            id={f.id}
            name={f.id}
            type={f.type}
            required={f.required}
            autoComplete={f.autoComplete}
            className="mt-2 h-12 bg-white"
          />
        </div>
      ))}
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="text-sm font-medium">
          Anything we should know? (optional)
        </Label>
        <Textarea id="message" name="message" rows={4} className="mt-2 bg-white" />
      </div>
      <div className="sm:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          type="submit"
          disabled={status === "sending"}
          className="h-12 rounded-full bg-[#040405] px-8 text-base font-semibold text-white hover:bg-[#1E2B26]"
        >
          {status === "sending" ? "Sending…" : "Book my free website check"}
        </Button>
        <p className="text-sm text-gray-600">Free, no obligation. We'll call to arrange a time.</p>
      </div>
      {status === "error" && (
        <p role="alert" className="sm:col-span-2 text-sm text-red-700">
          Your request didn't send. Check your connection and try again, or email {contact.email}.
        </p>
      )}
    </form>
  );
};

export default LeadForm;
