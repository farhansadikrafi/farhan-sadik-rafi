import { Plane, Wrench, Satellite, ExternalLink, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
const internships = [
  { title: "US-Bangla Airlines", role: "Maintenance Intern", icon: Wrench, description: "Hands-on exposure to aircraft maintenance procedures and airline engineering operations.", url: "https://usbair.com/" },
  { title: "Bangladesh Satellite Company Ltd. (BSCL)", role: "Engineering Intern · Certificate Obtained", icon: Satellite, description: "Worked on satellite communications systems and ground-segment operations.", url: "https://bscl.portal.gov.bd/" },
];
const blockClass = "scroll-mt-24 border-t border-secondary pt-8";
const cardClass = "flex min-w-0 flex-col rounded-md border border-secondary bg-secondary/20 p-6 transition-colors hover:border-primary/60";
const proofClass = "mt-auto rounded-sm border-primary/50 bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground";

export function MilestonesSection() {
  return (
    <section id="milestones" className="bg-background py-24">
      <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
        <header>
          <p className="mb-3 font-mono text-xs uppercase text-primary">02 — Credentials & Experience</p>
          <h2 className="font-display text-4xl font-semibold text-foreground lg:text-5xl">Professional Milestones</h2>
        </header>

        <section id="milestone-dbf" className={blockClass} aria-labelledby="dbf-heading">
          <div className="mb-6 flex items-center gap-3">
            <Plane className="h-6 w-6 shrink-0 text-primary" />
            <h3 id="dbf-heading" className="font-display text-2xl font-semibold text-foreground">AIAA DBF International Competition</h3>
          </div>
          <p className="font-mono text-sm text-primary">3-Year Tenure · UAV Lead</p>
          <p className="mt-3 text-sm text-muted-foreground">AIAA — American Institute of Aeronautics & Astronautics</p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">Represented MIST internationally in design, build, and flight performance of competition UAVs.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline" className={proofClass}><a href="/certificates/AIAA-DBF-Certificate.pdf" target="_blank" rel="noopener noreferrer"><FileDown className="h-4 w-4" />View DBF Certificate</a></Button>
            <Button asChild variant="ghost"><a href="https://www.aiaa.org/dbf" target="_blank" rel="noopener noreferrer">AIAA Design / Build / Fly <ExternalLink className="h-4 w-4" /></a></Button>
          </div>
        </section>

        <section id="milestone-internships" className={blockClass} aria-labelledby="internships-heading">
          <h3 id="internships-heading" className="mb-6 font-display text-2xl font-semibold text-foreground">2 Aviation Industry Internships</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {internships.map(({ title, role, icon: Icon, description, url }) => (
              <article key={title} className={cardClass}>
                <Icon className="mb-4 h-6 w-6 text-primary" />
                <h4 className="font-display text-lg font-semibold text-foreground">{title}</h4>
                <p className="mt-2 text-sm text-primary">{role}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">1 Month</p>
                <p className="mb-6 mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
                <Button asChild variant="outline" className={proofClass}><a href={url} target="_blank" rel="noopener noreferrer">Visit Organization <ExternalLink className="h-4 w-4" /></a></Button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
