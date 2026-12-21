"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import HeroSmarks from "@/components/layout/HeroSmarks";

export type HookVariant = "frustration" | "results";

const hooks: Record<HookVariant, string> = {
  frustration:
    "Grinding hard on work that doesn't quite feel like yours?",
  results:
    "Ready for work that pays fairly and actually means something?",
};

const SUBHEADLINE =
  "Answer 12 questions to score your pay, purpose, and progression against peers at your level \u2014 and find out the one thing to change first.";

interface HeroRecruitingProps {
  hookVariant?: HookVariant;
}

export default function HeroRecruiting({ hookVariant = "frustration" }: HeroRecruitingProps) {
  return (
    <section className="relative min-h-screen bg-smida-blue flex flex-col items-center justify-center px-6 overflow-hidden">
      <HeroSmarks />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-[820px]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <h1
          className="text-[40px] sm:text-[64px] font-bold text-white leading-[1.05] mb-6"
          style={{ letterSpacing: "-0.03em" }}
        >
          {hooks[hookVariant]}
        </h1>

        <p className="text-[17px] sm:text-[20px] text-white/65 leading-relaxed mb-10 max-w-[640px]">
          {SUBHEADLINE}
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button href="/apply" variant="primary">
            Start the quiz
          </Button>
          <Button href="#value-prop-recruiting" variant="outline-light">
            See what it measures
          </Button>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="w-px h-8 bg-white/15" />
      </motion.div>
    </section>
  );
}
