import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Strategy consulting discipline meets hands-on operating experience. Meet the people building Smida.",
};

const team: {
  name: string;
  role: string;
  photo: string;
  tagline: string;
}[] = [
  {
    name: "Sixten Blomqvist",
    role: "Founder and Principal Consultant",
    photo: "/team/sixten.png",
    tagline:
      "Consultant and operator with 15+ years of experience turning strategy into execution",
  },
  {
    name: "Lauri Kauppinen",
    role: "Principal Consultant",
    photo: "/team/lauri.png",
    tagline:
      "Hands-on business and transformation leader with 10+ years of experience in driving strategy execution",
  },
  {
    name: "Juuso Autio",
    role: "Project Leader",
    photo: "/team/juuso.png",
    tagline:
      "Transformation and strategy leader with 10+ years of experience turning change into measurable results",
  },
  {
    name: "Mikko Närhi",
    role: "Consultant",
    photo: "/team/mikko.png",
    tagline:
      "Quantitative problem solver bringing data, AI, and optimization into practical business execution",
  },
];

export default function TeamPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] bg-smida-blue overflow-hidden">
        <Image
          src="/images/team-hero.jpg"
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
              Team
            </h1>
          </div>
        </div>
      </section>

      {/* Intro: 2-col */}
      <section className="bg-white py-24 lg:min-h-[400px] flex flex-col justify-center">
        <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-6">
              <h2
                className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
                style={{ letterSpacing: "-0.025em" }}
              >
                <span className="block">Built by operators</span>
                <span className="block">and strategists</span>
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-3">
              <p className="text-[16px] sm:text-[17px] text-black leading-relaxed">
                Smida combines strategy consulting discipline with hands-on
                operating experience. Our team has worked across strategy,
                operations, finance, technology, and transformation — helping
                leadership teams turn ambitious plans into measurable progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder bio + team roster on light-grey */}
      <section className="bg-light-grey py-24">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
          {/* Sixten featured: photo left, bio right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-32">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                className="rounded-full overflow-hidden"
                style={{ width: 320, height: 320 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/team/sixten.png"
                  alt="Sixten Blomqvist"
                  className="w-full h-full object-cover"
                  style={{ transform: "scale(1.08)" }}
                />
              </div>
              <h3
                className="text-[22px] sm:text-[24px] font-bold text-smida-blue mt-7 text-center"
                style={{ letterSpacing: "-0.015em" }}
              >
                Sixten Blomqvist
              </h3>
              <EyebrowLabel className="mt-2 text-center">
                Founder and Principal Consultant
              </EyebrowLabel>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[16px] sm:text-[17px] text-black leading-relaxed">
              <p>
                Sixten Blomqvist is the founder of Smida. He has worked across
                strategy, operations, finance, and execution as a former BCG
                Project Leader, Wolt Regional Manager and Director of
                Operations, CFO in a PE-backed company, and Chief of Staff to
                the CTO at Supercell.
              </p>
              <p>
                Across these roles, Sixten has seen the same pattern
                repeatedly: companies rarely lack ambition, ideas, or talented
                people. The harder challenge is turning priorities into focused
                action across the organization.
              </p>
              <p>
                At Wolt and Supercell, he worked with the Nordic scale-up
                playbook in practice: autonomy with accountability, short
                decision cadences, and relentless clarity.
              </p>
              <p>
                This experience shaped Smida&apos;s approach to execution —
                helping leadership teams clarify what matters, focus on fewer
                priorities, define clear ownership, and build the operating
                rhythm needed to turn strategy into measurable results.
              </p>
            </div>
          </div>

          {/* Team roster — 4 across */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
            {team.map((m) => (
              <div
                key={m.name}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="rounded-full overflow-hidden"
                  style={{ width: 200, height: 200 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-full h-full object-cover"
                    style={{ transform: "scale(1.08)" }}
                  />
                </div>
                <h3
                  className="text-[18px] sm:text-[19px] font-bold text-smida-blue mt-5"
                  style={{ letterSpacing: "-0.015em" }}
                >
                  {m.name}
                </h3>
                {/* Smaller, single-line eyebrow so the longest role
                    ("FOUNDER AND PRINCIPAL CONSULTANT") fits without wrapping.
                    Min-height keeps the body taglines aligned. */}
                <p
                  className="font-eyebrow text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.08em] text-smida-blue/50 mt-3 whitespace-nowrap"
                  style={{ minHeight: 20 }}
                >
                  {m.role.toUpperCase()}
                </p>
                <p className="text-[14px] sm:text-[15px] text-black leading-relaxed mt-5">
                  {m.tagline}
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
