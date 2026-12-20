import { useState, type MouseEvent } from "react";
import aboutMeImg from "../assets/farhan_rafi_aboutme.jpeg";

export function AboutSummary() {
  const [isHovered, setIsHovered] = useState(false);
  const [branchShift, setBranchShift] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setBranchShift({
      x: Number((normX * 16).toFixed(1)),
      y: Number((normY * 10).toFixed(1)),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setBranchShift({ x: 0, y: 0 });
  };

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

          {/* Right Column: Graduation Card + Mouse-Responsive Organic Branch Growth */}
          <div className="flex justify-center pb-36 lg:col-span-5 lg:justify-end lg:pb-24">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`group relative w-full max-w-[340px] transition-all duration-500 ease-out ${
                isHovered
                  ? "rotate-0 scale-[1.02]"
                  : "rotate-0 lg:rotate-[2.5deg]"
              }`}
            >
              {/* Subtle architectural offset */}
              <div
                aria-hidden="true"
                className={`absolute -inset-2 z-0 rounded-2xl border border-[#1E4D3B]/30 bg-[#1E4D3B]/5 transition-transform duration-500 ${
                  isHovered ? "translate-x-1 translate-y-1" : ""
                }`}
              />

              {/* Organic Corner Branches (Retract/coil smoothly behind card on leave) */}
              <div
                style={{
                  transform: isHovered
                    ? `translate3d(${branchShift.x}px, ${16 + branchShift.y}px, 0) scaleY(1)`
                    : "translate3d(0px, -28px, 0) scaleY(0.08)",
                }}
                className={`pointer-events-none absolute -bottom-2 left-1/2 z-0 w-[390px] -translate-x-1/2 origin-top transition-all ${
                  isHovered
                    ? "pointer-events-auto opacity-100 duration-500 ease-out"
                    : "opacity-0 duration-300 ease-in"
                }`}
                aria-label="Academic Foundation Branches"
              >
                <svg
                  viewBox="0 0 390 230"
                  fill="none"
                  className="h-auto w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="mistSpineFade" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.85" />
                      <stop offset="65%" stopColor="#1E4D3B" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="leftBranchGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0.22" />
                    </linearGradient>
                    <linearGradient id="rightBranchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1E4D3B" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#1E4D3B" stopOpacity="0.22" />
                    </linearGradient>
                  </defs>

                  {/* Main curving stem from card edge fading down */}
                  <path
                    d="M 195 0 C 186 48, 204 92, 192 146 C 184 180, 198 205, 190 232"
                    stroke="url(#mistSpineFade)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  {/* Left curving branch -> HSC 2020 */}
                  <path
                    d="M 190 42 C 155 46, 128 64, 108 74"
                    stroke="url(#leftBranchGrad)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="190" cy="42" r="3" fill="#1E4D3B" fillOpacity="0.8" />

                  {/* Right curving branch -> SSC 2018 */}
                  <path
                    d="M 196 112 C 234 116, 260 132, 282 144"
                    stroke="url(#rightBranchGrad)"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="196" cy="112" r="3" fill="#1E4D3B" fillOpacity="0.65" />
                </svg>

                {/* Left Branch Node: HSC 2020 */}
                <div
                  className={`absolute left-2 top-[48px] w-[178px] transition-all duration-300 ${
                    isHovered ? "translate-y-0 opacity-100 delay-75" : "-translate-y-4 opacity-0"
                  }`}
                >
                  <div className="rounded-lg border border-[#1E4D3B]/35 bg-card/85 px-3 py-2 shadow-md backdrop-blur-md transition-transform duration-300 hover:scale-[1.05]">
                    <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                      <span className="font-semibold tracking-wider text-foreground transition-colors hover:text-primary">
                        HSC · 2020
                      </span>
                      <span className="text-[9.5px] text-foreground/75">GPA 5.00</span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[10.5px] font-medium leading-tight text-foreground/90 underline decoration-foreground/30 underline-offset-2 transition-all duration-300 hover:scale-[1.03] hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>

                {/* Right Branch Node: SSC 2018 */}
                <div
                  className={`absolute right-2 top-[118px] w-[178px] transition-all duration-300 ${
                    isHovered ? "translate-y-0 opacity-100 delay-150" : "-translate-y-4 opacity-0"
                  }`}
                >
                  <div className="rounded-lg border border-[#1E4D3B]/35 bg-card/85 px-3 py-2 shadow-md backdrop-blur-md transition-transform duration-300 hover:scale-[1.05]">
                    <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
                      <span className="font-semibold tracking-wider text-foreground transition-colors hover:text-primary">
                        SSC · 2018
                      </span>
                      <span className="text-[9.5px] text-foreground/75">GPA 5.00</span>
                    </div>
                    <a
                      href="https://www.bafss.edu.bd/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[10.5px] font-medium leading-tight text-foreground/90 underline decoration-foreground/30 underline-offset-2 transition-all duration-300 hover:scale-[1.03] hover:text-primary hover:decoration-primary"
                    >
                      BAF Shaheen College Shamshernagar
                    </a>
                  </div>
                </div>
              </div>

              {/* Polaroid-style Card (Stays above branches) */}
              <div className="relative z-10 overflow-hidden rounded-xl border border-border/60 bg-card/95 p-3.5 pb-5 shadow-2xl backdrop-blur-sm">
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
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1E4D3B]" />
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
