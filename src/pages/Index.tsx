import { HeroSection } from "@/components/HeroSection";
import { MilestonesSection } from "@/components/MilestonesSection";
import { PublicationsSection } from "@/components/PublicationsSection";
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
       <AboutSummary />
      <ThesisSection />
      <PublicationsSection />
      <section id="skills">
        <SkillsSection />
        <MilestonesSection />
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