import aboutMeImg from "../assets/farhan_rafi_aboutme.jpeg";

export function AboutSummary() {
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
                  Military Institute of Science &amp; Technology (MIST)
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

          {/* Right Column: Tilted Graduation Card + Formal Aero-Branch Growth on Hover */}
          <div className="flex justify-center pb-32 lg:col-span-5 lg:justify-end lg:pb-20">
            <div className="group relative w-full max-w-[340px] rotate-0 transition-all duration-500 ease-out hover:rotate-0 hover:scale-[1.02] lg:rotate-[2.5deg]">
              {/* Subtle architectural offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 z-0 rounded-2xl border border-[#1E4D3B]/30 bg-[#1E4D3B]/5 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
              />

              {/* Hidden behind card until hover: organic corner branch with formal HSC & SSC nodes */}
              <div
                className="pointer-events-none absolute -bottom-2 -left-6 z-0 w-[335px] origin-top-left -translate-y-14 scale-95 opacity-0 transition-all duration-700 ease-out group-hover:pointer-events-auto group-hover:translate-y-28 group-hover:scale-100 group-hover:opacity-100 sm:-left-9"
                aria-label="Academic Foundation"
              >
                <svg
                  viewBox="0 0 330 220"
                  fill="none"
                  className="absolute inset-0 h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="aeroSpineFade" x1="0%" y1="0%" x2="10%" y2="100%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#1E4D3B" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="aeroStrutFade" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.75" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Main curving stem emerging from bottom-left corner & fading out */}
                  <path
                    d="M 46 0 C 30 48, 28 96, 44 148 C 54 180, 48 202, 38 225"
                    stroke="url(#aeroSpineFade)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Strut 1 -> HSC 2020 */}
                  <path
                    d="M 33 56 C 54 52, 70 46, 88 46"
                    stroke="url(#aeroStrutFade)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="33" cy="56" r="3" fill="#1E4D3B" fillOpacity="0.85" />

                  {/* Strut 2 -> SSC 2018 */}
                  <path
                    d="M 41 132 C 60 130, 76 128, 94 128"
                    stroke="url(#aeroStrutFade)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="41" cy="132" r="3" fill="#1E4D3B" fillOpacity="0.65" />
                </svg>

                {/* Node 1: HSC 2020 */}
                <div className="relative ml-[88px] pt-[18px] transition-all delay-100 duration-500 ease-out group-hover:translate-x-1">
                  <div className="rounded-lg border border-border/70 bg-card/85 px-3.5 py-2 shadow-md backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                      <span className="font-semibold tracking-wider text-foreground/90">
                        HSC · 2020
                      </span>
                      <span className="text-[9.5px] tracking-wide text-muted-foreground">
                        GPA 5.00
                      </span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[11px] font-medium text-foreground/90 underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>

                {/* Node 2: SSC 2018 */}
                <div className="relative ml-[94px] mt-[22px] transition-all delay-200 duration-500 ease-out group-hover:translate-x-1">
                  <div className="rounded-lg border border-border/70 bg-card/85 px-3.5 py-2 shadow-md backdrop-blur-md">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                      <span className="font-semibold tracking-wider text-foreground/90">
                        SSC · 2018
                      </span>
                      <span className="text-[9.5px] tracking-wide text-muted-foreground">
                        GPA 5.00
                      </span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[11px] font-medium text-foreground/90 underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>
              </div>

              {/* Polaroid-style Card (Stays above the hidden branch) */}
              <div className="relative z-10 overflow-hidden rounded-xl border border-border/60 bg-card/95 p-3.5 pb-5 shadow-2xl backdrop-blur-sm">
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>AE // MIST</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1E4D3B]" />
                    Class of 2025
                  </span>
                </div>

                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={aboutMeImg}
                    alt="Farhan Sadik Rafi - B.Sc. in Aeronautical Engineering, MIST"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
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
