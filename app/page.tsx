import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import { KingdomDivider } from "@/components/ui/KingdomOrnament";

export default function Home() {
  return (
    <>
      <HeroSection />
      <KingdomDivider chapter="Chapter II" />
      <AboutSection />
      <KingdomDivider chapter="Chapter III" />
      <SkillsSection />
      <KingdomDivider chapter="Chapter IV" />
      <ProjectsSection />
      <KingdomDivider chapter="Chapter V" />
      <ContactSection />
    </>
  );
}
