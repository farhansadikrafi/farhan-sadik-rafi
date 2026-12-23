import { HeroSection } from "@/components/HeroSection";
import { MilestonesSection } from "@/components/MilestonesSection";
import { PublicationsSection } from "@/components/PublicationsSection";
import { ResearchAndDesignProjectsSection } from "@/components/ResearchAndDesignProjectsSection";
import { ThesisSection } from "@/components/ThesisSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AboutSummary } from "@/components/AboutSummary";

const Index = () => {
  return (
    <>
      <Navbar />
      <main className="font-body scroll-smooth">
        <section id="home">
          <HeroSection />
        </section>
        <section id="about">
          <AboutSummary />
        </section>
        <section id="thesis">
          <ThesisSection />
        </section>
        <section id="publications">
          <PublicationsSection />
        </section>
        <section id="projects">
          <ResearchAndDesignProjectsSection />
        </section>
        <section id="milestones">
          <MilestonesSection />
        </section>
        <section id="skills">
          <SkillsSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
        <Footer />
      </main>
    </>
  );
};

export default Index;
