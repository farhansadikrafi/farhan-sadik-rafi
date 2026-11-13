import { Button } from "@/components/ui/button";
import { ExternalLink, FileDown, FileText } from "lucide-react";
import tubercledWingPaper from "@/assets/conventional-bio-inspired-tubercled-wing-paper.pdf.asset.json";

const paperUrl = "https://arc.aiaa.org/doi/10.2514/6.2025-105282";
const secondPaper = {
  title: "Computational Analysis of Aerodynamic Performance in Conventional and Bio-Inspired Tubercled Aircraft Wings",
  authors: "Farhan Sadik Rafi, Mehrab Hossen, Sifat Perves",
  doi: "10.38032/scse.2026.4.65",
  pdf: tubercledWingPaper.url,
};

const cardClass = "flex min-w-0 flex-col rounded-md border border-secondary bg-secondary/20 p-6 transition-colors hover:border-primary/60";
const proofClass = "mt-auto rounded-sm border-primary/50 bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground";

export function PublicationsSection() {
  return (
    <section id="publications" className="scroll-mt-24 bg-background py-24" aria-labelledby="publications-heading">
      <div className="mx-auto max-w-6xl space-y-8 px-6 lg:px-8">
        <header>
          <p className="mb-3 font-mono text-xs uppercase text-primary">03 — Research Record</p>
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 shrink-0 text-primary" />
            <h2 id="publications-heading" className="font-display text-4xl font-semibold text-foreground lg:text-5xl">
              Publications
            </h2>
          </div>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <article className={cardClass}>
            <p className="font-mono text-xs text-primary">01 · AIAA · PUBLISHED</p>
            <h3 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground">
              A Mathematical Model for Capillary Evaporation and Cooling in Micropillar Arrays Under Ambient Conditions
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">2025 Region VII Student Conference · University of Sydney</p>
            <p className="mb-6 mt-3 break-words font-mono text-xs text-primary">DOI: 10.2514/6.2025-105282</p>
            <Button asChild variant="outline" className={proofClass}>
              <a href={paperUrl} target="_blank" rel="noopener noreferrer" aria-label="Read published AIAA paper">
                Read Paper <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </article>

          <article className={cardClass}>
            <p className="font-mono text-xs text-primary">02 · SCIEN CONFERENCE SERIES: ENGINEERING · PUBLISHED</p>
            <h3 className="mt-4 font-display text-lg font-semibold leading-7 text-foreground">{secondPaper.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">Authors: {secondPaper.authors}</p>
            <p className="mb-6 mt-3 break-words font-mono text-xs text-primary">DOI: {secondPaper.doi}</p>
            <Button asChild variant="outline" className={proofClass}>
              <a href={secondPaper.pdf} target="_blank" rel="noopener noreferrer" aria-label="Download full second conference paper PDF">
                <FileDown className="h-4 w-4" /> Download Full Paper (PDF) <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}