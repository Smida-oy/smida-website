"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";

export default function HeroGeneric() {
  return (
    <section className="relative min-h-screen bg-smida-blue overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        quality={82}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: "center 25%" }}
      />

      {/* Soft bottom-left gradient ensures legibility of overlaid text against
          the busier right-hand portion of the image. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top right, rgba(10,8,160,0.75) 0%, rgba(10,8,160,0.35) 35%, rgba(10,8,160,0) 65%)",
        }}
      />

      <div className="relative z-10 flex flex-col justify-end min-h-screen pb-32 sm:pb-44">
        <motion.div
          className="max-w-[1160px] mx-auto px-6 lg:px-12 w-full"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1
            className="text-[56px] sm:text-[80px] lg:text-[104px] font-bold text-white leading-[1.02] mb-8"
            style={{ letterSpacing: "-0.025em" }}
          >
            <span className="block">Focus on what matters.</span>
            <span className="block">Get more done.</span>
          </h1>

          <p className="text-[15px] sm:text-[18px] uppercase tracking-[0.18em] text-white/85 font-bold leading-relaxed mb-10">
            Smida helps leadership teams turn strategy into measurable results.
          </p>

          <Button href="/contact" variant="primary" size="lg">
            Get in touch
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
