import { useState, type CSSProperties, type FocusEvent } from "react";
import aboutMeImg from "../assets/farhan_rafi_aboutme.jpeg";

/**
 * Vine canvas (SVG units). The canvas sits directly UNDER the photo card,
 * so nothing here can ever overlap the card itself.
 * The vine sprouts from the card's bottom-right corner (opposite the name /
 * role text on the bottom-left), runs down the open space and sweeps left,
 * fading out at the tail.
 */
const VINE_W = 340;
const VINE_H = 300;
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

const academicNodes = [
  {
    id: "hsc",
    label: "HSC · 2020",
    gpa: "GPA 5.00",
    school: "BAF Shaheen College Shamshernagar",
    href: "https://www.bafss.edu.bd/",
    edgeX: 298, // x of the node's right edge, where its sub-branch ends
    centerY: 64, // y of the node's vertical center, same as the sub-branch end
    delay: 650,
  },
  {
    id: "ssc",
    label: "SSC · 2018",
    gpa: "GPA 5.00",
    school: "BAF Shaheen College Shamshernagar",
    href: "https://www.bafss.edu.bd/",
    edgeX: 270,
    centerY: 146,
    delay: 850,
  },
];

export function AboutSummary() {
  const [isHovered, setIsHovered] = useState(false);

  // Draw-on animation for SVG paths (pathLength is normalised to 1).
  const draw = (delay: number, duration: number): CSSProperties => ({
    strokeDasharray: 1,
    strokeDashoffset: isHovered ? 0 : 1,
    transition: isHovered
      ? `stroke-dashoffset ${duration}ms ease-out ${delay}ms`
      : "stroke-dashoffset 200ms ease-in 0ms",
  });

  const fade = (delay: number): CSSProperties => ({
    opacity: isHovered ? 1 : 0,
    transition: isHovered
      ? `opacity 400ms ease-out ${delay}ms`
      : "opacity 150ms ease-in 0ms",
  });

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: About Me Text */}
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

          {/* Right Column: Graduation Card + Organic Vine */}
          <div className="flex justify-center pb-80 pt-10 lg:col-span-5 lg:justify-end lg:pb-60">
            {/*
              Outer wrapper: never rotates, so the hover area stays stable
              (no flicker or snapping at the card edges while it straightens).
            */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onFocus={() => setIsHovered(true)}
              onBlur={(event: FocusEvent<HTMLDivElement>) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setIsHovered(false);
                }
              }}
              className="relative w-full max-w-[340px]"
            >
              {/* Tilt layer: resting tilt, smoothly straightens to 0deg on hover */}
              <div
                className={`group relative z-10 transition-transform duration-700 ease-out will-change-transform ${
                  isHovered ? "rotate-0" : "rotate-0 lg:rotate-[2.5deg]"
                }`}
              >
                {/* Subtle architectural offset */}
                <div
                  aria-hidden="true"
                  className={`absolute -inset-2 z-0 rounded-2xl border border-muted/40 bg-muted/5 transition-transform duration-500 ${
                    isHovered ? "translate-x-1 translate-y-1" : ""
                  }`}
                />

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
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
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

              {/*
                Vine canvas: starts exactly at the card's bottom edge (top-full),
                so it lives only in the open space below the card.
              */}
              <div
                aria-hidden={!isHovered}
                className={`absolute left-0 top-full z-0 aspect-[340/300] w-full transition-opacity ${
                  isHovered
                    ? "pointer-events-auto opacity-100 duration-300"
                    : "pointer-events-none opacity-0 duration-200"
                }`}
              >
                <svg
                  viewBox={`0 0 ${VINE_W} ${VINE_H}`}
                  fill="none"
                  className="absolute inset-0 h-full w-full overflow-visible text-[#1E4D3B] dark:text-emerald-500"
                  aria-hidden="true"
                >
                  <defs>
                    {/* Fades the vine from solid (corner) to invisible (tail) */}
                    <linearGradient id="about-vine-fade" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="currentColor" stopOpacity="0.9" />
                      <stop offset="0.35" stopColor="currentColor" stopOpacity="0.8" />
                      <stop offset="0.62" stopColor="currentColor" stopOpacity="0.5" />
                      <stop offset="0.8" stopColor="currentColor" stopOpacity="0.22" />
                      <stop offset="0.92" stopColor="currentColor" stopOpacity="0.06" />
                      <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Main vine: sprouts from the bottom-right corner, curves down, sweeps left and fades out */}
                  <path
                    d="M 330 0 C 338 55, 334 112, 304 158 C 274 204, 150 246, 30 282"
                    stroke="url(#about-vine-fade)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={1}
                    style={draw(0, 1100)}
                  />

                  {/* Upper sub-branch -> HSC node */}
                  <path
                    d="M 332 60 C 322 58, 310 66, 298 64"
                    stroke="currentColor"
                    strokeOpacity="0.6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength={1}
                    style={draw(450, 350)}
                  />

                  {/* Lower sub-branch -> SSC node */}
                  <path
                    d="M 312 142 C 300 138, 284 148, 270 146"
                    stroke="currentColor"
                    strokeOpacity="0.5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength={1}
                    style={draw(650, 350)}
                  />

                  {/* Small decorative tendrils */}
                  <path
                    d="M 266 192 C 278 206, 276 224, 262 230"
                    stroke="currentColor"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    pathLength={1}
                    style={draw(800, 400)}
                  />
                  <path
                    d="M 152 240 C 148 258, 160 272, 176 270"
                    stroke="currentColor"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    pathLength={1}
                    style={draw(950, 400)}
                  />

                  {/* Junction dots where the sub-branches meet their nodes */}
                  {academicNodes.map((node) => (
                    <circle
                      key={node.id}
                      cx={node.edgeX}
                      cy={node.centerY}
                      r="3"
                      fill="currentColor"
                      fillOpacity="0.8"
                      style={fade(node.delay - 100)}
                    />
                  ))}
                </svg>

                {/* Transparent academic nodes, anchored to their sub-branches */}
                {academicNodes.map((node) => (
                  <div
                    key={node.id}
                    className="absolute -translate-y-1/2"
                    style={{
                      top: pct(node.centerY, VINE_H),
                      right: pct(VINE_W - node.edgeX, VINE_W),
                    }}
                  >
                    <div
                      className={`origin-right transition-all duration-500 ease-out ${
                        isHovered ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                      }`}
                      style={{ transitionDelay: isHovered ? `${node.delay}ms` : "0ms" }}
                    >
                      <div className="w-max rounded-xl border border-border/70 bg-card/60 px-4 py-2.5 shadow-lg backdrop-blur-md transition-transform duration-300 hover:scale-105">
                        <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          <span className="font-semibold text-foreground/90">{node.label}</span>
                          <span className="font-medium text-emerald-600 dark:text-emerald-400">
                            {node.gpa}
                          </span>
                        </div>
                        <a
                          href={node.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isHovered ? 0 : -1}
                          className="mt-0.5 block whitespace-nowrap text-[11.5px] font-medium leading-tight text-foreground/95 underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
                        >
                          {node.school}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}