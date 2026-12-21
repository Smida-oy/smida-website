import type { Metadata } from "next";
import Section from "@/components/layout/Section";
import SectionTransition from "@/components/layout/SectionTransition";
import EyebrowLabel from "@/components/ui/EyebrowLabel";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us where execution is stuck and what would help your team get more done. We'll follow up.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero — solid Smida blue, no S-mark pattern */}
      <section className="relative bg-smida-blue pt-32 pb-24 px-6 overflow-hidden">
        <div className="relative z-10 max-w-[1160px] mx-auto lg:px-12">
          <EyebrowLabel className="text-white/60 mb-5">Contact</EyebrowLabel>
          <h1
            className="text-[48px] sm:text-[64px] font-bold text-white leading-tight mb-6"
            style={{ letterSpacing: "-0.03em" }}
          >
            Let&apos;s talk.
          </h1>
          <p className="text-[17px] sm:text-[19px] text-white/65 leading-relaxed max-w-[760px]">
            Tell us where execution is getting stuck and what would help your
            team get more done. We&apos;ll follow up.
          </p>
        </div>
      </section>

      <SectionTransition from="blue" to="white" />

      {/* Form */}
      <Section bg="white">
        <div className="max-w-[560px] mx-auto mb-10 text-center">
          <p className="text-[14px] text-black/55 leading-relaxed">
            Prefer email? Email us at{" "}
            <span className="text-smida-blue">
              firstname.surname@smida.co
            </span>
          </p>
        </div>
        <div className="max-w-[560px] mx-auto">
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
