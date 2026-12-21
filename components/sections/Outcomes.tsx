"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

const outcomes = [
  "Leadership aligns around fewer, clearer priorities",
  "Teams understand what matters and why",
  "Ownership becomes visible and actionable",
  "Meetings become decision-oriented",
  "Progress is measured consistently",
];

export default function Outcomes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="outcomes"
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
          <div className="lg:col-span-5">
            <motion.div variants={fadeUp}>
              <EyebrowLabel className="mb-5">Outcomes</EyebrowLabel>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              What changes when execution works
            </motion.h2>
          </div>

          {/* lg:pt-[44px] offsets eyebrow + mb-5 so the first list item
              aligns with the heading start. */}
          <motion.ul
            variants={stagger}
            className="lg:col-span-7 space-y-5 lg:pt-[44px]"
          >
            {outcomes.map((o) => (
              <motion.li
                key={o}
                variants={fadeUp}
                className="flex gap-3 items-start text-[16px] sm:text-[17px] text-black leading-relaxed"
              >
                <span className="text-accent-green mt-1 flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8L6.5 11.5L13 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>{o}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
