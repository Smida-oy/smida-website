"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import Section from "@/components/layout/Section";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

type ClientProof = {
  name: string;
  href?: string;
  src?: string;
  placeholder?: boolean;
};

const clients: ClientProof[] = [
  {
    name: "Supercell",
    href: "https://supercell.com/en/",
    src: "/logos/clients/supercell.png",
  },
  // SIXTEN TO PROVIDE: four client logos to replace the placeholders below.
  // Per Sixten (2026-04): lean toward names the ICP recognizes (e.g. Altor-portfolio
  // companies, Nordic PE-backed operators) rather than SMEs the buyer won't know.
  { name: "Client 2", placeholder: true },
  { name: "Client 3", placeholder: true },
  { name: "Client 4", placeholder: true },
  { name: "Client 5", placeholder: true },
];

// SIXTEN TO VALIDATE: the four stats below anchor the credibility section.
// Only "30+ transformations delivered" is a number Sixten has confirmed; the
// other three are plausible placeholders with [TBD] labels. Replace the numbers
// (and optionally the labels) once Sixten has the real figures. Source of logic:
// the ICP won't be moved by client names they don't know,
// but will anchor on outcome numbers — EBITDA uplift, industry breadth, PE reach.
type Stat = {
  value: string;
  label: string;
  tbd?: boolean;
};

const stats: Stat[] = [
  { value: "30+", label: "Transformations delivered" },
  { value: "4pp", label: "Avg. EBITDA improvement", tbd: true },
  { value: "12+", label: "Industries served", tbd: true },
  { value: "15+", label: "Leading Nordic PE portfolio companies worked with", tbd: true },
];

export default function Credibility() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section bg="light-grey" id="credibility">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUp} className="max-w-[720px] mb-12">
          <EyebrowLabel className="mb-5">Who built this</EyebrowLabel>
          <h2
            className="text-[32px] sm:text-[44px] font-medium text-black leading-tight mb-6"
            style={{ letterSpacing: "-0.025em" }}
          >
            Built by operators who&apos;ve run transformations.
          </h2>
          <p className="text-[16px] sm:text-[17px] text-black/60 leading-relaxed">
            Sixten founded Smida after a decade running transformations &mdash; first as a
            top-tier management consultant, then as an operator at Wolt and Supercell. The
            assessment is the method he uses with clients.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="mb-14">
          <EyebrowLabel className="mb-6">Proven at</EyebrowLabel>
          <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
            {clients.map((c) =>
              c.placeholder ? (
                <div
                  key={c.name}
                  className="relative flex h-12 w-36 items-center justify-center rounded-md border border-dashed border-black/25 text-[11px] font-medium uppercase tracking-[0.12em] text-black/35"
                  aria-label={`${c.name} logo placeholder`}
                >
                  [LOGO TBD]
                </div>
              ) : (
                <a
                  key={c.name}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block h-12 w-36 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                  aria-label={`Visit ${c.name} website`}
                >
                  <Image
                    src={c.src!}
                    alt={c.name}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </a>
              )
            )}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="border-t border-black/10 pt-10"
        >
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dt
                  className="text-[44px] sm:text-[56px] font-bold text-smida-blue leading-none"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {s.value}
                </dt>
                <dd className="text-[13px] sm:text-[14px] text-black/60 leading-snug max-w-[220px]">
                  {s.label}
                  {s.tbd && (
                    <span className="ml-1 text-black/35">[TBD]</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
    </Section>
  );
}
