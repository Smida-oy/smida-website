"use client";

import { useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { useRef } from "react";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import { fadeUp, stagger } from "@/lib/animations";

const cases = [
  {
    title: "Business Transformation",
    body: "A leadership team had too many parallel initiatives and unclear ownership. Smida helped narrow the agenda to 3–5 priorities, define owners, create action plans, and install a leadership cadence.",
  },
  {
    title: "Technology Transformation",
    body: "A company had a major technology and AI agenda, but execution was fragmented. Smida helped turn the ambition into clear priorities, initiatives, owners, governance, and progress tracking.",
  },
  {
    title: "Value Creation Plan Implementation",
    body: "A PE-backed business needed stronger rhythm around performance improvement. Smida helped connect targets, owners, initiatives, and monthly follow-up.",
  },
  {
    title: "Operating Model Redesign",
    body: "A company needed a clearer operating model to support execution. Smida helped define the structure, roles, responsibilities, and leadership cadence.",
  },
];

// Use percentage-based off-screen positions so a card always exits in the
// direction it was being dragged, never snapping back across the user's gesture.
const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? "100%" : "-100%" }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? "-100%" : "100%" }),
};

function ArrowButton({
  direction,
  onClick,
  ariaLabel,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="shrink-0 flex items-center justify-center rounded-full bg-accent-green text-white hover:bg-accent-green/90 hover:scale-[1.04] transition-all"
      style={{ width: 56, height: 56 }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: direction === "prev" ? "rotate(180deg)" : undefined,
        }}
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </button>
  );
}

export default function CaseExamples() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const current = cases[index];

  const goTo = (next: number, dir: number) => {
    const wrapped = ((next % cases.length) + cases.length) % cases.length;
    setState([wrapped, dir]);
  };
  const goPrev = () => goTo(index - 1, -1);
  const goNext = () => goTo(index + 1, 1);
  const goToIndex = (i: number) => {
    if (i === index) return;
    goTo(i, i > index ? 1 : -1);
  };

  return (
    <section id="case-examples" className="bg-light-grey py-24">
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div
            variants={fadeUp}
            className="text-center max-w-[920px] mx-auto mb-14"
          >
            <EyebrowLabel className="mb-5">Case examples</EyebrowLabel>
            <h2
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-smida-blue leading-[1.1]"
              style={{ letterSpacing: "-0.025em" }}
            >
              Typical situations where Smida creates impact
            </h2>
          </motion.div>

          <motion.div variants={fadeUp}>
            {/* Carousel: arrows hidden on mobile (use swipe + dots instead) */}
            <div
              className="mx-auto flex items-center gap-4 sm:gap-6"
              style={{ maxWidth: 820 }}
            >
              <div className="hidden sm:block shrink-0">
                <ArrowButton
                  direction="prev"
                  onClick={goPrev}
                  ariaLabel="Previous case"
                />
              </div>

              <div
                className="case-card-frame relative flex-1 overflow-hidden"
                style={{ touchAction: "pan-y" }}
              >
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "tween", duration: 0.4, ease: [0.32, 0.72, 0, 1] },
                      opacity: { duration: 0.2 },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={1}
                    dragTransition={{ bounceStiffness: 500, bounceDamping: 30 }}
                    onDragEnd={(_, info) => {
                      const swipeThreshold = 60;
                      const velocityThreshold = 400;
                      if (
                        info.offset.x < -swipeThreshold ||
                        info.velocity.x < -velocityThreshold
                      ) {
                        goNext();
                      } else if (
                        info.offset.x > swipeThreshold ||
                        info.velocity.x > velocityThreshold
                      ) {
                        goPrev();
                      }
                    }}
                    className="absolute inset-0 cursor-grab active:cursor-grabbing"
                  >
                    <div className="bg-white border border-black/8 rounded-2xl p-8 h-full">
                      <h3
                        className="text-[24px] sm:text-[28px] font-medium text-black mb-5"
                        style={{ letterSpacing: "-0.02em" }}
                      >
                        {current.title}
                      </h3>
                      <p className="text-[16px] text-black/70 leading-relaxed">
                        {current.body}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="hidden sm:block shrink-0">
                <ArrowButton
                  direction="next"
                  onClick={goNext}
                  ariaLabel="Next case"
                />
              </div>
            </div>

            {/* Dots below */}
            <div className="flex justify-center gap-3 mt-8">
              {cases.map((c, i) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => goToIndex(i)}
                  aria-label={`Show case ${i + 1}: ${c.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className="rounded-full transition-all duration-200"
                  style={{
                    height: 10,
                    width: i === index ? 32 : 10,
                    backgroundColor:
                      i === index ? "#0a08a0" : "rgba(0, 0, 0, 0.3)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
