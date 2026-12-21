import type { Metadata } from "next";
import HeroGeneric from "@/components/sections/HeroGeneric";
import Problem from "@/components/sections/Problem";
import BlueBand from "@/components/sections/BlueBand";
import Insight from "@/components/sections/Insight";
import SmidaApproach from "@/components/sections/SmidaApproach";
import HowItWorks from "@/components/sections/HowItWorks";
import CaseExamples from "@/components/sections/CaseExamples";
import WhySmida from "@/components/sections/WhySmida";
import Outcomes from "@/components/sections/Outcomes";
import BuiltFor from "@/components/sections/BuiltFor";
import CallToActionGeneric from "@/components/sections/CallToActionGeneric";

export const metadata: Metadata = {
  description:
    "Smida helps leadership teams turn strategy into measurable results through clarity, focus, ownership, and cadence.",
};

export default function HomePage() {
  return (
    <>
      <HeroGeneric />
      <Problem />
      <BlueBand
        bgImage="/images/band-problem.jpg"
        leftText="When the system is clear"
        rightText="people know what matters"
      />
      <Insight />
      <SmidaApproach />
      <HowItWorks />
      <CaseExamples />
      <WhySmida />
      <Outcomes />
      <BlueBand
        bgImage="/images/band-outcomes.jpg"
        leftText="The organization creates more impact"
        rightText="with the same effort."
      />
      <BuiltFor />
      <CallToActionGeneric />
    </>
  );
}
