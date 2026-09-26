import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProofPageShell } from "@/components/ProofPageShell";
import draftsight from "@/assets/certificates/draftsight.asset.json";
import solidworksAdditive from "@/assets/certificates/solidworks-additive.asset.json";
import solidworksDesign from "@/assets/certificates/solidworks-design.asset.json";
import solidworksElectrical from "@/assets/certificates/solidworks-electrical.asset.json";
import solidworksSimulation from "@/assets/certificates/solidworks-simulation.asset.json";
import solidworksSustainability from "@/assets/certificates/solidworks-sustainability.asset.json";
import solidworksXDesign from "@/assets/certificates/solidworks-xdesign.asset.json";
import solidworksXMold from "@/assets/certificates/solidworks-xmold.asset.json";
import solidworksXShape from "@/assets/certificates/solidworks-xshape.asset.json";

const certificates = [
  { name: "DraftSight Associate — 2D Design and Drafting", id: "C-R4NGPDSW5A", pdf: draftsight.url },
  { name: "SOLIDWORKS Additive Manufacturing Associate", id: "C-3ZPMDK8XAR", pdf: solidworksAdditive.url },
  { name: "SOLIDWORKS Design Associate", id: "C-HCNXBEU5PA", pdf: solidworksDesign.url },
  { name: "SOLIDWORKS Electrical Design Associate", id: "C-P2XD7MK3WQ", pdf: solidworksElectrical.url },
  { name: "SOLIDWORKS Simulation Associate", id: "C-VUY6Q3EX4L", pdf: solidworksSimulation.url },
  { name: "SOLIDWORKS Sustainability Associate", id: "C-HQXCMV73DL", pdf: solidworksSustainability.url },
  { name: "SOLIDWORKS xDesign Associate", id: "C-7K9C5DSEY8", pdf: solidworksXDesign.url },
  { name: "SOLIDWORKS xMold Associate", id: "C-ZWSH52XMBN", pdf: solidworksXMold.url },
  { name: "SOLIDWORKS xShape Associate", id: "C-9EJA3HGKPR", pdf: solidworksXShape.url },
];

export default function Certificates() {
  return (
    <ProofPageShell
      eyebrow="Professional Credentials"
      title="Nine SOLIDWORKS Certifications"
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
                View PDF Certificate
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </article>
        ))}
      </section>
    </ProofPageShell>
  );
}