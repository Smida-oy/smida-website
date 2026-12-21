import type { Metadata } from "next";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export const metadata: Metadata = {
  title: { absolute: "Smida" },
  description:
    "A 12-question fit assessment for operators considering joining Smida.",
};

export default function ApplyPage() {
  return (
    <section className="min-h-screen bg-smida-blue flex items-center justify-center px-6">
      <div className="max-w-[640px] text-center">
        <EyebrowLabel theme="dark" className="mb-6">
          Pay &middot; Purpose &middot; Progression &mdash; the operator self-assessment
        </EyebrowLabel>
        <h1
          className="text-[40px] sm:text-[56px] font-bold text-white leading-[1.05] mb-6"
          style={{ letterSpacing: "-0.03em" }}
        >
          The applicant quiz is launching soon.
        </h1>
        <p className="text-[17px] text-white/65 leading-relaxed mb-10">
          We&apos;re finalizing the 12-question fit assessment. Until then, if you want to tell us
          why you&apos;d be a good fit, email us directly.
        </p>
        <span className="inline-flex items-center gap-2 rounded-full font-medium text-sm bg-accent-green/80 text-white px-6 py-3">
          [EMAIL TBD]
        </span>
      </div>
    </section>
  );
}
