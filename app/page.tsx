import { Hero } from "@/components/Hero";
import { TaglineBand } from "@/components/TaglineBand";
import { tagline } from "@/content/home";

export default function Home() {
  return (
    <main>
      <Hero />
      <TaglineBand tagline={tagline} />
    </main>
  );
}
