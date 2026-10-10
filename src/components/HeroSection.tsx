import { Button } from "@/components/ui/button";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import bioflowConcept from "@/assets/wing-aerostructural-presentation.jpg";
import totalDeformation from "@/assets/total-deformation.asset.json";
import staticDeformation from "@/assets/simulations/static-total-deformation.asset.json";

type MetricKey = "certs" | "papers" | "uav" | "internships";

const metrics: {
  key: MetricKey;
  value: string;
  label: string;
  detail?: string;
  href: string;
}[] = [
  { key: "certs", value: "9", label: "Professional SOLIDWORKS Certifications", href: "/#milestone-certificates" },
  { key: "papers", value: "2", label: "Published Conference Papers", detail: "AIAA Sydney & CUET ICMERE", href: "/#milestone-papers" },
  { key: "uav", value: "3 Years", label: "AIAA Design / Build / Fly", detail: "UAV Lead", href: "/#milestone-dbf" },
  { key: "internships", value: "2", label: "Aviation Industry Internships", detail: "BSCL & US-Bangla", href: "/#milestone-internships" },
];

export function HeroSection() {

  return (
    <section className="hero-academic relative min-h-screen overflow-hidden bg-background selection:bg-primary selection:text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 hero-blueprint-grid opacity-40" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-6 pb-10 pt-20 lg:px-8 lg:pb-8 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div className="animate-fade-up space-y-6">
            <p className="border-l-2 border-primary pl-3 font-display text-xs font-medium uppercase text-primary">
              Graduate Research Portfolio
            </p>

            <div className="space-y-5">
              <h1 className="max-w-2xl font-display text-4xl font-light leading-[1.06] text-foreground sm:text-5xl lg:text-[3.65rem]">
                Farhan Sadik Rafi
                <span className="mt-2 block font-semibold text-foreground">
                  Aeronautical Engineer &amp; Computational Researcher
                </span>
              </h1>

              <p className="max-w-2xl font-body text-sm font-medium leading-6 text-primary sm:text-base">
                B.Sc. in Aeronautical Engineering (MIST) <span aria-hidden="true">|</span> 9x Certified SOLIDWORKS Specialist <span aria-hidden="true">|</span> Published Researcher (AIAA &amp; ICMERE) <span aria-hidden="true">|</span> 3-Year AIAA DBF UAV Lead.
              </p>

              <p className="max-w-xl font-body text-base leading-7 text-muted-foreground">
                Specializing in aerodynamic CFD simulation, thermal management of micro-pillar arrays, and practical UAV aero-structural design. Proven track record in CAD modeling, FEA, and aviation industry operations.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" className="rounded-sm bg-foreground px-6 font-display text-xs font-bold uppercase text-background shadow-none hover:bg-primary hover:text-primary-foreground">
                <Link to="/portfolio#featured-research">
                  Explore Research &amp; Publications
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild size="lg" variant="outline" className="rounded-sm border-secondary bg-transparent px-6 font-display text-xs font-bold uppercase text-foreground shadow-none hover:bg-secondary hover:text-foreground">
                <a href="/CV.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="h-4 w-4" />
                  Download Academic CV
                </a>
              </Button>

              <Button asChild size="lg" variant="ghost" className="rounded-sm px-4 font-display text-xs font-bold uppercase text-primary hover:bg-secondary hover:text-foreground">
                <Link to="/portfolio#technical-projects">
                  View CAD/CFD Showcase
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="animate-fade-in lg:pl-2" style={{ animationDelay: "160ms" }}>
            <Button asChild variant="ghost" className="group relative block h-auto w-full overflow-hidden whitespace-normal rounded-none bg-transparent p-0 text-left hover:bg-transparent focus-visible:ring-primary">
              <Link
                to="/#thesis"
                aria-label="View Thesis and Featured Work: bio-inspired wing"
                onClick={() => document.getElementById("thesis")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              >
                <div className="relative aspect-[4/3] sm:aspect-[3/2]">
                  <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 px-4 py-3 font-mono text-[10px] leading-5 sm:px-6">
                    <div>
                      <p className="text-foreground">BIO-INSPIRED WING</p>
                      <p className="text-muted-foreground">AIRFLOW + TOTAL DEFORMATION</p>
                    </div>
                    <p className="text-primary">ENHANCED VIEW · ILLUSTRATIVE FLOW</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-12 top-20 flex items-center sm:top-16">
                    <img
                      src={bioflowConcept}
                      alt="Enhanced presentation based on the supplied static structural tubercled wing, with deformation colors and illustrative airflow; original simulation evidence linked below"
                      width={1536}
                      height={1024}
                      className="simulation-visual h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-12 items-center justify-between gap-3 px-4 py-3 font-mono text-[10px] sm:px-6">
                    <span className="text-muted-foreground">AERO-STRUCTURAL RESEARCH</span>
                    <span className="flex items-center gap-2 text-foreground">
                      VIEW THESIS
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Button>
            <div className="mt-2 flex flex-wrap gap-1">
            <Button asChild variant="ghost" size="sm" className="rounded-sm font-mono text-[10px] text-muted-foreground hover:text-foreground">
              <a href={staticDeformation.url} target="_blank" rel="noopener noreferrer">
                Original Static Deformation <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm" className="rounded-sm font-mono text-[10px] text-muted-foreground hover:text-foreground">
              <a href={totalDeformation.url} target="_blank" rel="noopener noreferrer">
                Original Modal Deformation <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
            </div>
          </div>
        </div>

        <div id="home-metrics" className="mt-10 grid scroll-mt-8 grid-cols-2 border-t border-secondary md:grid-cols-4 lg:mt-12">
          {metrics.map((metric, index) => {
            const cellClasses = `min-h-28 py-5 pr-4 text-left transition-colors hover:bg-secondary/60 focus:outline-none focus-visible:bg-secondary/60 ${index % 2 !== 0 ? "pl-5" : ""} ${index > 0 ? "md:border-l md:border-secondary md:pl-6" : ""} ${index === 2 ? "border-t border-secondary md:border-t-0" : ""} ${index === 3 ? "border-t border-secondary md:border-t-0" : ""}`;

            return (
              <Button
                key={metric.key}
                asChild
                variant="ghost"
                className={`${cellClasses} h-auto min-w-0 justify-start whitespace-normal rounded-none`}
              >
                <Link to={metric.href} onClick={() => document.getElementById(metric.href.split("#")[1])?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} aria-label={`View details for ${metric.label}`}>
                  <span className="block w-full">
                    <span className="block font-display text-3xl font-bold text-foreground">{metric.value}</span>
                    <span className="mt-1 block font-body text-[11px] font-medium uppercase leading-4 text-primary">
                      {metric.label}
                      <span className="ml-1 normal-case text-foreground">— view proof</span>
                    </span>
                    {metric.detail && <span className="mt-1 block font-body text-xs text-muted-foreground">{metric.detail}</span>}
                  </span>
                </Link>
              </Button>
            );
          })}
        </div>
      </div>

    </section>
  );
}
