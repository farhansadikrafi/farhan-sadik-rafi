export function AboutSummary() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-background py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-4xl space-y-5">
          <h2 id="about-heading" className="font-display text-3xl font-semibold text-foreground lg:text-4xl">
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
              <a href="/#thesis" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                thesis on aircraft-wing aero-structural behavior
              </a>{' '}
              supported by computational modelling and wind-tunnel validation, alongside{' '}
              <a href="/#publications" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                conference papers on micropillar-array cooling and tubercled-wing aerodynamics
              </a>
              .
            </span>{' '}
            <span className="inline-block transition-all duration-300 hover:scale-[1.02] hover:font-medium hover:text-primary">
              Through three years of technical leadership in the{' '}
              <a href="#milestone-dbf" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                AIAA Design / Build / Fly competition
              </a>
              , complemented by hands-on industry internships at{' '}
              <a href="#milestone-internships" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">
                US-Bangla Airlines and BSCL
              </a>
              , I have cultivated both the analytical rigour and operational perspective required to contribute meaningfully to next-generation aircraft design.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
