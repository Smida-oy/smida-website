"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import Section from "@/components/layout/Section";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

const dimensions = [
  {
    num: "1",
    title: "Clarity",
    body: "Are the right priorities visible to the whole team, and few enough that execution is possible?",
  },
  {
    num: "2",
    title: "Ownership",
    body: "Is accountability for each outcome unambiguous, or do important things fall between teams?",
  },
  {
    num: "3",
    title: "Cadence",
    body: "Does your operating rhythm force decisions and follow-through, or just generate more meetings?",
  },
];

export default function ValueProp() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <Section bg="white" id="value-prop">
      <motion.div
        ref={ref}
        variants={stagger}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUp} className="max-w-[720px] mb-14">
          <EyebrowLabel className="mb-5">What it measures</EyebrowLabel>
          <h2
            className="text-[32px] sm:text-[44px] font-medium text-black leading-tight"
            style={{ letterSpacing: "-0.025em" }}
          >
            Three things separate transformations that deliver from transformations that stall.
          </h2>
          <p className="mt-6 text-[16px] sm:text-[17px] text-black/60 leading-relaxed">
            The Smida Execution Assessment measures the three variables that most often break when
            leadership teams get stuck.
          </p>
          <p className="mt-4 text-[16px] sm:text-[17px] text-black/60 leading-relaxed">
            These are the three variables we&apos;ve seen break when strategy is clear but
            execution isn&apos;t.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch"
        >
          {dimensions.map((d) => (
            <motion.div
              key={d.num}
              variants={fadeUp}
              whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(10,8,160,0.10)" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full rounded-2xl border border-black/8 bg-white p-7"
            >
              <p
                className="text-[56px] font-bold text-smida-blue/25 leading-none mb-4"
                style={{ letterSpacing: "-0.03em" }}
              >
                {d.num}
              </p>
              <h3
                className="text-[22px] font-medium text-black mb-3"
                style={{ letterSpacing: "-0.015em" }}
              >
                {d.title}
              </h3>
              <p className="text-[15px] text-black/60 leading-relaxed">
                {d.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
