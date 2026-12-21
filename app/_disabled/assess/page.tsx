import Hero from "@/components/sections/Hero";
import ValueProp from "@/components/sections/ValueProp";
import Credibility from "@/components/sections/Credibility";
import CallToAction from "@/components/sections/CallToAction";
import SectionTransition from "@/components/layout/SectionTransition";

export default function Home() {
  return (
    <>
      <Hero hookVariant="frustration" />
      <SectionTransition from="blue" to="white" />
      <ValueProp />
      <SectionTransition from="white" to="light-grey" />
      <Credibility />
      <SectionTransition from="light-grey" to="blue" />
      <CallToAction />
    </>
  );
}
