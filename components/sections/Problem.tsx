"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

export default function Problem() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="problem"
      className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center"
    >
      <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
        >
          <div className="lg:col-span-6">
            <motion.div variants={fadeUp}>
              <EyebrowLabel className="mb-5">The problem</EyebrowLabel>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              <span className="block">Strategy is not</span>
              <span className="block">the hard part.</span>
              <span className="block">Execution is.</span>
            </motion.h2>
          </div>

          {/* lg:pt-[44px] offsets eyebrow (~24px) + mb-5 (20px) so the
              body's first line aligns with the heading start. */}
          <div className="lg:col-span-6 lg:pt-[44px]">
            <motion.p
              variants={fadeUp}
              className="text-[16px] sm:text-[17px] text-black leading-relaxed mb-5"
            >
              Most organizations do not lack ambition, ideas, or talent.
              Execution gets stuck when priorities are unclear, too many
              initiatives compete for attention, ownership is fragmented,
              decisions are slow, meetings do not lead to action, and progress
              is hard to see.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-[16px] sm:text-[17px] text-black font-bold leading-relaxed"
            >
              The result is a lot of activity, but not enough movement on the
              outcomes that matter most.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
