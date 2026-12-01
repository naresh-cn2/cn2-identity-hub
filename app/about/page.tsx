import type { Metadata } from "next";
import SystemsUniverse from "@/components/about/systems-universe";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";
import MindsetDiagram from "@/components/about/mindset-diagram";
import CapabilityConstellation from "@/components/about/capability-constellation";
import ProcessChain from "@/components/about/process-chain";
import PrinciplesEditorial from "@/components/about/principles-editorial";
import VisionNetwork from "@/components/about/vision-network";
import PageAtmosphere from "@/components/ui/page-atmosphere";
import { aiStages, systemsStages } from "@/data/about";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About — CN2.DEV",
  description:
    "Bukya Naresh — Quantitative Developer. Professional identity: systems engineering, financial technology, AI engineering. Who I am, how I think, how I work, how I use AI, my capabilities, vision, and principles.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Bukya Naresh / CN2.DEV",
    description:
      "I think in systems. I build what's possible — quantitative finance, data, software, and AI-accelerated automation.",
    images: [
      {
        url: "/images/about-cosmos.png",
        width: 1085,
        height: 1450,
        alt: "A figure formed of starlight, holding a burning red ember",
      },
    ],
  },
};

/* ── Section heading shell ───────────────────────────────────────────── */

function ChapterHead({
  eyebrow,
  lines,
  support,
}: {
  eyebrow: string;
  lines: string[];
  support: string;
}) {
  return (
    <Reveal className="mb-12">
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="label-mono text-faint">{eyebrow}</span>
      </div>
      <h2 className="display mt-7 max-w-4xl text-3xl leading-[1.06] md:text-5xl">
        {lines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </h2>
      {support && (
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
          {support}
        </p>
      )}
    </Reveal>
  );
}

/**
 * Capability card: one discipline with a problem statement and evidence link.
 */
function CapabilityCard({
  label,
  desc,
  problems,
  evidence,
}: {
  label: string;
  desc: string;
  problems: string[];
  evidence: { label: string; href: string }[];
}) {
  return (
    <article className="border border-line bg-surface p-5 md:p-8 rounded-lg transition-colors hover:border-signal/50 group">
      <div className="flex items-baseline justify-between gap-3 mb-3">
        <h4 className="font-mono text-sm font-bold text-foreground">{label}</h4>
        <span className="label-mono text-[9px] border px-2 py-0.5 text-signal hover:text-white transition-colors">
          OPEN WORK
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted mb-4">{desc}</p>
      <p className="label-mono text-[9px] text-faint uppercase tracking-widest mb-2">
        PROBLEMS IT ADDRESSES
      </p>
      <ul className="space-y-2 mb-6">
        {problems.map((p, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
            <span className="mt-1 h-px w-3 shrink-0 bg-signal" />
            {p}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {evidence.map((e) => (
          <a
            key={e.href}
            href={e.href}
            className="label-mono text-[9px] border border-signal px-2 py-1 text-signal hover:text-white hover:bg-signal/20 transition-colors"
          >
            {e.label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-background transition-colors duration-500">
      {/* ── Continuous living computational systems universe ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <SystemsUniverse />
      </div>

      {/* ── Atmospheric layer ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden cn2-depth-layer cn2-diffuse" data-cn2-depth="" style={{ "--cn2-depth-k": 0.4 } as React.CSSProperties} aria-hidden="true">
        <div className="absolute inset-0 grid-field opacity-70" />
        <div className="absolute -left-[20vw] -top-[10vh] h-[75vh] w-[75vw] rounded-full bg-[radial-gradient(closest-side,rgba(22,119,255,0.16),transparent)] blur-2xl" />
        <div className="absolute -bottom-[15vh] -right-[15vw] h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(0,240,255,0.10),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 top-[38%] h-px bg-gradient-to-r from-transparent via-signal/20 to-transparent" />
      </div>

      <div className="relative z-10">
        {/* ──────────────────────────────────────────────────────────
             SECTION 01 — IDENTITY (Cinematic Hero)
             ────────────────────────────────────────────────────────── */}
        <section id="identity" className="relative min-h-dvh w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[64%] bg-gradient-to-r from-black/85 via-black/50 to-transparent md:block" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-black/50 to-transparent" aria-hidden="true" />

          <div className="relative z-20 px-6 pb-10 pt-28 md:absolute md:left-0 md:top-0 md:flex md:h-full md:w-[54%] md:items-center md:px-14 md:pb-0 md:pt-0 lg:px-20">
            <div className="max-w-[30rem]">
              <Reveal>
                <p className="label-mono text-signal text-[10px] font-bold uppercase tracking-widest">
                  ABOUT / IDENTITY
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="display mt-6 text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.04] text-white md:text-5xl lg:text-6xl">
                  <span className="block">I THINK IN</span>
                  <span className="block">SYSTEMS.</span>
                  <span className="block">I BUILD WHAT&apos;S</span>
                  <span className="block">POSSIBLE.</span>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-8 max-w-[26rem] text-sm leading-relaxed text-white/75">
                  I am Bukya Naresh — a quantitative developer who engineers
                  software, financial infrastructure, and AI-powered systems.
                </p>
                <p className="mt-4 max-w-[26rem] text-sm leading-relaxed text-white/60">
                  My work sits at the convergence of quantitative finance,
                  software engineering, data infrastructure, and artificial
                  intelligence. I design, build, and validate systems that
                  solve real problems — with evidence, not narrative.
                </p>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href="#capabilities" className="label-mono border border-signal/70 bg-signal/10 px-4 py-2.5 text-[10px] text-white transition-colors duration-300 hover:bg-signal hover:text-white">
                    EXPLORE MY CAPABILITIES
                  </Link>
                  <Link href="#mindset" className="label-mono border border-white/25 px-4 py-2.5 text-[10px] text-white/85 transition-colors duration-300 hover:border-white/60 hover:text-white">
                    HOW I THINK ↓
                  </Link>
                  <Link href="/cv" className="label-mono border border-white/25 px-4 py-2.5 text-[10px] text-white/85 transition-colors duration-300 hover:border-white/60 hover:text-white">
                    OPEN MY CV ↗
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 02 — WHO I AM (Identity disciplines)
             ────────────────────────────────────────────────────────── */}
        <section id="what-i-do" className="scroll-mt-20 border-t border-line/60 bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="WHO I AM"
              lines={["QUANTITATIVE FINANCE · SOFTWARE ENGINEERING · DATA INFRASTRUCTURE · AI ENGINEERING"]}
              support="My disciplines connect through systems thinking. Financial intelligence, quantitative reasoning, software, data, and intelligent automation — I build the bridges between them so complex ideas become useful, measurable, and increasingly automated systems."
            />
            <div className="mt-16 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "QUANTITATIVE FINANCE",
                  desc: "Mathematical investigation of financial questions — strategies, risk, and evidence.",
                },
                {
                  label: "SOFTWARE ENGINEERING",
                  desc: "Turning ideas into functioning software through programming, design, testing, and debugging.",
                },
                {
                  label: "DATA INFRASTRUCTURE",
                  desc: "Reliable processes for collecting, validating, processing, and analyzing information.",
                },
                {
                  label: "AI ENGINEERING",
                  desc: "AI-assisted workflows and agent infrastructure with human direction and verification.",
                },
              ].map((d) => (
                <div key={d.label} className="border border-line bg-surface p-6 md:p-8 transition-colors hover:border-signal/50 group">
                  <h3 className="font-mono text-sm font-bold text-foreground mb-2">{d.label}</h3>
                  <p className="text-xs leading-relaxed text-muted">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 03 — HOW I THINK (Mindset diagram)
             ────────────────────────────────────────────────────────── */}
        <section id="mindset" className="scroll-mt-20 border-t border-line/60 bg-surface/75 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="HOW I THINK"
              lines={["I DON&apos;T JUST LOOK AT THE PROBLEM.", "I LOOK AT THE SYSTEM BEHIND IT."]}
              support="I want to understand why something happens, which variables influence it, how its components interact, and what would make a solution reliable. Whether the subject is a market, a data problem, a piece of software, or an AI workflow — the underlying logic comes before the approach."
            />
            <Reveal className="mt-14">
              <MindsetDiagram />
            </Reveal>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 04 — HOW I WORK (Systems process chain)
             ────────────────────────────────────────────────────────── */}
        <section id="how-i-work" className="scroll-mt-20 border-t border-line/60 bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="HOW I WORK"
              lines={["FROM THINKING TO EXECUTION.", "IDEAS ARE THE BEGINNING. SYSTEMS MAKE THEM USEFUL."]}
              support="One process connects the disciplines: reasoning to implementation, implementation to evidence — follow it as you scroll, or select any stage directly."
            />
            <Reveal className="mt-16">
              <ProcessChain stages={systemsStages} accent="signal" />
            </Reveal>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 05 — HOW I USE AI (Human-directed AI pipeline)
             ────────────────────────────────────────────────────────── */}
        <section id="how-i-use-ai" className="scroll-mt-20 border-t border-line/60 bg-surface/75 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="HOW I USE AI"
              lines={["I DEFINE THE DIRECTION.", "AI ACCELERATES THE EXECUTION."]}
              support="I see AI as a way to extend human capability — never a replacement for understanding the problem. The objective, the constraints, and the final decision stay human; verification determines whether the work earns trust."
            />
            <Reveal className="mt-16">
              <ProcessChain stages={aiStages} accent="research" />
            </Reveal>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 06 — MY CAPABILITIES (Constellation)
             ────────────────────────────────────────────────────────── */}
        <section id="capabilities" className="scroll-mt-20 border-t border-line/60 bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="MY CAPABILITIES"
              lines={["DIFFERENT DISCIPLINES.", "ONE CONNECTED DIRECTION."]}
              support="I work toward connecting financial understanding, quantitative reasoning, software, data, and intelligent automation. Select any discipline to see what it means, the problems it addresses, its status, and the work that supports it."
            />
            <Reveal className="mt-14">
              <CapabilityConstellation />
            </Reveal>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 07 — MY VISION (Vision network)
             ────────────────────────────────────────────────────────── */}
        <section id="vision" className="scroll-mt-20 border-t border-line/60 bg-surface/75 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="MY VISION"
              lines={["FROM INDIVIDUAL TOOLS", "TO INTEGRATED INTELLIGENT SYSTEMS."]}
              support="My long-term direction is to develop the knowledge and practical capability to build increasingly sophisticated systems that connect data, computation, decision-making, and automation — moving beyond isolated technologies toward complete, useful solutions."
            />
            <Reveal className="mt-14">
              <VisionNetwork />
            </Reveal>
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 08 — MY PRINCIPLES (Editorial)
             ────────────────────────────────────────────────────────── */}
        <section id="principles" className="scroll-mt-20 border-t border-line/60 bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
            <ChapterHead
              eyebrow="MY PRINCIPLES"
              lines={["BUILD WITH INTENT.", "MEASURE WITH EVIDENCE."]}
              support="The standards I want my work to reflect — not slogans, but the criteria results are held to."
            />
            <PrinciplesEditorial />
          </div>
        </section>

        {/* ──────────────────────────────────────────────────────────
             SECTION 09 — FINAL IDENTITY FOOTER
             ────────────────────────────────────────────────────────── */}
        <footer id="site-footer" className="relative z-10 mt-20 border-t border-line/60 bg-background/95 backdrop-blur-md">
          <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 md:py-32 lg:px-20">
            <div className="text-center">
              <span className="label-mono text-[10px] text-signal/60">CN2.DEV</span>
              <h2 className="display mt-3 text-[2.4rem] leading-[1.04] text-white md:text-4xl lg:text-5xl">
                BUKYA NARESH
              </h2>
              <p className="label-mono mt-2 text-xs text-white/45">CN2.DEV · QUANTITATIVE DEVELOPER</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a
                  href={site.links.email}
                  className="label-mono border border-signal/70 bg-signal/10 px-4 py-2.5 text-[10px] text-white transition-colors duration-300 hover:bg-signal hover:text-white"
                >
                  EMAIL ↗
                </a>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono border border-white/25 px-4 py-2.5 text-[10px] text-white/85 transition-colors duration-300 hover:border-white/60 hover:text-white"
                >
                  GITHUB ↗
                </a>
                <a href="/contact" className="label-mono border border-white/25 px-4 py-2.5 text-[10px] text-white/85 transition-colors duration-300 hover:border-white/60 hover:text-white">
                  CONTACT ↗
                </a>
              </div>
              <nav aria-label="Footer destinations" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
                <Link href="/work" className="label-mono text-[10px] text-white/55 transition-colors hover:text-signal">
                  WORK ↗
                </Link>
                <Link href="/research" className="label-mono text-[10px] text-white/55 transition-colors hover:text-signal">
                  RESEARCH ↗
                </Link>
                <Link href="/cv" className="label-mono text-[10px] text-white/55 transition-colors hover:text-signal">
                  CV ↗
                </Link>
                <Link href="/case-studies" className="label-mono text-[10px] text-white/55 transition-colors hover:text-signal">
                  CASE STUDIES ↗
                </Link>
              </nav>
              <p className="label-mono mt-12 text-[10px] text-white/30">
                c 2026 CN2.DEV — all systems self-engineered
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}