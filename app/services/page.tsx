import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import BlueBand from "@/components/sections/BlueBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "The Smida Execution System: a practical three-phase program — Diagnose, Build, Run — and three engagement options to fit your situation.",
};

const phases = [
  {
    num: "1",
    title: "Diagnose",
    sub: "Define the ambition and the priorities that matter most",
    paragraphs: [
      "In the first weeks, we run a focused business and execution diagnostic. We assess the current situation, existing plans, initiatives, ownership, targets, governance, and meeting cadence.",
      "The goal is to align the leadership team on the ambition level, target outcomes, and the 3–5 priorities that will create the biggest impact.",
    ],
    outputs: [
      "Business and execution diagnostic",
      "Assessment of current plans and initiatives",
      "Ambition level and target setting",
      "3–5 strategic priorities",
      "Key bottlenecks and decision gaps",
      "Leadership alignment on key changes",
    ],
  },
  {
    num: "2",
    title: "Build",
    sub: "Translate priorities into action plans and an execution system",
    paragraphs: [
      "In the next phase, we turn the agreed priorities and targets into concrete action plans, initiative roadmaps, ownership structures, success metrics, governance, and leadership cadence.",
      "The goal is to make execution clear, measurable, and manageable.",
    ],
    outputs: [
      "Priority-specific action plans",
      "Initiative portfolio and roadmap",
      "Targets, milestones, success metrics",
      "Ownership model",
      "Governance and decision forums",
      "Leadership cadence",
      "Progress dashboard",
    ],
  },
  {
    num: "3",
    title: "Run",
    sub: "Drive progress, solve problems, and improve the system",
    paragraphs: [
      "After the system is built, Smida can support the leadership team in running it over 6–18 months. We help prepare decision forums, track progress, support initiative owners, solve bottlenecks, and improve the cadence over time.",
      "The goal is to make sure the priorities become measurable progress, not just plans.",
    ],
    outputs: [
      "Progress tracking and follow-up",
      "Decision and escalation routines",
      "Bottleneck solving",
      "Initiative owner support",
      "Leadership meeting preparation",
      "Monthly progress view",
      "Continuous course correction",
    ],
  },
];

const engagements = [
  {
    name: "Execution System Sprint",
    duration: "8–12 weeks",
    body: "A focused sprint to define the ambition, align priorities, build action plans, clarify ownership, and create the leadership cadence.",
    includes: [
      "4–6 week Diagnose phase",
      "4–6 week Build phase",
      "Final execution system ready to run",
    ],
    bestFor:
      "Leadership teams that need to move from strategic intent to a clear execution model.",
  },
  {
    name: "Full Run Partner",
    duration: "6–18 months",
    body: "For companies that want hands-on support to drive the most important priorities forward.",
    includes: [
      "Dedicated Smida consultant",
      "Weekly execution cadence support",
      "Progress tracking and follow-up",
      "Initiative owner support",
      "Problem solving and bottleneck resolution",
      "Decision forum preparation",
      "Continuous improvement of the execution system",
    ],
    bestFor:
      "Major transformations, growth agendas, performance improvement programs, or situations where execution needs active weekly support.",
  },
  {
    name: "Light Run Support",
    duration: "6–18 months",
    body: "For companies that can run the system internally but want external support to keep the cadence sharp and progress visible.",
    includes: [
      "1–2 days of Smida support per week",
      "Monthly or bi-weekly progress reviews",
      "Leadership cadence support",
      "Sparring for initiative owners",
      "Bottleneck and decision support",
      "Light dashboard and follow-up support",
    ],
    bestFor:
      "Leadership teams that want accountability, structure, and rhythm without a full-time external execution partner.",
  },
];

const pillars = [
  {
    title: "Clarity",
    body: "The leadership team is aligned on the ambition, target level, and what success looks like.",
  },
  {
    title: "Focus",
    body: "The organization focuses on the 3–5 priorities that matter most.",
  },
  {
    title: "Ownership",
    body: "Each priority, initiative, target, and decision area has a clear owner.",
  },
  {
    title: "Cadence",
    body: "The leadership team has a consistent rhythm for reviewing progress, making decisions, solving bottlenecks, and adapting when needed.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero — full-bleed image with big "Services" headline */}
      <section className="relative min-h-[55vh] bg-smida-blue overflow-hidden">
        <Image
          src="/images/services-hero.jpg"
          alt=""
          fill
          priority
          quality={82}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 25%" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top right, rgba(10,8,160,0.65) 0%, rgba(10,8,160,0.25) 40%, rgba(10,8,160,0) 70%)",
          }}
        />

        <div className="relative z-10 flex flex-col justify-end min-h-[55vh] pb-16 sm:pb-20">
          <div className="max-w-[1160px] mx-auto px-6 lg:px-12 w-full">
            <h1
              className="text-[56px] sm:text-[80px] lg:text-[96px] font-bold text-white leading-[1.02]"
              style={{ letterSpacing: "-0.025em" }}
            >
              Services
            </h1>
          </div>
        </div>
      </section>

      {/* Intro: The Smida Execution System — two-column */}
      <section className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <h2
                className="text-[40px] sm:text-[52px] lg:text-[60px] font-bold text-smida-blue leading-[1.05] mb-6"
                style={{ letterSpacing: "-0.025em" }}
              >
                <span className="block">The Smida</span>
                <span className="block">Execution</span>
                <span className="block">System</span>
              </h2>
              <EyebrowLabel className="mt-2">
                Turn strategy into measurable results.
              </EyebrowLabel>
            </div>

            <div className="lg:col-span-6 lg:pt-3 space-y-5 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Smida helps leadership teams define the few priorities that
                matter most, translate them into action plans, and run the
                execution cadence needed to deliver results.
              </p>
              <p>
                Most companies have enough ambition, ideas, and talented
                people. The challenge is making execution clear enough.
                Priorities need to be focused. Targets need to be concrete.
                Ownership needs to be explicit. Progress needs to be reviewed
                consistently. Decisions need to happen at the right pace.
              </p>
              <p className="font-bold">
                Smida helps build the management system that makes this happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A practical three-phase program */}
      <section id="three-phase" className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-6 max-w-[920px] mx-auto"
              style={{ letterSpacing: "-0.025em" }}
            >
              A practical three-phase program
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed max-w-[1100px] mx-auto">
              We work with leadership teams in a clear flow: diagnose where
              execution is getting stuck, build the system that turns
              priorities into action, and run the cadence that drives progress.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-y-14 gap-x-6 lg:gap-x-8 lg:gap-y-0 items-stretch pt-7">
            {phases.map((p) => (
              <div key={p.num} className="relative">
                {/* Numbered badge sitting on top edge */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-10 w-14 h-14 rounded-full bg-accent-green flex items-center justify-center shadow-md">
                  <span className="text-[20px] font-bold text-white">
                    {p.num}
                  </span>
                </div>

                <div className="bg-light-grey border border-smida-blue/45 rounded-2xl p-7 sm:p-8 pt-12 h-full flex flex-col">
                  <h3
                    className="text-[28px] sm:text-[32px] font-bold text-smida-blue mb-3"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {p.title}
                  </h3>

                  <p className="text-[15px] sm:text-[16px] text-smida-blue font-bold leading-snug mb-5">
                    {p.sub}
                  </p>

                  <div className="text-[14px] sm:text-[15px] text-black leading-relaxed mb-6">
                    {/* Min-heights only kick in at lg+ where cards sit
                        side-by-side and we want "The goal" / "Typical outputs"
                        to align across columns. On mobile cards stack so the
                        floors would just create dead space. */}
                    <p className="mb-5 lg:min-h-[175px]">{p.paragraphs[0]}</p>
                    <p className="lg:min-h-[105px]">{p.paragraphs[1]}</p>
                  </div>

                  <div>
                    <p className="text-[15px] text-smida-blue font-bold mb-3">
                      Typical outputs
                    </p>
                    <ul className="space-y-1.5">
                      {p.outputs.map((o) => (
                        <li
                          key={o}
                          className="flex gap-2 items-baseline text-[13px] sm:text-[14px] text-black leading-snug"
                        >
                          <span className="text-smida-blue flex-shrink-0 leading-none">
                            •
                          </span>
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative blue band with S-mark */}
      <BlueBand
        bgImage="/images/services-band.jpg"
        leftText=""
        rightText=""
        height="short"
        logoHeight={130}
      />

      {/* Engagement options */}
      <section id="engagements" className="bg-white py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <h2
            className="text-center text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-14"
            style={{ letterSpacing: "-0.025em" }}
          >
            Engagement options
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {engagements.map((e) => (
              <div
                key={e.name}
                className="rounded-2xl overflow-hidden flex flex-col h-full bg-white/40"
              >
                {/* Green header */}
                <div className="bg-accent-green p-6 sm:p-7">
                  <p className="font-eyebrow text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-white font-medium mb-2">
                    {e.duration}
                  </p>
                  <h3
                    className="text-[22px] sm:text-[26px] font-bold text-white leading-tight"
                    style={{ letterSpacing: "-0.015em" }}
                  >
                    {e.name}
                  </h3>
                </div>

                {/* Body on grey */}
                <div className="bg-[#e6e6e3] p-6 sm:p-7 flex flex-col flex-1">
                  <p className="text-[15px] text-black leading-relaxed mb-6 lg:min-h-[96px]">
                    {e.body}
                  </p>

                  <p className="font-eyebrow text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-smida-blue font-bold mb-3">
                    Includes
                  </p>
                  <ul className="space-y-2 mb-7 flex-1">
                    {e.includes.map((i) => (
                      <li
                        key={i}
                        className="flex gap-2 items-baseline text-[14px] text-black leading-snug"
                      >
                        <span className="text-accent-green flex-shrink-0 leading-none">
                          •
                        </span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5 border-t border-accent-green/50 lg:min-h-[140px]">
                    <p className="font-eyebrow text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-smida-blue font-bold mb-2">
                      Best for
                    </p>
                    <p className="text-[14px] text-black leading-relaxed">
                      {e.bestFor}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why this works (4 pillars on green cards) */}
      <section className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-[820px] mx-auto mb-14">
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-6"
              style={{ letterSpacing: "-0.025em" }}
            >
              Why this works
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed">
              The Smida Execution System is built around four principles:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="bg-accent-green rounded-2xl p-7 h-full"
              >
                <p className="font-eyebrow text-[15px] sm:text-[17px] uppercase tracking-[0.14em] text-white font-bold mb-4">
                  {p.title}
                </p>
                <p className="text-[16px] sm:text-[17px] text-white leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-smida-blue py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-[820px] mx-auto">
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-white leading-[1.1] mb-6"
              style={{ letterSpacing: "-0.025em" }}
            >
              Ready to turn strategy into results?
            </h2>
            <p className="text-[16px] sm:text-[17px] text-white/75 leading-relaxed mb-10 max-w-[640px] mx-auto">
              Let&apos;s discuss your current priorities, where execution is
              getting stuck, and what kind of system would help your leadership
              team get more done.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
