import aboutMeImg from "../assets/farhan_rafi_aboutme.jpeg";

export function AboutSummary() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-background py-16 lg:py-24">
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
                Rooted in an enduring fascination with flight, my journey in Aeronautical Engineering at the Military Institute of Science & Technology (MIST) is driven by a fundamental conviction: true mastery lies in creation rather than mere observation.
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

          {/* Right Column: Tilted Architectural Graduation Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="group relative w-full max-w-[340px] rotate-0 transition-all duration-500 ease-out hover:rotate-0 hover:scale-[1.03] lg:rotate-[2.5deg]">
              {/* Subtle architectural background offset */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl border border-[#1E4D3B]/40 bg-[#1E4D3B]/10 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
              />

              {/* Polaroid-style Card */}
              <div className="relative overflow-hidden rounded-xl border border-border/60 bg-card/95 p-3.5 pb-5 shadow-2xl backdrop-blur-sm">
                {/* Top Minimal Label */}
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>AE // MIST</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C93B2B]" />
                    Class of 2025
                  </span>
                </div>

                {/* Portrait Image */}
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                  <img
                    src={aboutMeImg}
                    alt="Farhan Sadik Rafi - B.Sc. in Aeronautical Engineering, MIST"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle dark gradient at bottom for depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                  />
                </div>

                {/* Clean Card Footer */}
                <div className="mt-4 flex items-end justify-between px-1">
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-foreground">
                      Farhan Sadik Rafi
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Aeronautical Engineer
                    </p>
                  </div>
                  <span className="rounded border border-[#1E4D3B]/50 bg-[#1E4D3B]/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-emerald-400">
                    CFD • CAD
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
