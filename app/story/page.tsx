import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import BlueBand from "@/components/sections/BlueBand";

export const metadata: Metadata = {
  title: "Story",
  description:
    "Why Smida exists. Lessons from BCG, Wolt, Supercell, and PE on turning strategy into execution.",
};

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] bg-smida-blue overflow-hidden">
        <Image
          src="/images/story-hero.jpg"
          alt=""
          fill
          priority
          quality={82}
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 30%" }}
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
              Our Story
            </h1>
          </div>
        </div>
      </section>

      {/* Intro: 2-col, big blue heading + body paragraphs */}
      <section className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
                style={{ letterSpacing: "-0.025em" }}
              >
                Smida was created from firsthand experience of the
                strategy-execution gap.
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-3 space-y-5 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Founder Sixten Blomqvist has seen this challenge from several
                angles: as a strategy consultant at BCG, as a Regional General
                Manager and Director of Operations at Wolt, as CFO in a
                PE-backed company, and as Chief of Staff to the CTO at
                Supercell.
              </p>
              <p>
                Across these roles, one pattern has been consistent: companies
                rarely lack ambition, ideas, or talented people. The real
                challenge is turning priorities into focused action across the
                organization. Too often, execution gets diluted by too many
                priorities, unclear ownership, fragmented initiatives, slow
                decisions, and weak follow-through. Teams stay busy, but the
                most important outcomes do not move fast enough.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blue band with split overlay text */}
      <BlueBand
        bgImage="/images/story-band.jpg"
        leftText="We help organizations"
        rightText="clarify what matters most"
        height="short"
        logoHeight={90}
      />

      {/* Lower body — two paragraphs side-by-side, then a centered ALL CAPS pull quote */}
      <section className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-20">
            <p className="text-[16px] sm:text-[17px] text-black leading-relaxed">
              At Wolt and Supercell, Sixten worked with the Nordic scale-up
              playbook in practice: autonomy with accountability, short
              decision cadences, and relentless clarity. High performance does
              not come from adding bureaucracy. It comes from giving teams
              ownership while keeping outcomes, priorities, and decisions
              exceptionally clear.
            </p>
            <p className="text-[16px] sm:text-[17px] text-black leading-relaxed">
              Smida brings this execution discipline to leadership teams. We
              help organizations clarify what matters most, focus on the few
              priorities that drive results, define clear ownership, and build
              the cadence needed for better decisions and consistent progress.
            </p>
          </div>

          <p
            className="text-center max-w-[1100px] mx-auto text-[15px] sm:text-[18px] uppercase tracking-[0.18em] text-smida-blue font-bold leading-relaxed"
          >
            When these pieces fit together, execution becomes less chaotic and
            more systematic. Teams align faster, leaders decide better, and
            the organization gets more important work done.
          </p>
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
              Let&apos;s discuss where execution is getting stuck and what
              would help your leadership team focus on what matters.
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
