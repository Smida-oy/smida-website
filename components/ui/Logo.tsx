import Image from "next/image";

type LogoVariant = "blue" | "light" | "dark" | "light_grey";

interface LogoProps {
  variant?: LogoVariant;
  markOnly?: boolean;
  className?: string;
  height?: number;
}

// Full logo PNG is 1684×478 (wide). Mark-only PNG is 620×761 (slightly taller
// than wide). Ratios are width/height.
const FULL_RATIO = 1684 / 478;
const MARK_RATIO = 620 / 761;

export default function Logo({
  variant = "light",
  markOnly = false,
  className = "",
  height = 40,
}: LogoProps) {
  const src = markOnly
    ? `/logos/Smida_mark_${variant}.png`
    : `/logos/Smida_${variant}.png`;

  const width = Math.round(height * (markOnly ? MARK_RATIO : FULL_RATIO));

  return (
    <Image
      src={src}
      alt="Smida"
      width={width}
      height={height}
      priority
      quality={82}
      className={className}
      style={{ display: "block" }}
    />
  );
}
