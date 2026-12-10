import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const pieces = [
  {
    tag: "Publication",
    title: "The Leadership Intelligence Framework",
    body: "A model of fourteen cognitive, social, and moral leadership capacities, with stewardship at its core.",
    meta: "Framework",
    link: "https://zenodo.org/records/20651922",
  },
  {
    tag: "Essay",
    title: "The Audacity and Architecture of Hope",
    body: "How hope becomes consequential through agency, civic participation, strategy, and institutional capacity.",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/the-audacity-and-architecture-of-hope-43530c9c1829",
  },
  {
    tag: "Essay",
    title: "Obama: A Contemporary Mosaic of Hope in America Today",
    body: "A reflection on Obama’s enduring legacy of hope, civic engagement, leadership, and the possibility of...",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/obama-a-contemporary-mosaic-of-hope-in-america-today-3ce702f01ba9",
  },
  {
    tag: "Essay",
    title: "The Stewardship Question",
    body: "Stewardship as accountable care for what we inherit — and how it differs from leadership, ownership, and preservation.",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/the-stewardship-question-ad66cf0bf9fa",
  },
  {
    tag: "Essay",
    title: "Guaranteeing Basic Education: A Pathway to Realizing Africa’s Future",
    body: "The case for guaranteeing basic education across Africa — and why that guarantee is the pathway to the continent’s future.",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/guaranteeing-basic-education-a-pathway-to-realizing-africas-future-ccd3277a24aa",
  },
  {
    tag: "Essay",
    title:
      "Populism in Nigeria: Democratic Participation, Inclusive Governance, and the Service Delivery Question",
    body: "How democratic participation, inclusive governance, and responsive public services can turn populist energy into lasting progress.",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/populism-in-nigeria-democratic-participation-inclusive-governance-and-the-service-delivery-b2f05d9cd595",
  },
  {
    tag: "Essay",
    title: "Nigeria 2027: Vote, Not Fight — Civic Responsibility and the Choice of Peace",
    body: "Why Nigeria’s 2027 election should be approached as a civic responsibility — and how voters can help choose peace over confrontation.",
    meta: "Essay",
    link: "https://medium.com/@ibrahimowolabiodunayo/nigeria-2027-vote-not-fight-civic-responsibility-and-the-choice-of-peace-c86dbd84cf1a",
  },
];

export function IdeasAndMedia() {
  const revealRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = revealRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Reveal-on-scroll: cards are hidden only after JS mounts and before they
  // enter the viewport. The prerendered HTML, no-JS visitors, and anyone with
  // reduced motion always get fully visible content.
  const hidden = mounted && !inView;

  return (
    <section
      id="ideas"
      className="relative isolate scroll-mt-24 overflow-hidden border-y border-border bg-navy-shade py-16 md:py-28"
    >
      {/* soft depth: warm gold glow up top, faint navy pool bottom-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(72% 60% at 50% -12%, color-mix(in oklab, var(--gold) 10%, transparent), transparent 60%), radial-gradient(48% 52% at 100% 108%, color-mix(in oklab, var(--navy) 6%, transparent), transparent 72%)",
        }}
      />

      <div ref={revealRef} className="rail">
        <div
          className="transition-all duration-700 ease-out"
          style={{
            opacity: hidden ? 0 : 1,
            transform: hidden ? "translateY(20px)" : "none",
          }}
        >
          <p className="eyebrow">Ideas & writing</p>
          <h2 className="mt-4 max-w-xl text-3xl leading-tight text-navy md:text-[2.6rem]">
            Writing and public conversations.
          </h2>
          <span className="mt-6 block h-0.5 w-14 rounded-full bg-gradient-to-r from-burgundy to-gold" />
        </div>

        {/* Editorial bento: the framework leads as a feature, four essays fill
            its side, and the final two close the spread as wide cards. That
            keeps every desktop row complete instead of orphaning a lone card. */}
        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pieces.map((p, i) => {
            const featured = i === 0;
            const wide = i >= pieces.length - 2;
            return (
              <div
                key={p.title}
                className={`h-full transition-all duration-700 ease-out will-change-transform ${
                  featured ? "col-span-full lg:col-span-2 lg:row-span-2" : ""
                } ${wide ? "lg:col-span-2" : ""}`}
                style={{
                  transitionDelay: hidden ? "0ms" : `${120 + i * 90}ms`,
                  opacity: hidden ? 0 : 1,
                  transform: hidden ? "translateY(28px)" : "none",
                }}
              >
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={p.link}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl shadow-lift transition-[transform,box-shadow] duration-500 ease-out hover:shadow-glass ${
                    featured
                      ? "justify-between rounded-3xl bg-navy p-7 text-paper ring-1 ring-white/10 hover:-translate-y-1 sm:p-9 lg:p-10"
                      : "justify-between bg-card p-6 ring-1 ring-navy/[0.05] hover:-translate-y-1.5 sm:p-8"
                  }`}
                >
                  {/* accent bar grows from the left on hover */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 ${
                      featured
                        ? "h-1 bg-gradient-to-r from-gold to-paper/40"
                        : "h-[3px] bg-gradient-to-r from-gold to-burgundy"
                    }`}
                  />
                  {/* warm wash on hover */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                      featured ? "rounded-3xl" : "rounded-2xl"
                    } ${
                      featured
                        ? "bg-gradient-to-br from-transparent via-transparent to-gold/15"
                        : "bg-gradient-to-br from-transparent via-transparent to-gold/[0.08]"
                    }`}
                  />
                  {/* gold ring on hover */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 ring-1 ring-inset ring-transparent transition-colors duration-500 group-hover:ring-gold/50 ${
                      featured ? "rounded-3xl" : "rounded-2xl"
                    }`}
                  />
                  {/* editorial index numeral */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute select-none font-display leading-none transition-all duration-500 group-hover:-translate-y-1 ${
                      featured
                        ? "-bottom-8 right-4 text-[10rem] text-paper/[0.06] group-hover:text-paper/[0.1]"
                        : "-bottom-5 right-2 text-[6.5rem] text-navy/[0.04] group-hover:text-navy/[0.07]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <p
                        className={`inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] ${featured ? "text-gold" : "text-burgundy"}`}
                      >
                        <span
                          className={`size-1.5 rounded-full transition-transform duration-500 group-hover:scale-150 ${featured ? "bg-gold" : "bg-burgundy"}`}
                        />
                        {p.tag}
                      </p>
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:rotate-6 group-hover:bg-burgundy group-hover:text-paper ${featured ? "bg-paper/10 text-paper" : "bg-secondary text-navy"}`}
                      >
                        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    <h3
                      className={`transition-colors duration-500 ${featured ? "mt-10 max-w-[17ch] text-[2.15rem] leading-[1.1] text-paper group-hover:text-gold sm:text-[2.75rem]" : "mt-7 text-xl leading-snug text-navy group-hover:text-burgundy"}`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`leading-relaxed ${featured ? "mt-6 max-w-md text-[0.95rem] text-paper/70" : "mt-4 text-[0.88rem] text-muted-foreground"}`}
                    >
                      {p.body}
                    </p>
                  </div>

                  <div
                    className={`relative mt-10 flex items-center justify-between border-t pt-5 ${featured ? "border-paper/15" : "border-border"}`}
                  >
                    <span
                      className={`text-[0.68rem] uppercase tracking-[0.18em] ${featured ? "text-paper/55" : "text-muted-foreground"}`}
                    >
                      {p.meta}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-all duration-500 ${featured ? "translate-x-0 text-gold opacity-100" : "-translate-x-1 text-navy opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}
                    >
                      {featured ? "Read the framework" : "Open"}
                      <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
