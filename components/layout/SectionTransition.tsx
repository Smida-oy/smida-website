type Bg = "blue" | "white" | "light-grey";

interface Props {
  from: Bg;
  to: Bg;
  height?: number;
}

const colors: Record<Bg, string> = {
  blue: "#0a08a0",
  white: "#ffffff",
  "light-grey": "#efefef",
};

export default function SectionTransition({ from, to, height = 100 }: Props) {
  return (
    <div
      aria-hidden
      style={{
        height,
        background: `linear-gradient(to bottom, ${colors[from]}, ${colors[to]})`,
      }}
    />
  );
}
