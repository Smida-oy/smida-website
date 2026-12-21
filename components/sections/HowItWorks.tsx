"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

const steps = [
  {
    title: "Diagnose",
    sub: "Define the ambition and priorities",
    body: "We run a focused diagnostic to assess the business situation, current plans, ownership, metrics, and cadence. The goal is to align on the ambition, define the targets, and identify what matters most.",
    outputs: [
      "Business and execution diagnostic",
      "Current plan assessment",
      "Ambition level and targets",
      "3–5 strategic priorities",
      "Key bottlenecks and decision gaps",
      "Leadership alignment on key changes",
    ],
  },
  {
    title: "Build",
    sub: "Translate priorities into action",
    body: "We turn the agreed priorities and targets into concrete action plans, ownership structures, metrics, governance, and leadership cadence.",
    outputs: [
      "Priority-specific action plans",
      "Initiative portfolio and roadmap",
      "Targets, milestones and success metrics",
      "Ownership model",
      "Governance and decision forums",
      "Progress dashboard",
    ],
  },
  {
    title: "Run",
    sub: "Drive progress and solve problems",
    body: "We support leadership teams in running the execution system: preparing decision forums, tracking progress, solving bottlenecks, supporting initiative owners, and continuously improving the cadence.",
    outputs: [
      "Progress tracking and follow-up",
      "Decision and escalation routines",
      "Bottleneck solving",
      "Initiative owner support",
      "Leadership meeting preparation",
      "Continuous course correction",
    ],
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div variants={fadeUp} className="text-center mb-14">
            <EyebrowLabel className="mb-5">What we do</EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-6 max-w-[820px] mx-auto"
              style={{ letterSpacing: "-0.025em" }}
            >
              How we turn strategy into execution
            </h2>
            <p className="text-[16px] sm:text-[17px] text-black/70 leading-relaxed max-w-[1100px] mx-auto">
              We work with leadership teams in a practical three-step flow:
              diagnose the business and execution system, build the action
              plans and operating model, and run the cadence that turns
              priorities into progress.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch"
          >
            {steps.map((s) => (
              <motion.div key={s.title} variants={fadeUp} className="h-full">
                <div className="bg-white border border-accent-green/60 rounded-2xl p-7 h-full flex flex-col">
                  <h3
                    className="text-[28px] sm:text-[32px] font-bold text-smida-blue mb-5"
                    style={{ letterSpacing: "-0.02em" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[15px] text-smida-blue font-bold mb-2">
                    {s.sub}
                  </p>
                  <p className="text-[14px] text-black leading-relaxed mb-6">
                    {s.body}
                  </p>
                  <div className="mt-auto">
                    <p className="text-[15px] text-smida-blue font-bold mb-3">
                      Typical outputs
                    </p>
                    <ul className="space-y-1.5">
                      {s.outputs.map((o) => (
                        <li
                          key={o}
                          className="flex gap-2 items-baseline text-[13px] text-black leading-snug"
                        >
                          <span className="text-accent-green flex-shrink-0 leading-none">
                            •
                          </span>
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
