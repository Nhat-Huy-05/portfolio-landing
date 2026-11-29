import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import { KingdomDivider } from "@/components/ui/KingdomOrnament";
import Reveal from "@/components/motion/Reveal";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Reveal threshold={0.25}><KingdomDivider chapter="Chapter II" /></Reveal>
      <AboutSection />
      <Reveal threshold={0.25}><KingdomDivider chapter="Chapter III" /></Reveal>
      <SkillsSection />
      <Reveal threshold={0.25}><KingdomDivider chapter="Chapter IV" /></Reveal>
      <ProjectsSection />
      <Reveal threshold={0.25}><KingdomDivider chapter="Chapter V" /></Reveal>
      <ContactSection />
    </>
  );
}
