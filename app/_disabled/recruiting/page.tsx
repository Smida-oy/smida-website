import type { Metadata } from "next";
import HeroRecruiting from "@/components/sections/HeroRecruiting";
import ValuePropRecruiting from "@/components/sections/ValuePropRecruiting";
import CredibilityRecruiting from "@/components/sections/CredibilityRecruiting";
import CallToActionRecruiting from "@/components/sections/CallToActionRecruiting";
import SectionTransition from "@/components/layout/SectionTransition";

export const metadata: Metadata = {
  title: { absolute: "Smida" },
  description:
    "A 12-question assessment for operators: see where your pay, purpose, and progression actually land.",
};

export default function RecruitingPage() {
  return (
    <>
      <HeroRecruiting hookVariant="frustration" />
      <SectionTransition from="blue" to="white" />
      <ValuePropRecruiting />
      <SectionTransition from="white" to="light-grey" />
      <CredibilityRecruiting />
      <SectionTransition from="light-grey" to="blue" />
      <CallToActionRecruiting />
    </>
  );
}
