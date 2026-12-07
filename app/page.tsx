import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Method } from "@/components/sections/Method";
import { TaglineBand } from "@/components/TaglineBand";
import { tagline } from "@/content/home";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <TaglineBand tagline={tagline} />
        <HowItWorks />
        <Method />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
