"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

const pillars = [
  {
    title: "Clarity",
    body: "Define the ambition, target level, and what success needs to look like.",
  },
  {
    title: "Focus",
    body: "Identify the few priorities that matter and translate them into measurable outcomes.",
  },
  {
    title: "Ownership",
    body: "Make accountability explicit across leaders, teams, initiatives, and targets.",
  },
  {
    title: "Cadence",
    body: "Create the rhythm for progress reviews, decisions, and course correction.",
  },
];

export default function SmidaApproach() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="approach" className="bg-light-grey py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div
            variants={fadeUp}
            className="text-center max-w-[820px] mx-auto mb-14"
          >
            <EyebrowLabel className="mb-5">Smida approach</EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-6"
              style={{ letterSpacing: "-0.025em" }}
            >
              The Smida execution system
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed">
              Smida helps leadership teams build the management system that
              turns strategic intent into focused execution.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
          >
            {pillars.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className="h-full">
                <div className="bg-accent-green rounded-2xl p-7 h-full">
                  <p className="font-eyebrow text-[15px] sm:text-[17px] uppercase tracking-[0.14em] text-white font-bold mb-4">
                    {p.title}
                  </p>
                  <p className="text-[16px] sm:text-[17px] text-white leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
