import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProofPageShell } from "@/components/ProofPageShell";
import { certificates } from "@/lib/certificates";

export default function Certificates() {
  return (
    <ProofPageShell
      eyebrow="Professional Credentials"
      title={`${certificates.length} SOLIDWORKS Certifications`}
      description="Verified associate-level credentials spanning mechanical design, simulation, manufacturing, sustainability, and cloud-based CAD tools."
    >
      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Certificate collection">
        {certificates.map((certificate, index) => (
          <article
            key={certificate.id}
            className="flex min-h-64 flex-col border border-secondary bg-secondary/30 p-6 transition-colors duration-300 hover:border-primary hover:bg-secondary/50"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center border border-primary/50 bg-background/60 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">CERT {String(index + 1).padStart(2, "0")}</span>
            </div>
            <h2 className="mt-6 font-display text-lg font-semibold leading-6 text-foreground">
              {certificate.name}
            </h2>
            <p className="mt-3 font-mono text-xs text-primary">Verification ID: {certificate.id}</p>
            <Button asChild variant="outline" className="mt-auto w-full rounded-sm border-primary/50 bg-transparent font-display text-xs font-bold uppercase text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <a href={certificate.pdf} target="_blank" rel="noopener noreferrer">
                View Proof
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </article>
        ))}
      </section>
    </ProofPageShell>
  );
}