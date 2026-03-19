import HeroSection from "@/components/ui/HeroSection";
import AboutSection from "@/components/ui/AboutSection";
import ProjectsSection from "@/components/ui/ProjectsSection";
import Skills from "@/components/sections/Skills";
import FooterContact from "@/components/ui/FooterContact";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <Skills />
      <FooterContact />
    </main>
  );
}
