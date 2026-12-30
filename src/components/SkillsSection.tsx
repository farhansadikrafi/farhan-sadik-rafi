import { useState } from "react";
import { Award, ExternalLink, ImagePlus, Plane, Plus, Wind } from "lucide-react";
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
  "group relative cursor-pointer overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/15 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary";

const associateCardClass =
  "border-secondary bg-card/60 p-4 hover:border-primary/70 hover:bg-card focus-within:border-primary/70";

const professionalCardClass =
  "border-primary/60 bg-gradient-to-r from-primary/15 via-card to-card py-5 pl-7 pr-5 shadow-md shadow-primary/10 hover:border-primary focus-within:border-primary sm:col-span-2 lg:col-span-4";

function FeaModelImagePlaceholder() {
  return (
    <div
      role="img"
      aria-label="Placeholder for a future FEA model image"
      className="mt-6 flex min-h-48 flex-col items-center justify-center gap-3 border border-dashed border-secondary bg-background/50 px-6 text-center"
    >
      <ImagePlus aria-hidden="true" className="h-8 w-8 text-primary" />
      <span aria-hidden="true" className="font-mono text-xs uppercase text-muted-foreground">
        FEA model image placeholder
      </span>
    </div>
  );
}

export function SkillsSection() {
  const [activeCertKey, setActiveCertKey] = useState<string | null>(null);
  const [activeSpecialty, setActiveSpecialty] = useState<string | null>(null);

  return (
    <section
      id="skills-section"
      className="scroll-mt-20 bg-background py-24 [overflow-anchor:none]"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl space-y-16 px-6 lg:px-8">
        <header>
          <h2
            id="skills-heading"
            className="font-display text-4xl font-semibold tracking-tight text-foreground lg:text-5xl"
          >
            Skills & Technical Credentials
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            Certified design tools, computational analysis, and hands-on aerospace engineering experience.
          </p>
        </header>

        <section aria-labelledby="certifications-heading">
          <div className="mb-6 flex items-center gap-3">
            <Award className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <h3
              id="certifications-heading"
              className="font-display text-2xl font-semibold tracking-tight text-foreground"
            >
              {certificates.length} SOLIDWORKS & DraftSight Certifications
            </h3>
          </div>
          <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {certificates.map((certificate, index) => {
              const cardKey = `${certificate.id}-${index}`;
              const isExpanded = activeCertKey === cardKey;
              const isProfessional = certificate.featured === true || certificate.tier === "professional";

              return (
                <article
                  key={cardKey}
                  tabIndex={0}
                  onMouseEnter={() => setActiveCertKey(cardKey)}
                  onMouseLeave={() => setActiveCertKey((prev) => (prev === cardKey ? null : prev))}
                  onFocus={() => setActiveCertKey(cardKey)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveCertKey((prev) => (prev === cardKey ? null : prev));
                    }
                  }}
                  className={`${certificateCardClass} ${
                    isProfessional ? professionalCardClass : associateCardClass
                  }`}
                >
                  {isProfessional ? (
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-primary" />
                  ) : null}

                  <div className="flex items-start gap-4">
                    {isProfessional ? (
                      <img
                        src="/certificates/cswp%20badge.png"
                        alt=""
                        aria-hidden="true"
                        className="relative z-10 h-16 w-16 shrink-0 object-contain transition-all duration-300 ease-out hover:-translate-y-3 hover:scale-110 hover:drop-shadow-[0_12px_10px_rgba(0,0,0,0.55)] sm:h-20 sm:w-20"
                      />
                    ) : null}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          Credential {String(index + 1).padStart(2, "0")}
                        </p>
                        {isProfessional ? (
                          <span className="bg-primary px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                            Professional
                          </span>
                        ) : null}
                      </div>
                      <h4
                        className={`mt-2 font-display font-semibold text-foreground ${
                          isProfessional ? "text-lg leading-7 sm:text-xl" : "text-sm leading-5"
                        }`}
                      >
                        {certificate.name}
                      </h4>
                    </div>

                    <Plus
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                        isExpanded ? "rotate-45" : ""
                      }`}
                    />
                  </div>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={
                          isProfessional ? "flex flex-wrap items-center justify-between gap-3 pt-4" : "pt-3"
                        }
                      >
                        <p className="break-words font-mono text-xs text-primary">
                          Verification ID: {certificate.id}
                        </p>
                        {certificate.pdf ? (
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className={`justify-between gap-3 border-primary/50 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground ${
                              isProfessional ? "w-fit" : "mt-3 w-full"
                            }`}
                          >
                            <a
                              href={certificate.pdf}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open credential for ${certificate.name}`}
                            >
                              OPEN CREDENTIAL
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-0.5 w-8 bg-primary transition-all duration-300 group-hover:w-full group-focus-within:w-full"
                  />
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="technical-highlights-heading">
          <h3 id="technical-highlights-heading" className="sr-only">
            Technical Highlights
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <article className="flex min-w-0 flex-col border border-secondary bg-card/60 p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <Wind className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <h4 className="font-display text-xl font-semibold text-foreground">Finite Element Analysis</h4>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">
                Thesis · Aero-Structural Wing Analysis
              </p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Analyzing Aero-Structural Behavior of Conventional Aircraft Wings Through Computational Approach and
                Experimental Validation. The study combines CFD and FEA, evaluates bio-inspired wing modifications, and
                compares simulation outcomes with wind-tunnel testing.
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
                <Plane className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                <h4 className="font-display text-xl font-semibold text-foreground">UAV / UAS Systems</h4>
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-primary">AIAA Design / Build / Fly</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                Three-year tenure as UAV Lead, representing MIST in the international AIAA Design / Build / Fly
                competition. Work spans aircraft design, build integration, and flight-performance activities.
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
              <Button
                asChild
                variant="outline"
                className="mt-6 w-fit border-primary/50 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <a href="/certificates/AIAA-DBF-Certificate.pdf" target="_blank" rel="noopener noreferrer">
                  <Award className="h-4 w-4" aria-hidden="true" /> VIEW DBF CERTIFICATE
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </article>
          </div>
        </section>

        <section aria-labelledby="specialties-heading" className="border-t border-secondary pt-10">
          <h3
            id="specialties-heading"
            className="mb-8 font-display text-2xl font-semibold tracking-tight text-foreground"
          >
            Engineering Specialties
          </h3>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty) => {
              const isExpanded = activeSpecialty === specialty.name;

              return (
                <li
                  key={specialty.name}
                  onMouseEnter={() => setActiveSpecialty(specialty.name)}
                  onMouseLeave={() => setActiveSpecialty((prev) => (prev === specialty.name ? null : prev))}
                  onFocus={() => setActiveSpecialty(specialty.name)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveSpecialty((prev) => (prev === specialty.name ? null : prev));
                    }
                  }}
                  tabIndex={0}
                  className="group relative flex flex-col justify-center border-b border-secondary/60 py-3 transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                  style={{ minHeight: "68px" }}
                >
                  <div className="flex items-center gap-3 text-sm font-medium text-foreground">
                    <span
                      aria-hidden="true"
                      className="h-px w-5 shrink-0 bg-primary transition-all duration-300 group-hover:w-8"
                    />
                    {specialty.name}
                  </div>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden pl-8 pt-1.5 text-xs leading-5 text-muted-foreground">
                      {specialty.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </section>
  );
}