import { useState } from "react";
import { Award, ExternalLink, ImagePlus, Plane, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { certificates } from "@/lib/certificates";

const specialties = [
  {
    name: "Aircraft Design",
    description:
      "Conceptual sizing, airfoil selection, configuration layout, and performance balancing for fixed-wing and UAV platforms.",
  },
  {
    name: "Aerodynamics",
    description:
      "Evaluating lift, drag, stall behavior, and flow separation across subsonic and bio-inspired wing geometries.",
  },
  {
    name: "Computational Fluid Dynamics",
    description:
      "Running ANSYS Fluent and flow simulations to visualize pressure contours, velocity fields, and aerodynamic forces.",
  },
  {
    name: "Finite Element Analysis",
    description:
      "Assessing structural stress, deformation, modal behavior, and safety factors under realistic aerodynamic loads.",
  },
  {
    name: "Structural Analysis",
    description:
      "Analyzing load paths, material strength, and composite behavior for airframe and aerospace components.",
  },
  {
    name: "Flight Mechanics",
    description:
      "Studying aircraft stability, control effectiveness, trim conditions, and overall flight-performance envelopes.",
  },
  {
    name: "CAD Modeling",
    description:
      "Designing detailed 3D parts, assemblies, and engineering drawings using SOLIDWORKS for manufacturing and simulation.",
  },
  {
    name: "UAV Development",
    description:
      "End-to-end design, fabrication, integration, and flight testing of unmanned aerial vehicles for competitive missions.",
  },
  {
    name: "MATLAB Programming",
    description:
      "Numerical modeling, data post-processing, aerodynamic calculations, and engineering script automation.",
  },
  {
    name: "Engineering Simulation",
    description:
      "Validating theoretical concepts through coupled multiphysics workflows before physical prototyping or wind-tunnel tests.",
  },
  {
    name: "Technical Documentation",
    description:
      "Authoring structured engineering reports, design specs, research papers, and clear verification records.",
  },
];

const certificateCardClass =
  "group relative flex min-h-[180px] flex-col border border-secondary bg-card/60 p-5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/60 hover:bg-card hover:shadow-lg hover:shadow-primary/10";

function FeaModelImagePlaceholder() {
  return (
    <div
      role="img"
      aria-label="Placeholder for a future FEA model image"
      className="mt-6 flex min-h-48 flex-col items-center justify-center gap-3 border border-dashed border-secondary bg-background/50 px-6 text-center"
    >
      <ImagePlus aria-hidden="true" className="h-8 w-8 text-primary" />
      <span className="font-mono text-xs uppercase text-muted-foreground">FEA model image placeholder</span>
    </div>
  );
}

export function SkillsSection() {
  const [hoveredCertId, setHoveredCertId] = useState<string | null>(null);
  const [hoveredSpecialty, setHoveredSpecialty] = useState<string | null>(null);

  return (
    <section
      id="skills-section"
      className="scroll-mt-20 bg-background py-24 [overflow-anchor:none]"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
        <header>
          <h2 id="skills-heading" className="font-display text-4xl font-semibold tracking-tight text-foreground lg:text-5xl">
            Skills & Technical Credentials
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            Certified design tools, computational analysis, and hands-on aerospace engineering experience.
          </p>
        </header>

        <section aria-labelledby="certifications-heading">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-5 w-5 shrink-0 text-primary" />
            <h3 id="certifications-heading" className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {certificates.length} Professional SOLIDWORKS Certifications
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => {
              const isExpanded = hoveredCertId === certificate.id;

              return (
                <article
                  key={certificate.id}
                  onMouseEnter={() => setHoveredCertId(certificate.id)}
                  onMouseLeave={() => setHoveredCertId(null)}
                  className={certificateCardClass}
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Credential {String(index + 1).padStart(2, "0")}
                  </p>
                  <h4 className="mt-3 flex-1 font-display text-base font-semibold leading-6 text-foreground">
                    {certificate.name}
                  </h4>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="my-3 break-words font-mono text-xs text-primary">
                        Verification ID: {certificate.id}
                      </p>
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="w-full justify-between border-primary/50 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        <a
                          href={certificate.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open credential for ${certificate.name}`}
                        >
                          OPEN CREDENTIAL
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="technical-highlights-heading">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex min-w-0 flex-col border border-secondary bg-card/60 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Wind className="h-6 w-6 shrink-0 text-primary" />
                <h4 className="font-display text-xl font-semibold text-foreground">Finite Element Analysis</h4>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">Thesis · Aero-Structural Wing Analysis</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Analyzing Aero-Structural Behavior of Conventional Aircraft Wings Through Computational Approach and Experimental Validation.
                The study combines CFD and FEA, evaluates bio-inspired wing modifications, and compares simulation outcomes with wind-tunnel testing.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-secondary pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Methods</p>
                  <p className="mt-1 text-sm font-medium text-foreground">CFD · FEA · Wind tunnel</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Modal contour</p>
                  <p className="mt-1 text-sm font-medium text-foreground">0–1.7841</p>
                </div>
              </div>
              <FeaModelImagePlaceholder />
            </article>

            <article className="flex min-w-0 flex-col border border-secondary bg-card/60 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Plane className="h-6 w-6 shrink-0 text-primary" />
                <h4 className="font-display text-xl font-semibold text-foreground">UAV / UAS Systems</h4>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">AIAA Design / Build / Fly</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Three-year tenure as UAV Lead, representing MIST in the international AIAA Design / Build / Fly competition.
                Work spans aircraft design, build integration, and flight-performance activities.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-secondary pt-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Program</p>
                  <p className="mt-1 text-sm font-medium text-foreground">3 years · UAV Lead</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Focus</p>
                  <p className="mt-1 text-sm font-medium text-foreground">Design · Build · Flight</p>
                </div>
              </div>
              <Button asChild variant="outline" className="mt-6 w-fit border-primary/50 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">
                <a href="/certificates/AIAA-DBF-Certificate.pdf" target="_blank" rel="noopener noreferrer">
                  <Award className="h-4 w-4" /> VIEW DBF CERTIFICATE
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Button>
            </article>
          </div>
        </section>

        <section aria-labelledby="specialties-heading" className="border-t border-secondary pt-10">
          <h3 id="specialties-heading" className="mb-8 font-display text-2xl font-semibold tracking-tight text-foreground">
            Engineering Specialties
          </h3>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty) => {
              const isHovered = hoveredSpecialty === specialty.name;

              return (
                <li
                  key={specialty.name}
                  onMouseEnter={() => setHoveredSpecialty(specialty.name)}
                  onMouseLeave={() => setHoveredSpecialty(null)}
                  className="group relative flex flex-col justify-center border-b border-secondary/60 py-3 transition-colors hover:border-primary/50"
                  style={{ minHeight: "68px" }}
                >
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="h-px w-5 shrink-0 bg-primary transition-all duration-300 group-hover:w-8"
                    />
                    {specialty.name}
                  </div>
                  <p
                    className={`pl-8 text-xs leading-5 text-muted-foreground transition-all duration-200 ${
                      isHovered
                        ? "mt-1.5 opacity-100"
                        : "max-h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {specialty.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}
