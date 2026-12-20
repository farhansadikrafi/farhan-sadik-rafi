import { useState, type MouseEvent } from "react";
import aboutMeImg from "../assets/farhan_rafi_aboutme.jpeg";

export function AboutSummary() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: About Me Text (All hover effects & links preserved) */}
          <div className="space-y-5 lg:col-span-7">
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold text-foreground lg:text-4xl"
            >
              About Me
            </h2>
            <p className="hyphens-auto text-justify text-[15.5px] leading-8 text-foreground [text-align-last:left] group/paragraph">
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                Rooted in an enduring fascination with flight, my journey in Aeronautical Engineering at the{' '}
                <a
                  href="https://mist.ac.bd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  Military Institute of Science & Technology (MIST)
                </a>{' '}
                is driven by a fundamental conviction: true mastery lies in creation rather than mere observation.
              </span>{' '}
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                This perspective shapes my approach to aerospace engineering, where theoretical aerodynamics converges with applied innovation.
              </span>{' '}
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                My technical focus spans aero-structural behaviour, computational fluid dynamics (CFD), finite element analysis, bio-inspired wing architectures, thermal management, and unmanned aerial systems (UAS).
              </span>{' '}
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                I bridge mathematical modeling with physical reality by integrating parametric 3D CAD in SOLIDWORKS—backed by twelve professional certifications—with high-fidelity simulation workflows in ANSYS.
              </span>{' '}
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                My undergraduate research encompasses a{' '}
                <a
                  href="/#thesis"
                  className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  thesis on aircraft-wing aero-structural behavior
                </a>{' '}
                supported by computational modelling and wind-tunnel validation, alongside{' '}
                <a
                  href="/#publications"
                  className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  conference papers on micropillar-array cooling and tubercled-wing aerodynamics
                </a>
                .
              </span>{' '}
              <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
                Through three years of technical leadership in the{' '}
                <a
                  href="#milestone-dbf"
                  className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  AIAA Design / Build / Fly competition
                </a>
                , complemented by hands-on industry internships at{' '}
                <a
                  href="#milestone-internships"
                  className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                >
                  US-Bangla Airlines and BSCL
                </a>
                , I have cultivated both the analytical rigour and operational perspective required to contribute meaningfully to next-generation aircraft design.
              </span>
            </p>
          </div>

          {/* Right Column: Graduation Card + Precision Organic Branch Growth */}
          <div className="flex justify-center pb-80 pt-10 lg:col-span-5 lg:justify-end lg:pb-60">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className={`group relative w-full max-w-[340px] transition-all duration-500 ease-out ${
                isHovered
                  ? "rotate-0 scale-[1.01]"
                  : "rotate-0 lg:rotate-[2.5deg]"
              }`}
            >
              {/* Subtle architectural offset */}
              <div
                aria-hidden="true"
                className={`absolute -inset-2 z-0 rounded-2xl border border-muted/40 bg-muted/5 transition-transform duration-500 ${
                  isHovered ? "translate-x-1 translate-y-1" : ""
                }`}
              />

              {/* Organic Vine System (Sprouts from corner, uncoils downward & fades out) */}
              <div
                className={`pointer-events-none absolute -bottom-16 -left-32 z-0 w-[480px] origin-top-left transition-all duration-700 ease-out ${
                  isHovered
                    ? "pointer-events-auto scale-100 opacity-100"
                    : "scale-50 opacity-0"
                }`}
                aria-label="Academic Foundation Vine"
              >
                <svg
                  viewBox="0 0 480 400"
                  fill="none"
                  className="h-auto w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="vineFadeEnd" x1="20%" y1="0%" x2="45%" y2="100%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#1E4D3B" stopOpacity="0.45" />
                      <stop offset="90%" stopColor="#1E4D3B" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Main curving vine following a natural parabolic trajectory */}
                  <path
                    d="M 180 0 Q 120 140, 30 250 T -40 395"
                    stroke="url(#vineFadeEnd)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={`transition-all duration-700 ease-out ${
                      isHovered ? "stroke-dashoffset-0" : "stroke-dashoffset-350"
                    }`}
                  />
                </svg>

                {/* Upper Node: HSC 2020 (Positioned outside the card's left boundary) */}
                <div
                  className={`absolute -left-12 top-[85px] w-[225px] transition-all duration-500 ease-out ${
                    isHovered
                      ? "translate-x-0 opacity-100 delay-100"
                      : "translate-x-4 opacity-0"
                  }`}
                >
                  <div className="rounded-xl border border-border/80 bg-card/95 px-4 py-2.5 shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-105">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <span className="font-semibold text-foreground/90">HSC · 2020</span>
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">
                        GPA 5.00
                      </span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[11.5px] font-medium leading-tight text-foreground/95 underline decoration-foreground/30 underline-offset-3 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>

                {/* Lower Node: SSC 2018 (Positioned below and left of HSC, never occluded) */}
                <div
                  className={`absolute -left-6 top-[195px] w-[225px] transition-all duration-500 ease-out ${
                    isHovered
                      ? "translate-x-0 opacity-100 delay-200"
                      : "translate-y-2 opacity-0"
                  }`}
                >
                  <div className="rounded-xl border border-border/80 bg-card/95 px-4 py-2.5 shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-105">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      <span className="font-semibold text-foreground/90">SSC · 2018</span>
                      <span className="font-medium text-emerald-600 dark:text-emerald-400">
                        GPA 5.00
                      </span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[11.5px] font-medium leading-tight text-foreground/95 underline decoration-foreground/30 underline-offset-3 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>
              </div>

              {/* Polaroid-style Card */}
              <div className="relative z-10 overflow-hidden rounded-xl border border-border/70 bg-card/95 p-3.5 pb-5 shadow-2xl backdrop-blur-sm">
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <a
                    href="https://mist.ac.bd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary hover:underline hover:underline-offset-4"
                    title="Visit MIST Official Website"
                  >
                    AE // MIST
                  </a>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    Class of 2025
                  </span>
                </div>

                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={aboutMeImg}
                    alt="Farhan Sadik Rafi - B.Sc. in Aeronautical Engineering, MIST"
                    className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
                      isHovered ? "scale-105" : ""
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                  />
                </div>

                <div className="mt-4 flex items-end justify-between px-1">
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-foreground">
                      Farhan Sadik Rafi
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Aeronautical Engineer
                    </p>
                  </div>
                  <span className="rounded border border-[#1E4D3B]/40 bg-[#1E4D3B]/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-foreground/80">
                    CFD · CAD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
