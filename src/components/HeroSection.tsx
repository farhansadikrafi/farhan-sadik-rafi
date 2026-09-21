import { Button } from "@/components/ui/button";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import wingCfdAnalysis from "@/assets/wing-cfd-analysis.jpg";

const metrics = [
  { value: "9", label: "Professional SOLIDWORKS Certs" },
  { value: "2", label: "Published Conference Papers", detail: "AIAA & CUET" },
  { value: "3 Years", label: "AIAA Design / Build / Fly", detail: "UAV Lead" },
  { value: "2", label: "Aviation Industry Internships", detail: "BSCL & US-Bangla" },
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
                <a href="/Farhan_Sadik_Rafi_Resume.pdf" target="_blank" rel="noopener noreferrer">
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
            <div className="group relative aspect-[3/2] overflow-hidden border border-secondary bg-secondary">
              <img
                src={wingCfdAnalysis}
                alt="Computational fluid dynamics pressure and airflow analysis across an aircraft wing"
                width={1536}
                height={1024}
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/20" />
              <div className="pointer-events-none absolute inset-5 border border-primary/30 sm:inset-7" />

              <div className="absolute left-8 top-8 font-mono text-[10px] leading-5 text-foreground/75 sm:left-10 sm:top-10">
                <p>ANALYSIS: EXTERNAL AERODYNAMICS</p>
                <p>MODEL: CONVENTIONAL WING</p>
                <p>SOLVER: RANS / SST k-ω</p>
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between border-t border-primary/30 pt-3 font-mono text-[10px] text-foreground/75 sm:bottom-10 sm:left-10 sm:right-10">
                <span>PRESSURE CONTOUR / STREAMLINE STUDY</span>
                <span className="hidden sm:inline">CFD CASE 01</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 border-t border-secondary md:grid-cols-4 lg:mt-12">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`min-h-28 py-5 pr-4 ${index % 2 !== 0 ? "pl-5" : ""} ${index > 0 ? "md:border-l md:border-secondary md:pl-6" : ""} ${index === 2 ? "border-t border-secondary md:border-t-0" : ""} ${index === 3 ? "border-t border-secondary md:border-t-0" : ""}`}
            >
              <p className="font-display text-3xl font-bold text-foreground">{metric.value}</p>
              <p className="mt-1 font-body text-[11px] font-medium uppercase leading-4 text-primary">
                {metric.label}
              </p>
              {metric.detail && <p className="mt-1 font-body text-xs text-muted-foreground">{metric.detail}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}