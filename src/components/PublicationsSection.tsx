import { Button } from "@/components/ui/button";
import { ExternalLink, FileText } from "lucide-react";
import tubercledWingPaper from "@/assets/conventional-bio-inspired-tubercled-wing-paper.pdf.asset.json";

const paperUrl = "https://arc.aiaa.org/doi/10.2514/6.2025-105282";

const firstPaper = {
  badge: "01 · AIAA · PUBLISHED",
  title:
    "A Mathematical Model for Capillary Evaporation and Cooling in Micropillar Arrays Under Ambient Conditions",
  venue: "2025 Region VII Student Conference · University of Sydney",
  doi: "10.2514/6.2025-105282",
  url: paperUrl,
  previewLines: [
    "Capillary Evaporation & Thermal Management",
    "Mathematical modeling of evaporation flux and cooling efficiency across micropillar arrays under ambient conditions.",
  ],
};

const secondPaper = {
  badge: "02 · ICMERE 2025 CONFERENCE PAPER · 2026",
  title:
    "Computational Analysis of Aerodynamic Performance in Conventional and Bio-Inspired Tubercled Aircraft Wings",
  authors: "Farhan Sadik Rafi*, Mehrab Hossen*, Sifat Perves*",
  authorshipNote: "*Equal authorship — all authors contributed equally.",
  venue:
    "Proceedings of the 8th International Conference on Mechanical Engineering and Renewable Energy (ICMERE 2025) · CUET, Chattogram, Bangladesh",
  series: "SciEn Conference Series: Engineering · Vol. 4, 2026, pp. 135–141",
  doi: "10.38032/scse.2026.4.65",
  pdf: tubercledWingPaper.url,
  previewLines: [
    "Bio-Inspired Tubercled Leading Edge (NACA 2412)",
    "CFD analysis using k-ω SST turbulence model showing delayed stall and up to 45% drag reduction at high angles of attack.",
  ],
};

const cardClass =
  "group relative flex min-w-0 flex-col overflow-hidden rounded-md border border-secondary bg-secondary/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-secondary/30 hover:shadow-lg hover:shadow-primary/5";

const proofClass =
  "relative z-10 mt-auto w-full rounded-sm border-primary/50 bg-transparent text-foreground transition-colors hover:bg-primary hover:text-primary-foreground";

export function PublicationsSection() {
  return (
    <section
      id="publications"
      className="scroll-mt-24 bg-background py-24"
      aria-labelledby="publications-heading"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-8">
        <header>
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 shrink-0 text-primary" />
            <h2
              id="publications-heading"
              className="font-display text-4xl font-semibold text-foreground lg:text-5xl"
            >
              Publications
            </h2>
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Paper 01 - AIAA */}
          <article className={cardClass}>
            <a
              href={firstPaper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 flex-col focus:outline-none"
              aria-label="Read published AIAA paper"
            >
              <p className="font-mono text-xs uppercase tracking-wide text-primary">
                {firstPaper.badge}
              </p>

              <h3 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground transition-colors group-hover:text-primary">
                {firstPaper.title}
              </h3>

              <p className="mt-3 text-sm text-muted-foreground">
                {firstPaper.venue}
              </p>

              <p className="mt-3 break-words font-mono text-xs text-primary">
                DOI: {firstPaper.doi}
              </p>

              {/* Floating Blurred Paper Preview */}
              <div className="relative my-5 overflow-hidden rounded-sm border border-secondary/80 bg-background/60 p-4 transition-all duration-300 group-hover:border-primary/40">
                <div className="pointer-events-none select-none space-y-1.5 blur-[2px] opacity-65 transition-all duration-300 group-hover:blur-[0.5px] group-hover:opacity-90">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-primary/80">
                    Abstract Preview
                  </p>
                  <p className="text-xs font-medium text-foreground">
                    {firstPaper.previewLines[0]}
                  </p>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                    {firstPaper.previewLines[1]}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background/90 to-transparent" />
              </div>
            </a>

            <Button asChild variant="outline" className={proofClass}>
              <a
                href={firstPaper.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read published AIAA paper"
              >
                Read Paper <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </article>

          {/* Paper 02 - ICMERE 2025 / SciEn */}
          <article className={cardClass}>
            <a
              href={secondPaper.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 flex-col focus:outline-none"
              aria-label="Read full ICMERE 2025 conference paper PDF"
            >
              <p className="font-mono text-xs uppercase tracking-wide text-primary">
                {secondPaper.badge}
              </p>

              <h3 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground transition-colors group-hover:text-primary">
                {secondPaper.title}
              </h3>

              <div className="mt-3 space-y-1 text-sm">
                <p className="text-foreground/90">
                  <span className="text-muted-foreground">Authors:</span>{" "}
                  {secondPaper.authors}
                </p>
                <p className="text-xs italic text-muted-foreground">
                  {secondPaper.authorshipNote}
                </p>
              </div>

              <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                <p>{secondPaper.venue}</p>
                <p className="font-medium text-foreground/80">
                  {secondPaper.series}
                </p>
              </div>

              <p className="mt-3 break-words font-mono text-xs text-primary">
                DOI: {secondPaper.doi}
              </p>

              {/* Floating Blurred Paper Preview */}
              <div className="relative my-5 overflow-hidden rounded-sm border border-secondary/80 bg-background/60 p-4 transition-all duration-300 group-hover:border-primary/40">
                <div className="pointer-events-none select-none space-y-1.5 blur-[2px] opacity-65 transition-all duration-300 group-hover:blur-[0.5px] group-hover:opacity-90">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-primary/80">
                    Abstract Preview
                  </p>
                  <p className="text-xs font-medium text-foreground">
                    {secondPaper.previewLines[0]}
                  </p>
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                    {secondPaper.previewLines[1]}
                  </p>
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background/90 to-transparent" />
              </div>
            </a>

            <Button asChild variant="outline" className={proofClass}>
              <a
                href={secondPaper.pdf}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Read full ICMERE 2025 conference paper PDF"
              >
                Read Paper <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}
