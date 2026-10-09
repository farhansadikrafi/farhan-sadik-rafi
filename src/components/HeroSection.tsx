import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { ArrowRight, Download, ExternalLink, CheckCircle2, X, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import totalDeformation from "@/assets/total-deformation-refined.jpg";

// ---- EDIT YOUR REAL CONTENT HERE ----

const certifications = [
  { name: "SOLIDWORKS Associate (CSWA)", track: "Mechanical Design" },
  { name: "CSWA", track: "Additive Manufacturing" },
  { name: "CSWA", track: "Sustainability Associate" },
  { name: "CSWA", track: "Electrical Design Associate" },
  { name: "SOLIDWORKS xDesign Associate", track: "Cloud CAD" },
  { name: "SOLIDWORKS xShape Associate", track: "Subdivision Modeling" },
  { name: "SOLIDWORKS xMold Associate", track: "Mold Design" },
  { name: "DraftSight Associate - 2D Design and Drafting", track: "2D CAD Specialist" },
  { name: "SOLIDWORKS Simulation", track: "FEA Specialist" },
];

const publications = [
  {
    title: "Paper title 1 — replace with real title",
    venue: "AIAA SciTech, Sydney",
    year: "2024",
    href: "/papers/paper-1.pdf",
  },
  {
    title: "Paper title 2 — replace with real title",
    venue: "ICMERE, CUET",
    year: "2023",
    href: "/papers/paper-2.pdf",
  },
];

const uavLeadHighlights = [
  "Led a 3-year student team through AIAA Design/Build/Fly cycles",
  "Owned aero-structural sizing, CAD, and FEA validation for each aircraft",
  "Coordinated manufacturing, flight testing, and competition scoring",
];

const internships = [
  {
    company: "Bangladesh Space Research and Remote Sensing Organization (BSCL)",
    role: "Intern — replace with real role/dates",
  },
  {
    company: "US-Bangla Airlines",
    role: "Intern — replace with real role/dates",
  },
];

// --------------------------------------

type MetricKey = "certs" | "papers" | "uav" | "internships";

const metrics: {
  key: MetricKey;
  value: string;
  label: string;
  detail?: string;
  href: string;
}[] = [
  { key: "certs", value: "9", label: "Professional SOLIDWORKS Certs", href: "/proof/certificates" },
  { key: "papers", value: "2", label: "Published Conference Papers", detail: "AIAA Sydney & CUET ICMERE", href: "/proof/papers" },
  { key: "uav", value: "3 Years", label: "AIAA Design / Build / Fly", detail: "UAV Lead", href: "/proof/dbf" },
  { key: "internships", value: "2", label: "Aviation Industry Internships", detail: "BSCL & US-Bangla", href: "/proof/internships" },
];

export function HeroSection() {
  const [openMetric, setOpenMetric] = useState<MetricKey | null>(null);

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
                aria-label="View thesis: ANSYS Total Deformation simulation"
                onClick={() => document.getElementById("thesis")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
              >
                <div className="relative aspect-[4/3] sm:aspect-[3/2]">
                  <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-start justify-between gap-x-4 gap-y-1 px-4 py-3 font-mono text-[10px] leading-5 sm:px-6">
                    <div>
                      <p className="text-foreground">TOTAL DEFORMATION</p>
                      <p className="text-muted-foreground">BIO-INSPIRED TUBERCLED WING</p>
                    </div>
                    <p className="text-primary">ANSYS MODAL · 196.55 Hz</p>
                  </div>
                  <div className="absolute inset-x-0 bottom-14 top-20 flex items-center sm:top-16">
                    <img
                      src={totalDeformation}
                      alt="Dark-background presentation of the supplied ANSYS modal simulation at 196.55 Hz, showing the tubercled wing’s total deformation with displacement contours, scale, and orientation axes"
                      width={1584}
                      height={672}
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
                <Link to={metric.href} aria-label={`View details for ${metric.label}`}>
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

      {/* 9 Certifications modal */}
      <Dialog open={openMetric === "certs"} onOpenChange={(o) => setOpenMetric(o ? "certs" : null)}>
        <DialogContent className="max-w-lg rounded-sm border-secondary bg-background text-foreground backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              SOLIDWORKS Certifications (9)
            </DialogTitle>
          </DialogHeader>
          <ul className="mt-2 divide-y divide-secondary">
            {certifications.map((cert) => (
              <li key={cert.name + cert.track} className="flex items-start gap-3 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{cert.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{cert.track}</p>
                </div>
              </li>
            ))}
          </ul>
          <DialogClose className="absolute right-4 top-4 rounded-sm text-muted-foreground transition hover:text-foreground">
            <X className="h-4 w-4" />
          </DialogClose>
        </DialogContent>
      </Dialog>

      {/* Publications modal */}
      <Dialog open={openMetric === "papers"} onOpenChange={(o) => setOpenMetric(o ? "papers" : null)}>
        <DialogContent className="max-w-lg rounded-sm border-secondary bg-background text-foreground backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              Published Conference Papers (2)
            </DialogTitle>
          </DialogHeader>
          <ul className="mt-2 divide-y divide-secondary">
            {publications.map((pub) => (
              <li key={pub.title} className="py-3">
                <a
                  href={pub.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:opacity-80"
                >
                  <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-body text-sm font-medium text-foreground">{pub.title}</p>
                    <p className="font-body text-xs text-muted-foreground">{pub.venue} · {pub.year}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <DialogClose className="absolute right-4 top-4 rounded-sm text-muted-foreground transition hover:text-foreground">
            <X className="h-4 w-4" />
          </DialogClose>
        </DialogContent>
      </Dialog>

      {/* UAV Lead modal */}
      <Dialog open={openMetric === "uav"} onOpenChange={(o) => setOpenMetric(o ? "uav" : null)}>
        <DialogContent className="max-w-lg rounded-sm border-secondary bg-background text-foreground backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              AIAA Design / Build / Fly — UAV Lead (3 Years)
            </DialogTitle>
          </DialogHeader>
          <ul className="mt-2 space-y-3">
            {uavLeadHighlights.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <p className="font-body text-sm text-foreground">{point}</p>
              </li>
            ))}
          </ul>
          <DialogClose className="absolute right-4 top-4 rounded-sm text-muted-foreground transition hover:text-foreground">
            <X className="h-4 w-4" />
          </DialogClose>
        </DialogContent>
      </Dialog>

      {/* Internships modal */}
      <Dialog open={openMetric === "internships"} onOpenChange={(o) => setOpenMetric(o ? "internships" : null)}>
        <DialogContent className="max-w-lg rounded-sm border-secondary bg-background text-foreground backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              Aviation Industry Internships (2)
            </DialogTitle>
          </DialogHeader>
          <ul className="mt-2 divide-y divide-secondary">
            {internships.map((intern) => (
              <li key={intern.company} className="flex items-start gap-3 py-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{intern.company}</p>
                  <p className="font-body text-xs text-muted-foreground">{intern.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <DialogClose className="absolute right-4 top-4 rounded-sm text-muted-foreground transition hover:text-foreground">
            <X className="h-4 w-4" />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  );
}
