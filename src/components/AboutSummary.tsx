export function AboutSummary() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-background py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-4xl space-y-5">
          <p className="font-mono text-xs uppercase text-primary">Aeronautical Engineering · MIST</p>
          <h2 id="about-heading" className="font-display text-3xl font-semibold text-foreground lg:text-4xl">About Me</h2>
          <p className="text-base leading-8 text-muted-foreground">
            I hold a B.Sc. in Aeronautical Engineering from the Military Institute of Science &amp; Technology (MIST). My interests include aero-structural analysis, computational fluid dynamics, finite element analysis, bio-inspired wing design, thermal management, and unmanned aerial systems. My work includes a <a href="/#thesis" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">thesis on aircraft-wing aero-structural behavior</a> using computational methods and wind-tunnel validation, alongside <a href="/#publications" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">conference papers on micropillar-array cooling and tubercled-wing aerodynamics</a>. I also served for three years as a UAV Lead in the <a href="#milestone-dbf" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">AIAA Design / Build / Fly competition</a> and completed aviation and satellite-engineering internships with <a href="#milestone-internships" className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary">US-Bangla Airlines and BSCL</a>.
          </p>
        </div>
      </div>
    </section>
  );
}