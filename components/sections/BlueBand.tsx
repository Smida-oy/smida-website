"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import Logo from "@/components/ui/Logo";

interface BlueBandProps {
  bgImage: string;
  leftText: string;
  rightText: string;
  height?: "short" | "tall";
  logoHeight?: number;
  /** 0–1; opacity of the smida-blue tint overlay. Default 0.4. Lower = image more visible. */
  tint?: number;
}

export default function BlueBand({
  bgImage,
  leftText,
  rightText,
  height = "short",
  logoHeight = 80,
  tint = 0.4,
}: BlueBandProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const minH =
    height === "tall"
      ? "min-h-[420px] sm:min-h-[520px]"
      : "min-h-[320px] sm:min-h-[420px]";

  return (
    <section
      ref={ref}
      className={`relative w-full overflow-hidden bg-smida-blue ${minH}`}
    >
      <Image
        src={bgImage}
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
          background: `linear-gradient(to bottom, rgba(10,8,160,${tint + 0.05}) 0%, rgba(10,8,160,${Math.max(tint - 0.2, 0)}) 50%, rgba(10,8,160,${tint + 0.05}) 100%)`,
        }}
      />

      <div
        className={`relative z-10 ${minH} flex items-center justify-center px-6 lg:px-12`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={
            leftText || rightText
              ? "grid grid-cols-[1fr_auto_1fr] items-center gap-6 sm:gap-12 max-w-[1160px] w-full"
              : "flex items-center justify-center"
          }
        >
          {(leftText || rightText) && (
            <p className="text-white/95 text-[16px] sm:text-[20px] lg:text-[22px] font-medium text-right leading-snug">
              {leftText}
            </p>
          )}

          <Logo
            markOnly
            variant="light"
            height={logoHeight}
            className="select-none"
          />

          {(leftText || rightText) && (
            <p className="text-white/95 text-[16px] sm:text-[20px] lg:text-[22px] font-medium text-left leading-snug">
              {rightText}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
