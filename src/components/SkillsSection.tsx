import { Award, ExternalLink, ImagePlus, Plane, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { certificates } from "@/lib/certificates";

const specialties = [
  "Aircraft Design",
  "Aerodynamics",
  "Computational Fluid Dynamics",
  "Finite Element Analysis",
  "Structural Analysis",
  "Flight Mechanics",
  "CAD Modeling",
  "UAV Development",
  "MATLAB Programming",
  "Engineering Simulation",
  "Technical Documentation",
];

const certificateCardClass =
  "flex min-w-0 flex-col border border-secondary bg-card/70 p-5 transition-colors hover:border-primary/60";

function FeaModelImagePlaceholder() {
  return (
    <div
      role="img"
      aria-label="Placeholder for a future FEA model image"
      className="mt-6 flex min-h-48 flex-col items-center justify-center gap-3 border border-dashed border-secondary bg-background/40 px-6 text-center"
    >
      <ImagePlus aria-hidden="true" className="h-8 w-8 text-primary" />
      <span className="font-mono text-xs uppercase text-muted-foreground">FEA model image placeholder</span>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section className="bg-background py-24" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
        <header>
          <p className="mb-3 font-mono text-xs uppercase text-primary">03 — Capabilities</p>
          <h2 id="skills-heading" className="font-display text-4xl font-semibold text-foreground lg:text-5xl">
            Skills & Technical Credentials
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            Certified design tools, computational analysis, and hands-on aerospace engineering experience.
          </p>
        </header>

        <section aria-labelledby="certifications-heading">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-5 w-5 shrink-0 text-primary" />
            <h3 id="certifications-heading" className="font-display text-2xl font-semibold text-foreground">
              {certificates.length} Professional SOLIDWORKS Certifications
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <article key={certificate.id} className={certificateCardClass}>
                <p className="font-mono text-[10px] uppercase text-muted-foreground">
                  Credential {String(index + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-3 flex-1 font-display text-base font-semibold leading-6 text-foreground">
                  {certificate.name}
                </h4>
                <p className="my-4 break-words font-mono text-xs text-primary">
                  Verification ID: {certificate.id}
                </p>
                <Button asChild variant="outline" size="sm" className="justify-between border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground">
                  <a href={certificate.pdf} target="_blank" rel="noopener noreferrer" aria-label={`View proof for ${certificate.name}`}>
                    View Proof
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="technical-highlights-heading">
          <div className="mb-6">
            <p className="mb-2 font-mono text-xs uppercase text-primary">Applied Engineering</p>
            <h3 id="technical-highlights-heading" className="font-display text-2xl font-semibold text-foreground">
              Technical Highlights
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex min-w-0 flex-col border border-secondary bg-secondary/20 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Wind className="h-6 w-6 shrink-0 text-primary" />
                <h4 className="font-display text-xl font-semibold text-foreground">Finite Element Analysis</h4>
              </div>
              <p className="font-mono text-xs uppercase text-primary">Thesis · Aero-Structural Wing Analysis</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Analyzing Aero-Structural Behavior of Conventional Aircraft Wings Through Computational Approach and Experimental Validation.
                The study combines CFD and FEA, evaluates bio-inspired wing modifications, and compares simulation outcomes with wind-tunnel testing.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-secondary pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Methods</p>
                  <p className="mt-1 text-sm text-foreground">CFD · FEA · Wind tunnel</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Modal contour</p>
                  <p className="mt-1 text-sm text-foreground">0–1.7841</p>
                </div>
              </div>
              <FeaModelImagePlaceholder />
            </article>

            <article className="flex min-w-0 flex-col border border-secondary bg-secondary/20 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Plane className="h-6 w-6 shrink-0 text-primary" />
                <h4 className="font-display text-xl font-semibold text-foreground">UAV / UAS Systems</h4>
              </div>
              <p className="font-mono text-xs uppercase text-primary">AIAA Design / Build / Fly</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Three-year tenure as UAV Lead, representing MIST in the international AIAA Design / Build / Fly competition.
                Work spans aircraft design, build integration, and flight-performance activities.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-secondary pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Program</p>
                  <p className="mt-1 text-sm text-foreground">3 years · UAV Lead</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">Focus</p>
                  <p className="mt-1 text-sm text-foreground">Design · Build · Flight</p>
                </div>
              </div>
              <Button asChild variant="outline" className="mt-6 w-fit border-primary/50 text-foreground hover:bg-primary hover:text-primary-foreground">
                <a href="/certificates/AIAA-DBF-Certificate.pdf" target="_blank" rel="noopener noreferrer">
                  <Award className="h-4 w-4" /> View DBF Certificate
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </article>
          </div>
        </section>

        <section aria-labelledby="specialties-heading" className="border-t border-secondary pt-8">
          <h3 id="specialties-heading" className="mb-5 font-display text-xl font-semibold text-foreground">
            Engineering Specialties
          </h3>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty) => (
              <li key={specialty} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span aria-hidden="true" className="h-px w-5 shrink-0 bg-primary" />
                {specialty}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}