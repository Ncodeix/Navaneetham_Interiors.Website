import { HeroSection } from "./sections/hero";
import { WorkSection } from "./sections/work";
import { AboutSection } from "./sections/about";
import { SkillsSection } from "./sections/skills";
import { ContactSection } from "./sections/contact";
import { AiRecommender } from "./sections/ai-recommender";

export function MainContent() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <AboutSection />
      <SkillsSection />
      <AiRecommender />
      <ContactSection />
    </>
  );
}
