"use client";

import { motion } from "motion/react";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onBlue?: boolean;
}

export default function Card({
  children,
  className = "",
  onBlue = false,
}: CardProps) {
  const bg = onBlue ? "bg-white/10 border-white/10" : "bg-white border-black/8";
  return (
    <motion.div
      className={`${bg} border rounded-2xl p-8 ${className}`}
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(10,8,160,0.10)" }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
