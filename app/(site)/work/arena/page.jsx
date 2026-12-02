import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github, Info, PlayCircle } from 'lucide-react';
import { SplitWords } from '@/src/components/SplitWords';
import { BackLink, CaseSection, Metrics } from '@/src/components/case/CaseParts';
import { ArenaFlow } from '@/src/components/case/ArenaFlow';
import { arena, arenaRepo } from '@/src/data/arena';

const title = 'Allianz Arena Seat Finder: 3D stadium ticketing demo';
const description =
  'Case study: a fan-made 3D ticketing demo. 8,472 instanced seats in 72 blocks, a seat map with “best N together”, a first-person view from any seat and a demo checkout. React, TypeScript, three.js and React Three Fiber.';

export const metadata = {
  title,
  description,
  alternates: { canonical: '/work/arena' },
  openGraph: {
    url: '/work/arena',
    title,
    description,
    images: [{ url: '/og/arena.png', width: 1200, height: 630, alt: 'Allianz Arena Seat Finder case study' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og/arena.png'] },
};

export default function ArenaPage() {
  return (
    <article>
      <header className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-36">
        <div aria-hidden="true" className="backdrop-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute -top-32 right-0 -z-10 h-[460px] w-[640px] rounded-full bg-accent/[0.1] blur-[120px]" />
        <div className="page">
          <BackLink />
          <p className="eyebrow mt-10" data-reveal>
            Case study · solo project · fan-made demo
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,8.5vw,6.5rem)] font-semibold leading-[0.92] tracking-tight">
            <SplitWords text="Allianz Arena Seat Finder" />
          </h1>
          <p className="mt-6 max-w-3xl font-display text-2xl leading-snug text-fg/90 sm:text-3xl" data-reveal>
            {arena.tagline} <span className="text-muted">A 3D ticketing flow, end to end.</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg" data-reveal>
            {arena.lede}
          </p>
          <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Tech stack" data-reveal>
            {arena.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2" data-reveal>
            <a href={arenaRepo} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Github size={16} aria-hidden="true" /> Source on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="#how" className="btn-ghost">
              How it works
            </Link>
          </div>

          <figure className="mt-14" data-reveal>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-line/10 bg-black shadow-2xl shadow-black/60">
              {/* preload="none": nothing is downloaded until the visitor presses play. */}
              <video
                className="h-full w-full object-cover"
                controls
                preload="none"
                playsInline
                poster={arena.video.poster}
                aria-label="Demo of the Allianz Arena seat finder"
              >
                <source src={arena.video.src} type="video/mp4" />
              </video>
              <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-fg">
                <PlayCircle size={13} aria-hidden="true" /> Demo video · {arena.video.duration}
              </span>
            </div>
            <figcaption className="mt-3 text-sm text-subtle">
              Recorded from the running app: entrance sweep, block picker, best 2 together, view from seat, checkout and a
              fixture switch.
            </figcaption>
          </figure>

          <div className="mt-12">
            <Metrics items={arena.metrics} />
          </div>
        </div>
      </header>

      <CaseSection id="problem" index="01" eyebrow="Idea" title={arena.problem.title}>
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {arena.problem.body.map((p) => (
            <p key={p} data-reveal>
              {p}
            </p>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {arena.problem.pillars.map((p) => (
            <div key={p.title} className="card p-6" data-reveal>
              <h3 className="font-display text-lg font-semibold text-accent-soft">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection id="features" index="02" eyebrow="Features" title="From the facade to your seat in four steps.">
        <div className="space-y-20 sm:space-y-28">
          {arena.features.map((f, i) => (
            <div key={f.shot} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <a
                href={`/images/arena/${f.shot}-1600.webp`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block aspect-video overflow-hidden rounded-2xl border border-line/10 bg-raised shadow-2xl shadow-black/50 ${
                  i % 2 ? 'lg:order-2' : ''
                }`}
                data-reveal
              >
                <Image
                  src={`/images/arena/${f.shot}-1600.webp`}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span className="sr-only">Open full-size screenshot in a new tab</span>
              </a>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft" data-reveal>
                  {f.kicker}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  <SplitWords text={f.title} />
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base" data-reveal>
                  {f.body}
                </p>
                <ul className="mt-5 space-y-2" data-reveal>
                  {f.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-fg/80">
                      <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection
        id="how"
        index="03"
        eyebrow="How it works"
        title="One state, two renderers."
        intro="The 3D scene and the panels never talk to each other: both render from one reducer. Follow three interactions through the code."
      >
        <div data-reveal>
          <ArenaFlow />
        </div>
      </CaseSection>

      <CaseSection id="engineering" index="04" eyebrow="Engineering" title="Procedural, instanced and deterministic.">
        <div className="grid gap-4 md:grid-cols-2">
          {arena.engineering.map((e, i) => (
            <div key={e.title} className="card p-6" data-reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">0{i + 1}</p>
              <h3 className="mt-3 font-display text-xl font-semibold">{e.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2" data-reveal>
          <a href="/images/arena/overview-1600.webp" target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden rounded-2xl border border-line/10 bg-raised">
            <Image src="/images/arena/overview-1600.webp" alt="Overview of the 3D arena: glowing facade, three tiers of seats, roof ring and pitch" fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
            <span className="sr-only">Open full-size screenshot in a new tab</span>
          </a>
          <a href="/images/arena/poster.webp" target="_blank" rel="noopener noreferrer" className="group relative block aspect-video overflow-hidden rounded-2xl border border-line/10 bg-raised">
            <Image src="/images/arena/poster.webp" alt="The arena from outside during the entrance sweep, with flags and the Fröttmaning surroundings" fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
            <span className="sr-only">Open full-size image in a new tab</span>
          </a>
        </div>
      </CaseSection>

      <CaseSection
        id="next"
        index="05"
        eyebrow="Toward a product"
        title="What a real version would need."
        intro="The demo stops where the backend would start. Turning it into a real ticket shop means replacing the sample data and adding:"
      >
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line/[0.08] bg-line/[0.08] sm:grid-cols-2 lg:grid-cols-5">
          {arena.nextSteps.map((s, i) => (
            <li key={s} className="bg-ink p-6" data-reveal>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/50 font-mono text-sm text-accent-soft">{i + 1}</span>
              <p className="mt-4 text-[15px] leading-relaxed text-fg/85">{s}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 flex max-w-3xl gap-3 text-sm leading-relaxed text-subtle" data-reveal>
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {arena.disclaimer}
        </p>
      </CaseSection>

      <section id="links" aria-labelledby="links-title" className="relative isolate overflow-hidden border-t border-line/[0.08] py-24 sm:py-32">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 mx-auto h-[380px] max-w-4xl rounded-full bg-accent/[0.1] blur-[120px]" />
        <div className="page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow" data-reveal>
              06 Links
            </p>
            <h2 id="links-title" className="h-section mt-4">
              <SplitWords text="Read the code. Run it locally." />
            </h2>
            <p className="mt-5 text-muted" data-reveal>
              No backend and no API keys: a Vite dev server is all it needs. Node.js 18 or newer.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-reveal>
              <a href={arenaRepo} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <Github size={16} aria-hidden="true" /> github.com/jasserchtourou/fcb_allianz_arena_app
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`${arenaRepo}#readme`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                README <ArrowUpRight size={15} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <pre tabIndex={0} aria-label="Commands to run the seat finder locally" className="card overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-fg/85" data-reveal>
            <code>
              cd app
              {'\n'}npm install
              {'\n'}npm run dev
              {'\n\n'}
              <span className="text-subtle"># http://localhost:5173</span>
            </code>
          </pre>
        </div>
        <div className="page mt-20 flex flex-col items-start justify-between gap-6 border-t border-line/[0.08] pt-10 sm:flex-row sm:items-center" data-reveal>
          <div>
            <p className="eyebrow !text-flow">Next case study</p>
            <p className="mt-3 font-display text-3xl font-semibold">RouteFlow</p>
            <p className="mt-2 text-muted">Logistics platform, agentic RAG assistant and a live 3D warehouse twin.</p>
          </div>
          <Link href="/work/routeflow" className="btn-ghost">
            Open RouteFlow <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </article>
  );
}
