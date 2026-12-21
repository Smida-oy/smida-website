import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import BlueBand from "@/components/sections/BlueBand";
import CareersForm from "@/components/ui/CareersForm";

export const metadata: Metadata = {
  title: { absolute: "Join Smida" },
  description:
    "Smida is looking for exceptional consultants and operators who want to work on meaningful transformation agendas and help build a new kind of execution-focused consulting company.",
};

const whyJoin = [
  {
    title: "Real impact",
    body: "Work on the priorities that matter most to CEOs, founders, investors, and leadership teams.",
  },
  {
    title: "Strategy and implementation",
    body: "Go beyond recommendations. Help clients build the operating rhythm, ownership, and momentum needed to deliver results.",
  },
  {
    title: "Senior exposure",
    body: "Work directly with decision-makers, not five layers away from the actual agenda.",
  },
  {
    title: "High standards, low bureaucracy",
    body: "We value clear thinking, ownership, pace, and practical output over internal politics and unnecessary process.",
  },
  {
    title: "Entrepreneurial growth",
    body: "Join early and help shape the company, offering, culture, and ways of working.",
  },
];

const workOn = [
  {
    title: "Strategy-to-execution translation",
    body: "Turning strategic priorities into concrete action plans with owners, targets, and governance.",
  },
  {
    title: "Transformation programs",
    body: "Supporting large-scale business transformations from design to implementation.",
  },
  {
    title: "Performance improvement",
    body: "Helping companies improve commercial, operational, or organizational performance.",
  },
  {
    title: "Operating model and cadence design",
    body: "Building the management system: decision forums, meeting rhythm, dashboards, roles, and accountability.",
  },
  {
    title: "Leadership alignment",
    body: "Helping leadership teams focus on fewer priorities, make better decisions, and build execution momentum.",
  },
];

const roles = [
  {
    title: "Principal Consultants",
    body: "For senior professionals who can own client relationships, shape transformation agendas, lead teams, and help build Smida's offering.",
    background: [
      "Manager / Principal-level consulting experience from a top-tier firm",
      "Consulting + operator background highly valued",
      "Experience in transformation, performance improvement, operating model, or strategy execution",
      "Commercial mindset and ability to build trusted client relationships",
    ],
  },
  {
    title: "Project Leaders",
    body: "For experienced consultants or operators who can lead client workstreams, manage senior stakeholders, structure ambiguous problems, and drive execution.",
    background: [
      "5+ years in top-tier consulting, strategy, transformation, or high-growth operating roles",
      "Experience leading projects or workstreams",
      "Strong problem-solving and communication skills",
      "Ability to turn complexity into clear actions",
    ],
  },
  {
    title: "Consultants",
    body: "For high-potential talent who can support analysis, project management, client materials, and execution follow-up.",
    background: [
      "1–3 years in consulting, scale-up operations, or analytical business roles",
      "Strong analytical, problem-solving, and communication skills",
      "Ability to structure ambiguity and turn analysis into clear insights",
      "High ownership, strong attention to detail, and willingness to support hands-on execution",
    ],
  },
];

const thriveAttributes = [
  "Like solving ambiguous business problems",
  "Care about implementation, not just recommendations",
  "Are comfortable working with senior leaders",
  "Think in systems: priorities, people, ownership, incentives, cadence",
  "Have high standards",
  "Are structured, proactive, and reliable",
  "Want to help build a company, not just work in one",
  "Enjoy both analytical problem-solving and driving people toward action",
];

const howWeWork = [
  {
    title: "Clarity first",
    body: "We make problems, priorities, and decisions explicit.",
  },
  {
    title: "Few things, done well",
    body: "We focus energy on the work that creates the most impact.",
  },
  {
    title: "Ownership matters",
    body: "People are trusted to own outcomes, not just tasks.",
  },
  {
    title: "High pace, calm execution",
    body: "We move fast without creating unnecessary chaos.",
  },
  {
    title: "Practical over theoretical",
    body: "Good ideas matter. Implemented ideas matter more.",
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero — full-bleed image with eyebrow + headline + subhead + CTA */}
      <section className="relative min-h-screen bg-smida-blue overflow-hidden">
        <Image
          src="/images/join-hero.jpg"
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
              "linear-gradient(to top right, rgba(10,8,160,0.7) 0%, rgba(10,8,160,0.3) 45%, rgba(10,8,160,0) 75%)",
          }}
        />

        <div className="relative z-10 flex flex-col justify-end min-h-screen pb-20 sm:pb-28">
          <div className="max-w-[1160px] mx-auto px-6 lg:px-12 w-full">
            <EyebrowLabel theme="dark" className="!text-white/85 mb-6">
              Join Smida
            </EyebrowLabel>
            <h1
              className="text-[48px] sm:text-[72px] lg:text-[88px] font-bold text-white leading-[1.02] mb-8"
              style={{ letterSpacing: "-0.025em" }}
            >
              <span className="lg:block">Build the company that</span>{" "}
              <span className="lg:block">helps teams get more done</span>
            </h1>
            <p className="text-[14px] sm:text-[16px] uppercase tracking-[0.18em] text-white/85 font-bold leading-relaxed max-w-[1000px] mb-10">
              Smida helps leadership teams turn strategy into measurable
              results. We are looking for exceptional consultants and
              operators who want to work on meaningful transformation agendas
              — and help build a new kind of execution-focused consulting
              company.
            </p>
            <Button href="#apply" variant="primary" size="lg">
              Start a conversation
            </Button>
          </div>
        </div>
      </section>

      {/* Why Smida exists — 2-col on white */}
      <section className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <EyebrowLabel className="mb-5">Why Smida exists</EyebrowLabel>
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
                style={{ letterSpacing: "-0.025em" }}
              >
                Most companies do not need more strategy. They need better
                execution.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-[44px] space-y-5 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Organizations are full of ambition, ideas, priorities, and
                initiatives. But too often, the most important work gets
                diluted by unclear focus, fragmented ownership, and slow
                decision-making.
              </p>
              <p className="font-bold">Smida exists to close that gap.</p>
              <p>
                We work with leadership teams to build the practical execution
                system that turns strategy into measurable results: clear
                priorities, accountable owners, decision-oriented cadence, and
                hands-on transformation support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative blue band with S-mark — lighter tint so the image shows */}
      <BlueBand
        bgImage="/images/join-band.jpg"
        leftText=""
        rightText=""
        height="short"
        logoHeight={120}
        tint={0.15}
      />

      {/* Why Join Smida — A different kind of consulting company (light grey) */}
      <section className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14">
            <div className="lg:col-span-6">
              <EyebrowLabel className="mb-5">Why join Smida</EyebrowLabel>
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
                style={{ letterSpacing: "-0.025em" }}
              >
                A different kind of consulting company
              </h2>
            </div>
            {/* lg:pt-[44px] offsets eyebrow height (~24px) + its mb-5 (20px)
                so the body's first line aligns with the heading start. */}
            <div className="lg:col-span-6 lg:pt-[44px] space-y-5 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Smida is built for people who want the best parts of
                consulting and operating: sharp problem-solving, senior client
                exposure, real implementation work, and measurable outcomes.
              </p>
              <p>
                We are not building a traditional slide-production machine. We
                are building a focused, high-trust team that works close to
                leadership teams and helps them make change happen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {whyJoin.map((w) => (
              <div
                key={w.title}
                className="border-l-[3px] border-accent-green pl-6"
              >
                <h3
                  className="text-[18px] sm:text-[20px] font-bold text-smida-blue mb-3"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {w.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] text-black leading-relaxed">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you will work on (white) */}
      <section className="bg-white py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-14">
            <div className="lg:col-span-6">
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
                style={{ letterSpacing: "-0.025em" }}
              >
                What you will work on
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pt-3 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Our work sits at the intersection of strategy, transformation,
                and execution. Typical client situations include large-scale
                business, technology and AI transformations, growth
                acceleration, performance improvement, operating model change,
                value creation plan implementation, and leadership team
                alignment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {workOn.map((w) => (
              <div
                key={w.title}
                className="border-l-[3px] border-accent-green pl-6"
              >
                <h3
                  className="text-[18px] sm:text-[20px] font-bold text-smida-blue mb-3"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {w.title}
                </h3>
                <p className="text-[15px] sm:text-[16px] text-black leading-relaxed">
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current focus areas — KEEP existing 3-card layout */}
      <section className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="max-w-[820px] mb-14">
            <EyebrowLabel className="mb-5">
              Who we are looking for
            </EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              Current focus areas
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {roles.map((r) => (
              <div
                key={r.title}
                className="bg-white rounded-2xl p-7 sm:p-8 h-full flex flex-col"
              >
                <h3
                  className="text-[22px] sm:text-[24px] font-bold text-black mb-4"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {r.title}
                </h3>
                {/* Min-height ensures "Ideal background" headers align across
                    columns at lg+. On mobile cards stack, so no floor needed. */}
                <p className="text-[14px] sm:text-[15px] text-black/70 leading-relaxed mb-6 lg:min-h-[116px]">
                  {r.body}
                </p>
                <p className="text-[15px] sm:text-[16px] text-smida-blue font-bold mb-3">
                  Ideal background
                </p>
                <ul className="space-y-2">
                  {r.background.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 items-baseline text-[14px] text-black/75 leading-snug"
                    >
                      <span className="text-smida-blue flex-shrink-0 leading-none">
                        •
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who thrives at Smida — full-bleed blue with image (extra blue tint) */}
      <section
        id="thrives"
        className="relative bg-smida-blue overflow-hidden py-24 sm:py-32"
      >
        <Image
          src="/images/join-thrives.jpg"
          alt=""
          fill
          priority
          quality={82}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(rgba(10,8,160,0.6), rgba(10,8,160,0.6))",
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <EyebrowLabel theme="dark" className="!text-white/70 mb-5">
                Who thrives at Smida
              </EyebrowLabel>
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-white leading-[1.05]"
                style={{ letterSpacing: "-0.025em" }}
              >
                <span className="block">You will probably</span>
                <span className="block">enjoy Smida</span>
                <span className="block">if you…</span>
              </h2>
            </div>
            <ul className="lg:col-span-7 space-y-4">
              {thriveAttributes.map((a) => (
                <li
                  key={a}
                  className="flex gap-3 items-baseline text-[16px] sm:text-[17px] text-white leading-relaxed"
                >
                  <span className="text-white flex-shrink-0 leading-none">
                    •
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How we work (light grey bg, white cards) */}
      <section className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-[920px] mx-auto mb-14">
            <EyebrowLabel className="mb-5">How we work</EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold text-smida-blue leading-[1.1] mb-6"
              style={{ letterSpacing: "-0.025em" }}
            >
              <span className="block">Clear thinking.</span>
              <span className="block">Strong ownership.</span>
              <span className="block">Fast cadence.</span>
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed">
              The way we work internally reflects what we help clients build
              externally.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {howWeWork.map((h) => (
              <div
                key={h.title}
                className="bg-white rounded-2xl p-5 sm:p-6 h-full"
              >
                <p
                  className="font-eyebrow text-[12px] sm:text-[13px] uppercase tracking-[0.10em] text-smida-blue font-medium mb-3 leading-snug"
                  style={{ minHeight: 36 }}
                >
                  {h.title}
                </p>
                <p className="text-[14px] sm:text-[15px] text-black leading-relaxed">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply form — keeps the existing "Start a conversation" submit button */}
      <section id="apply" className="bg-white py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          <div className="max-w-[920px] mx-auto text-center mb-12">
            <EyebrowLabel className="mb-5">Join Smida</EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-6"
              style={{ letterSpacing: "-0.025em" }}
            >
              Interested in building Smida with us?
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed">
              We are looking for exceptional people with consulting,
              transformation, and operator backgrounds. If you are excited
              about helping companies focus on what matters and turn strategy
              into results, we would like to hear from you.
            </p>
          </div>
          <CareersForm />
        </div>
      </section>
    </>
  );
}
