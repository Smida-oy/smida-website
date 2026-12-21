import type { Metadata } from "next";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export const metadata: Metadata = {
  title: "The Execution Assessment",
  description:
    "A 12-question assessment to diagnose why your transformation is stuck and what to do about it.",
};

export default function QuizPage() {
  return (
    <section className="min-h-screen bg-smida-blue flex items-center justify-center px-6">
      <div className="max-w-[640px] text-center">
        <EyebrowLabel theme="dark" className="mb-6">
          The Smida Execution Assessment
        </EyebrowLabel>
        <h1
          className="text-[40px] sm:text-[56px] font-bold text-white leading-[1.05] mb-6"
          style={{ letterSpacing: "-0.03em" }}
        >
          The assessment is launching soon.
        </h1>
        <p className="text-[17px] text-white/65 leading-relaxed mb-10">
          We&apos;re finalizing the 12-question diagnostic. In the meantime, if you want a read
          on where your business is stuck, get in touch and we&apos;ll walk you through it
          directly.
        </p>
        <span className="inline-flex items-center gap-2 rounded-full font-medium text-sm bg-accent-green/80 text-white px-6 py-3">
          [EMAIL TBD]
        </span>
      </div>
    </section>
  );
}
