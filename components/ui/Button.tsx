import { ReactNode } from "react";

type Variant = "primary" | "outline-light" | "outline-dark";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  const sizes: Record<Size, string> = {
    sm: "text-[13px] px-5 py-2.5",
    md: "text-[15px] px-6 py-3",
    lg: "text-[17px] px-7 py-3.5",
  };

  const base = `inline-flex items-center gap-2 rounded-full font-medium transition-all duration-200 cursor-pointer ${sizes[size]}`;

  const variants: Record<Variant, string> = {
    primary:
      "bg-accent-green text-white hover:bg-accent-green/90 hover:scale-[1.02]",
    "outline-light":
      "border border-white/25 text-white/80 hover:border-white/50 hover:text-white",
    "outline-dark":
      "border border-black/20 text-black/70 hover:border-black/40 hover:text-black",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} type={type} className={cls}>
      {children}
    </button>
  );
}
