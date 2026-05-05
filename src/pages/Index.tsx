import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { MilestonesSection } from "@/components/MilestonesSection";
import { ThesisSection } from "@/components/ThesisSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <main className="font-montserrat scroll-smooth">
      <section id="home">
        <HeroSection />
      </section>
      <section id="about">
        <AboutSection />
      </section>
      <MilestonesSection />
      <ThesisSection />
      <section id="skills">
        <SkillsSection />
      </section>
      <ProjectsSection />
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </main>
  );
};

export default Index;