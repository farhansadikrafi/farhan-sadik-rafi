import { Plane, FileText, Wrench, Satellite, Award, ExternalLink, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { certificates } from "@/lib/certificates";
import tubercledWingPaper from "@/assets/conventional-bio-inspired-tubercled-wing-paper.pdf.asset.json";

const paperUrl = "https://arc.aiaa.org/doi/10.2514/6.2025-105282";
const secondPaper = {
  title: "Computational Analysis of Aerodynamic Performance in Conventional and Bio-Inspired Tubercled Aircraft Wings",
  authors: "Farhan Sadik Rafi, Mehrab Hossen, Sifat Perves",
  doi: "10.38032/scse.2026.4.65",
  pdf: tubercledWingPaper.url,
};
const internships = [
  { title: "US-Bangla Airlines", role: "Maintenance Intern", icon: Wrench, description: "Hands-on exposure to aircraft maintenance procedures and airline engineering operations.", url: "https://usbair.com/" },
  { title: "Bangladesh Satellite Company Ltd. (BSCL)", role: "Engineering Intern · Certificate Obtained", icon: Satellite, description: "Worked on satellite communications systems and ground-segment operations.", url: "https://bscl.portal.gov.bd/" },
];
const blockClass = "scroll-mt-24 border-t border-secondary pt-8";
const cardClass = "flex min-w-0 flex-col rounded-md border border-secondary bg-secondary/20 p-6 transition-colors hover:border-primary/60";
const proofClass = "mt-auto rounded-sm border-primary/50 bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground";

export function MilestonesSection() {
  return (
    <section id="milestones" className="bg-background py-24">
      <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
        <section aria-labelledby="about-heading" className="max-w-4xl space-y-5">
          <p className="font-mono text-xs uppercase text-primary">Aeronautical Engineering · MIST</p>
          <h2 id="about-heading" className="font-display text-3xl font-semibold text-foreground lg:text-4xl">About Me</h2>
          <p className="text-base leading-8 text-muted-foreground">
            I hold a B.Sc. in Aeronautical Engineering from the Military Institute of Science &amp; Technology (MIST). My interests include aero-structural analysis, computational fluid dynamics, finite element analysis, bio-inspired wing design, thermal management, and unmanned aerial systems. My work includes a <a href="/#thesis" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">thesis on aircraft-wing aero-structural behavior</a> using computational methods and wind-tunnel validation, alongside <a href="#milestone-papers" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">conference papers on micropillar-array cooling and tubercled-wing aerodynamics</a>. I also served for three years as a UAV Lead in the <a href="#milestone-dbf" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">AIAA Design / Build / Fly competition</a> and completed aviation and satellite-engineering internships with <a href="#milestone-internships" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">US-Bangla Airlines and BSCL</a>.
          </p>
        </section>

        <header>
          <p className="mb-3 font-mono text-xs uppercase text-primary">02 — Credentials & Experience</p>
          <h2 className="font-display text-4xl font-semibold text-foreground lg:text-5xl">Professional Milestones</h2>
        </header>

        <section id="milestone-certificates" className={blockClass} aria-labelledby="certifications-heading">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-6 w-6 shrink-0 text-primary" />
            <h3 id="certifications-heading" className="font-display text-2xl font-semibold text-foreground">11 Professional SOLIDWORKS Certifications</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <article key={certificate.id} className={cardClass}>
                <p className="font-mono text-[10px] text-muted-foreground">CERT {String(index + 1).padStart(2, "0")} · DASSAULT SYSTÈMES</p>
                <h4 className="mt-4 font-display text-base font-semibold leading-6 text-foreground">{certificate.name}</h4>
                <p className="mb-6 mt-3 break-words font-mono text-xs text-primary">Verification ID: {certificate.id}</p>
                <Button asChild variant="outline" className={proofClass}>
                  <a href={certificate.pdf} target="_blank" rel="noopener noreferrer" aria-label={`View Proof: ${certificate.name}`}>
                    <FileDown className="h-4 w-4" /> View Proof <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </article>
            ))}
          </div>
        </section>

        <section id="milestone-papers" className={blockClass} aria-labelledby="papers-heading">
          <div className="mb-6 flex items-center gap-3">
            <FileText className="h-6 w-6 shrink-0 text-primary" />
            <h3 id="papers-heading" className="font-display text-2xl font-semibold text-foreground">Conference Papers</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className={cardClass}>
              <p className="font-mono text-xs text-primary">01 · AIAA · PUBLISHED</p>
              <h4 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground">A Mathematical Model for Capillary Evaporation and Cooling in Micropillar Arrays Under Ambient Conditions</h4>
              <p className="mt-3 text-sm text-muted-foreground">2025 Region VII Student Conference · University of Sydney</p>
              <p className="mb-6 mt-3 break-words font-mono text-xs text-primary">DOI: 10.2514/6.2025-105282</p>
              <Button asChild variant="outline" className={proofClass}>
                <a href={paperUrl} target="_blank" rel="noopener noreferrer" aria-label="Read published AIAA paper">Read Paper <ExternalLink className="h-4 w-4" /></a>
              </Button>
            </article>
            <article className={cardClass}>
              <p className="font-mono text-xs text-primary">02 · SCIEN CONFERENCE SERIES: ENGINEERING · PUBLISHED</p>
              <h4 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground">{secondPaper.title}</h4>
              <p className="mt-3 text-sm text-muted-foreground">Authors: {secondPaper.authors}</p>
              <p className="mb-6 mt-3 break-words font-mono text-xs text-primary">DOI: {secondPaper.doi}</p>
              <Button asChild variant="outline" className={proofClass}>
                <a href={secondPaper.pdf} target="_blank" rel="noopener noreferrer" aria-label="Download full second conference paper PDF">
                  <FileDown className="h-4 w-4" /> Download Full Paper (PDF) <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </article>
          </div>
        </section>

        <section id="milestone-dbf" className={blockClass} aria-labelledby="dbf-heading">
          <div className="mb-6 flex items-center gap-3">
            <Plane className="h-6 w-6 shrink-0 text-primary" />
            <h3 id="dbf-heading" className="font-display text-2xl font-semibold text-foreground">AIAA DBF International Competition</h3>
          </div>
          <p className="font-mono text-sm text-primary">3-Year Tenure · UAV Lead</p>
          <p className="mt-3 text-sm text-muted-foreground">AIAA — American Institute of Aeronautics & Astronautics</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">Represented MIST internationally in design, build, and flight performance of competition UAVs.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline" className={proofClass}><a href="/certificates/AIAA-DBF-Certificate.pdf" target="_blank" rel="noopener noreferrer"><FileDown className="h-4 w-4" />View DBF Certificate</a></Button>
            <Button asChild variant="ghost"><a href="https://www.aiaa.org/dbf" target="_blank" rel="noopener noreferrer">AIAA Design / Build / Fly <ExternalLink className="h-4 w-4" /></a></Button>
          </div>
        </section>

        <section id="milestone-internships" className={blockClass} aria-labelledby="internships-heading">
          <h3 id="internships-heading" className="mb-6 font-display text-2xl font-semibold text-foreground">2 Aviation Industry Internships</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {internships.map(({ title, role, icon: Icon, description, url }) => (
              <article key={title} className={cardClass}>
                <Icon className="mb-4 h-6 w-6 text-primary" />
                <h4 className="font-display text-lg font-semibold text-foreground">{title}</h4>
                <p className="mt-2 text-sm text-primary">{role}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">1 Month</p>
                <p className="mb-6 mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
                <Button asChild variant="outline" className={proofClass}><a href={url} target="_blank" rel="noopener noreferrer">Visit Organization <ExternalLink className="h-4 w-4" /></a></Button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
