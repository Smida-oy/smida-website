"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

export default function Insight() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="insight"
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
              <EyebrowLabel className="mb-5">Insight</EyebrowLabel>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              High-performing execution is a system.
            </motion.h2>
          </div>

          {/* lg:pt-[44px] offsets eyebrow + mb-5 so the body's first line
              aligns with the heading start. */}
          <div className="lg:col-span-6 lg:pt-[44px]">
            <motion.p
              variants={fadeUp}
              className="text-[16px] sm:text-[17px] text-black leading-relaxed"
            >
              Execution improves when leadership teams connect strategy,
              priorities, action plans, ownership, metrics, meetings and
              decisions into one operating model. When the system is clear,
              people know what matters, what they own, how progress is
              measured, and where decisions are made.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
