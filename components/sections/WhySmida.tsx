"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { fadeUp, stagger } from "@/lib/animations";

const differentiators = [
  {
    title: "Strategy discipline",
    body: "Structured problem-solving, sharp prioritization, and clear executive-level communication.",
  },
  {
    title: "Operator mindset",
    body: "Practical implementation support that works in real organizations, not just in slide decks.",
  },
  {
    title: "Execution focus",
    body: "A clear focus on measurable progress, ownership, decisions, and business impact.",
  },
];

export default function WhySmida() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="why-smida"
      className="relative bg-smida-blue overflow-hidden py-24 sm:py-32"
    >
      <Image
        src="/images/why-smida.jpg"
        alt=""
        fill
        quality={82}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, rgba(10,8,160,0.55) 0%, rgba(10,8,160,0.35) 50%, rgba(10,8,160,0.55) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div
            variants={fadeUp}
            className="rounded-2xl bg-smida-blue/55 backdrop-blur-md p-8 sm:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <h2
                  className="text-[40px] sm:text-[52px] lg:text-[60px] font-bold text-white leading-[1.05] mb-6"
                  style={{ letterSpacing: "-0.025em" }}
                >
                  Why Smida
                </h2>
                <p className="text-[16px] sm:text-[17px] text-white leading-relaxed">
                  Smida combines strategy consulting discipline with hands-on
                  operating experience. We do not stop at recommendations. We
                  help leadership teams build the practical routines,
                  ownership, and cadence needed to make execution happen.
                </p>
              </div>

              <motion.div
                variants={stagger}
                className="lg:col-span-7 lg:pl-6 flex flex-col gap-7"
              >
                {differentiators.map((d, i) => (
                  <motion.div
                    key={d.title}
                    variants={fadeUp}
                    className="flex gap-5 items-center"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-green flex items-center justify-center">
                      <span className="text-[16px] font-bold text-white">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[18px] sm:text-[20px] font-bold text-white mb-1.5">
                        {d.title}
                      </h3>
                      <p className="text-[15px] sm:text-[16px] text-white/90 leading-relaxed">
                        {d.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
