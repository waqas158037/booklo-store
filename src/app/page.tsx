import { Hero } from "@/components/sections/Hero";
import { Prologue } from "@/components/sections/Prologue";
import { Story } from "@/components/sections/Story";
import { ForYou } from "@/components/sections/ForYou";
import { Chapters } from "@/components/sections/Chapters";
import { Editions } from "@/components/sections/Editions";
import { TrustBar } from "@/components/sections/TrustBar";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Reflections } from "@/components/sections/Reflections";
import { Faq } from "@/components/sections/Faq";
import { Instagram } from "@/components/sections/Instagram";
import { Closing } from "@/components/sections/Closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Prologue />
      <Story />
      <ForYou />
      <Chapters />
      <Editions />
      <TrustBar />
      <HowItWorks />
      <Reflections />
      <Faq />
      <Instagram />
      <Closing />
    </>
  );
}
