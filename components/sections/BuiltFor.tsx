"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { fadeUp, stagger } from "@/lib/animations";

const triggers = [
  "A value creation plan needs to become concrete action",
  "A transformation is not moving as planned",
  "Leadership teams need sharper priorities and ownership",
  "The company needs a stronger performance cadence",
  "A technology or AI agenda needs to move from ambition to adoption",
];

export default function BuiltFor() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="built-for"
      className="bg-white py-24 lg:min-h-[520px] flex flex-col justify-center"
    >
      <div className="max-w-[1160px] w-full mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={fadeUp}
            className="text-center max-w-[920px] mx-auto text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1] mb-14"
            style={{ letterSpacing: "-0.025em" }}
          >
            Built for leadership teams with ambitious agendas
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <motion.p
              variants={fadeUp}
              className="text-[16px] sm:text-[17px] text-black leading-relaxed"
            >
              Smida is designed for companies that have a clear ambition but
              need stronger focus, structure, and momentum in execution.
              Typical situations include large-scale business, technology and
              AI transformations, growth acceleration, performance improvement,
              operating model changes, value creation plan implementation, and
              leadership teams that need to align around a sharper execution
              agenda.
            </motion.p>

            <div>
              <motion.p
                variants={fadeUp}
                className="text-[16px] sm:text-[17px] text-black font-bold mb-5"
              >
                Smida is especially relevant when:
              </motion.p>

              <motion.ul variants={stagger} className="space-y-2.5">
                {triggers.map((t) => (
                  <motion.li
                    key={t}
                    variants={fadeUp}
                    className="flex gap-3 items-baseline text-[15px] sm:text-[16px] text-black leading-relaxed"
                  >
                    <span className="text-accent-green flex-shrink-0 leading-none">
                      •
                    </span>
                    <span>{t}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
