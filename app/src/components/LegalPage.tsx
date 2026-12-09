import { Link } from "react-router-dom";
import { company, lastUpdated, type LegalDoc } from "@/content/legal";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const otherPages = [
  { to: "/privacy-policy", label: "Privacy policy" },
  { to: "/cookie-policy", label: "Cookie policy" },
  { to: "/terms-of-service", label: "Website terms of use" },
];

// One layout for every legal page: a readable column with a contents list beside it.
const LegalPage = ({ doc, path }: { doc: LegalDoc; path: string }) => (
  <div className="pt-[104px] pb-24 text-ink md:pt-32 md:pb-32">
    <div className="wrap">
      <header className="max-w-3xl">
        <h1 className="display-2">{doc.title}</h1>
        <p className="mt-4 text-sm text-stone">Last updated {lastUpdated}</p>
        <p className="lede mt-6 text-stone">{doc.intro}</p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-20">
        <article className="max-w-3xl space-y-12">
          {doc.sections.map((s) => (
            <section key={s.heading} id={slug(s.heading)} aria-labelledby={`${slug(s.heading)}-h`} className="scroll-mt-28">
              <h2 id={`${slug(s.heading)}-h`} className="display-3">
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-ink/85">
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-stone">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => <p key={p}>{p}</p>)}
              </div>
            </section>
          ))}
        </article>

        <aside className="order-first lg:order-none">
          <nav aria-label="On this page" className="rounded-[24px] bg-paper p-6 lg:sticky lg:top-28">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-[15px] text-stone">
              {doc.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${slug(s.heading)}`} className="hover:text-ink hover:underline">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-black/10 pt-4 text-sm font-semibold">Other policies</p>
            <ul className="mt-3 space-y-2 text-[15px] text-stone">
              {otherPages
                .filter((p) => p.to !== path)
                .map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="hover:text-ink hover:underline">
                      {p.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </aside>
      </div>

      <p className="mt-16 max-w-3xl text-sm text-stone">
        {company.name}. Contact:{" "}
        <a href={`mailto:${company.email}`} className="underline underline-offset-4">
          {company.email}
        </a>
      </p>
    </div>
  </div>
);

export default LegalPage;
