import Link from "next/link";

const capabilityCards = [
  {
    title: "Clinical Programs",
    description:
      "Karolinska-developed MSC trials now enrolling in the Bahamas with concierge follow-up.",
    cta: "View trial pathways",
    href: "https://cellcolabsclinical.com/#clinical-programs",
    tag: "Trial access",
  },
  {
    title: "Bioprocessing",
    description:
      "GMP-certified manufacturing at industrial scale with transparent release documentation.",
    cta: "Request supply dossier",
    href: "#",
    tag: "Manufacturing",
  },
  {
    title: "Partnerships",
    description:
      "Collaborate with our scientists on new indications and real-world evidence programs.",
    cta: "Schedule discovery call",
    href: "#",
    tag: "Collaboration",
  },
  {
    title: "Donor Network",
    description:
      "Ethical Swedish donor program with longitudinal wellness support and reporting.",
    cta: "Learn about donating",
    href: "#",
    tag: "Donor care",
  },
];

const heritageTimeline = [
  { year: "2018", label: "Karolinska MSC protocol validated" },
  { year: "2020", label: "GMP facility commissioned in Stockholm" },
  { year: "2023", label: "Global alliances formed across EU & US" },
  { year: "2024", label: "Bahamas clinical site launches" },
];

const impactStories = [
  {
    quote:
      "The Cellcolabs team treats every protocol review with the precision of a research lab and the empathy of a care team.",
    name: "Dr. Ingrid Malmström",
    role: "Orthopedic Surgeon, Clinical Partner",
  },
  {
    quote:
      "Post-treatment support was seamless—from travel planning to six-month follow-up data collection.",
    name: "Lars, 58",
    role: "Trial Participant",
  },
];

const roadmap = [
  {
    title: "Research & Development",
    body: "Next-generation MSC phenotyping, potency assays, and donor analytics.",
  },
  {
    title: "Clinical Trials",
    body: "Bahamas site with cardiovascular, musculoskeletal, ageing, and osteoarthritis programs.",
  },
  {
    title: "Global Deployment",
    body: "Expanding to EU satellite clinics and licensed treatment partners.",
  },
];

const resources = [
  {
    tag: "Press release",
    title: "Cellcolabs expands GMP capacity for bone marrow MSCs",
    href: "#",
  },
  {
    tag: "Webinar",
    title: "Designing compliant stem cell journeys across borders",
    href: "#",
  },
  {
    tag: "Publication",
    title: "Safety outcomes from Bahamas MSC trial (interim report)",
    href: "#",
  },
];

export default function Home() {
  return (
    <main className="bg-[var(--color-mist)] text-[var(--color-onyx)]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-baltic)]/10" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--color-aurora)]/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-24 md:flex-row md:items-center md:gap-20">
          <div className="max-w-xl space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-baltic)]/20 bg-white/70 px-4 py-1 text-xs uppercase tracking-[0.3em]">
              Sweden-grown excellence
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-baltic)] sm:text-5xl">
              Shaping the future of cell therapy from Sweden
            </h1>
            <p className="text-lg text-[var(--color-onyx)]/80">
              Industrial-scale mesenchymal stromal cells, developed at the Karolinska Institute and delivered with Nordic precision. Discover how our platform connects research, manufacturing, and clinical care.
            </p>
            <div className="flex flex-col items-start gap-4 sm:flex-row">
              <Link
                className="rounded-full bg-[var(--color-baltic)] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-fjord)]"
                href="https://cellcolabsclinical.com/#clinical-programs"
              >
                Explore clinical trials
              </Link>
              <Link
                className="rounded-full border border-[var(--color-baltic)] px-8 py-3 text-sm font-semibold text-[var(--color-baltic)] transition hover:bg-white/70"
                href="#partnership"
              >
                Partner with Cellcolabs
              </Link>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                  GMP certified
                </dt>
                <dd className="text-2xl font-semibold text-[var(--color-baltic)]">
                  EU & Bahamas
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                  Protocol
                </dt>
                <dd className="text-2xl font-semibold text-[var(--color-baltic)]">
                  Karolinska developed
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                  Network
                </dt>
                <dd className="text-2xl font-semibold text-[var(--color-baltic)]">
                  Global alliances
                </dd>
              </div>
            </dl>
          </div>
          <div className="relative flex-1">
            <div className="relative h-[420px] overflow-hidden rounded-3xl bg-[var(--color-baltic)]/90 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-baltic)] via-[var(--color-fjord)] to-[#1d3d57] opacity-90" />
              <div className="relative flex h-full flex-col justify-between p-8 text-white">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-white/70">
                    Journey preview
                  </p>
                  <h2 className="text-2xl font-semibold">
                    Seamlessly guide visitors from discovery to trial enrollment.
                  </h2>
                  <p className="max-w-sm text-sm text-white/80">
                    Our hero pathway prepares visitors with Swedish heritage, safety credentials, and a direct clinical CTA.
                  </p>
                </div>
                <div className="grid gap-3 text-sm">
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                      Bahamas clinical site
                    </p>
                    <p className="text-white/90">
                      Concierge travel support, ethics oversight, longitudinal data capture.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/70">
                      Compliance placeholders
                    </p>
                    <p className="text-white/90">
                      REQ-LEGAL tags signal where regulatory copy is required before launch.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-baltic)]/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                Swedish craftsmanship
              </p>
              <h2 className="text-3xl font-semibold text-[var(--color-baltic)]">
                Built in Sweden, trusted globally
              </h2>
              <p className="max-w-2xl text-base text-[var(--color-onyx)]/80">
                From donor selection to clinical deployment, every stage of the Cellcolabs platform follows Nordic quality principles and transparent governance.
              </p>
            </div>
            <Link
              className="text-sm font-semibold text-[var(--color-baltic)] underline-offset-4 hover:underline"
              href="#quality"
            >
              See our quality standards
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {heritageTimeline.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl border border-[var(--color-baltic)]/10 bg-[var(--color-mist)] p-6 shadow-[0_20px_40px_-32px_rgba(18,50,79,0.35)]"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                  {item.year}
                </p>
                <p className="mt-4 text-sm text-[var(--color-onyx)]/90">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-baltic)]/10 bg-[var(--color-mist)]/60" id="platform">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
              MSC platform
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-baltic)]">
              One platform, four pathways
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {capabilityCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-3xl border border-[var(--color-baltic)]/10 bg-white p-8 shadow-[0_20px_40px_-32px_rgba(18,50,79,0.35)]"
              >
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/60">
                    {card.tag}
                  </span>
                  <h3 className="text-2xl font-semibold text-[var(--color-baltic)]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--color-onyx)]/75">{card.description}</p>
                </div>
                <Link
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-baltic)] transition hover:text-[var(--color-fjord)]"
                  href={card.href}
                >
                  {card.cta}
                  <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-baltic)]/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
              Impact in motion
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-baltic)]">
              Science-led care with human stories
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {impactStories.map((story) => (
              <blockquote
                key={story.name}
                className="flex h-full flex-col justify-between rounded-3xl border border-[var(--color-baltic)]/10 bg-[var(--color-mist)] p-8"
              >
                <p className="font-secondary text-lg leading-relaxed text-[var(--color-onyx)]/85">
                  “{story.quote}”
                </p>
                <footer className="mt-6 text-sm text-[var(--color-onyx)]/70">
                  <p className="font-semibold text-[var(--color-baltic)]">{story.name}</p>
                  <p>{story.role}</p>
                </footer>
              </blockquote>
            ))}
            <div className="rounded-3xl border border-[var(--color-baltic)]/10 bg-[var(--color-baltic)] text-white">
              <div className="flex h-full flex-col justify-between p-8">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                    Clinical stories
                  </p>
                  <h3 className="text-2xl font-semibold">
                    Watch how Cellcolabs Clinical supports every step of treatment.
                  </h3>
                  <p className="text-sm text-white/80">
                    Video stories open in a lightbox that connects directly to trial enrollment prompts.
                  </p>
                </div>
                <Link
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white"
                  href="https://cellcolabsclinical.com/#stories"
                >
                  Watch clinical stories
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-baltic)]/10 bg-[var(--color-mist)]/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
              Innovation roadmap
            </p>
            <h2 className="text-3xl font-semibold text-[var(--color-baltic)]">
              From lab excellence to global deployment
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {roadmap.map((stage) => (
              <article
                key={stage.title}
                className="rounded-3xl border border-[var(--color-baltic)]/10 bg-white p-8 shadow-[0_20px_40px_-32px_rgba(18,50,79,0.35)]"
              >
                <h3 className="text-xl font-semibold text-[var(--color-baltic)]">
                  {stage.title}
                </h3>
                <p className="mt-4 text-sm text-[var(--color-onyx)]/75">{stage.body}</p>
              </article>
            ))}
            <div className="rounded-3xl border border-[var(--color-baltic)]/10 bg-white p-8 shadow-[0_20px_40px_-32px_rgba(18,50,79,0.35)]">
              <h3 className="text-xl font-semibold text-[var(--color-baltic)]">
                Bahamas treatment hub
              </h3>
              <p className="mt-4 text-sm text-[var(--color-onyx)]/75">
                Dedicated concierge team, REQ-LEGAL compliance slots, and follow-up protocols for international participants.
              </p>
              <Link
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-baltic)] hover:text-[var(--color-fjord)]"
                href="https://cellcolabsclinical.com/#location"
              >
                Explore logistics
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-baltic)]/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/70">
                Knowledge studio
              </p>
              <h2 className="text-3xl font-semibold text-[var(--color-baltic)]">
                Continue your exploration
              </h2>
              <p className="max-w-2xl text-base text-[var(--color-onyx)]/80">
                Dive into the latest press, webinars, and publications to stay updated on Cellcolabs breakthroughs.
              </p>
            </div>
            <Link
              className="rounded-full bg-[var(--color-copper)] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#a86b45]"
              href="#concierge"
            >
              Plan your therapy pathway
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {resources.map((resource) => (
              <article
                key={resource.title}
                className="rounded-3xl border border-[var(--color-baltic)]/10 bg-[var(--color-mist)] p-6"
              >
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-baltic)]/60">
                  {resource.tag}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-[var(--color-baltic)]">
                  {resource.title}
                </h3>
                <Link
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-baltic)] hover:text-[var(--color-fjord)]"
                  href={resource.href}
                >
                  View resource
                  <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--color-baltic)]/20 bg-[var(--color-fjord)] text-white">
        <div className="mx-auto flex flex-col gap-4 px-6 py-8 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-white/80">
            Ready to collaborate or join a clinical program?
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--color-fjord)]"
              href="https://cellcolabsclinical.com/#register"
            >
              Join a trial
            </Link>
            <Link
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white"
              href="#contact"
            >
              Request partnership call
            </Link>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-4 text-xs text-white/60">
          REQ-LEGAL: Cross-border treatment notice placeholder. Final copy pending regulatory review.
        </div>
      </footer>
    </main>
  );
}
