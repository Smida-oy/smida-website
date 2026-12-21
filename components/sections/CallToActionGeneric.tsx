"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import Button from "@/components/ui/Button";
import { fadeUp, stagger } from "@/lib/animations";

export default function CallToActionGeneric() {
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
            className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-white leading-[1.1] mb-6"
            style={{ letterSpacing: "-0.025em" }}
          >
            Ready to turn strategy into results?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-[16px] sm:text-[17px] text-white/60 leading-relaxed mb-10"
          >
            Let&apos;s discuss where execution is getting stuck and what would
            help your leadership team focus on what matters.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Button href="/contact" variant="primary">
              Get in touch
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
