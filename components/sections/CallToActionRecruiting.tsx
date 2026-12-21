"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import { fadeUp, stagger } from "@/lib/animations";

const bullets = [
  "Takes 3 minutes",
  "Completely free",
  "Personalized score + first move",
];

export default function CallToActionRecruiting() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="bg-smida-blue py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center max-w-[640px] mx-auto"
        >
          <motion.h2
            variants={fadeUp}
            className="text-[36px] sm:text-[48px] font-medium text-white leading-tight mb-6"
            style={{ letterSpacing: "-0.025em" }}
          >
            Get your pay, purpose, and progression score in 3 minutes.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[16px] sm:text-[17px] text-white/60 leading-relaxed mb-10"
          >
            Plus the single highest-leverage move to make next &mdash; whether that&apos;s
            negotiating up, switching tracks, or joining a team like Smida.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <Button href="/apply" variant="primary">
              Start the quiz
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="flex flex-col sm:flex-row sm:justify-center gap-3 sm:gap-8 text-[14px] text-white/70"
          >
            {bullets.map((b) => (
              <li key={b} className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green" aria-hidden />
                {b}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
