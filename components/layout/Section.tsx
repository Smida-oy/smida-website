import { ReactNode } from "react";

type BgVariant = "blue" | "light-grey" | "white";

interface SectionProps {
  children: ReactNode;
  bg?: BgVariant;
  id?: string;
  className?: string;
}

const bgClasses: Record<BgVariant, string> = {
  blue: "bg-smida-blue text-white",
  "light-grey": "bg-light-grey text-black",
  white: "bg-white text-black",
};

export default function Section({
  children,
  bg = "white",
  id,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`${bgClasses[bg]} ${className}`}>
      <div className="max-w-[1160px] mx-auto px-6 lg:px-12 py-24">
        {children}
      </div>
    </section>
  );
}
