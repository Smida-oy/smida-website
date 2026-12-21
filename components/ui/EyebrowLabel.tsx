type Theme = "dark" | "light";

interface EyebrowLabelProps {
  children: string;
  theme?: Theme;
  className?: string;
}

export default function EyebrowLabel({
  children,
  theme = "light",
  className = "",
}: EyebrowLabelProps) {
  const color = theme === "dark" ? "text-white/75" : "text-smida-blue/50";
  return (
    <p
      className={`font-eyebrow text-[14px] sm:text-[16px] font-medium uppercase tracking-[0.16em] ${color} ${className}`}
    >
      {children}
    </p>
  );
}
