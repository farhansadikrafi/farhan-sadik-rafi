import { useState } from "react";
import { Plane, ExternalLink, FileDown, Folder, Image as ImageIcon, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const blockClass = "rounded-xl border bg-card p-6 shadow-sm";
const cardClass = "flex flex-col justify-between rounded-xl border bg-card p-6 shadow-sm";
const proofClass = "font-medium";

// আপনার ইন্টার্নশিপ লিস্ট (প্রয়োজনে এখানে তথ্য পরিবর্তন করতে পারবেন)
const internships = [
  {
    title: "Aviation Internship 1",
    role: "Engineering Trainee",
    icon: Plane,
    description: "Hands-on experience with aircraft systems and maintenance protocols.",
    url: "https://example.com"
  },
  {
    title: "Aviation Internship 2",
    role: "Systems Intern",
    icon: Plane,
    description: "Worked on avionics and structural integration projects.",
    url: "https://example.com"
  }
];

export default function ProfessionalMilestones() {
  const [dbfOpen, setDbfOpen] = useState(false);
  const [openInternship, setOpenInternship] = useState<string | null>(null);

  const dbfYears = [
    { year: "DBF 2022", file: "/certificates/DBF-2022.pdf" },
    { year: "DBF 2024", file: "/certificates/DBF-2024.pdf" },
    { year: "DBF 2025", file: "/certificates/DBF-2025.pdf" },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="space-y-12">
        <header className="mb-12">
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
            <Button
              variant="outline"
              className={proofClass}
              onClick={() => setDbfOpen(!dbfOpen)}
            >
              <Folder className="h-4 w-4 mr-2" />
              View Projects
              {dbfOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
            </Button>
            <Button asChild variant="ghost">
              <a href="https://www.aiaa.org/dbf" target="_blank" rel="noopener noreferrer">
                AIAA Design / Build / Fly <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>

          {/* DBF 3 বছরের সাব-ফোল্ডার */}
          {dbfOpen && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3 rounded-lg border border-border/50 bg-background/50 p-4">
              {dbfYears.map((item) => (
                <a
                  key={item.year}
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-md border border-border p-3 text-sm font-medium transition-colors hover:bg-primary/10 hover:border-primary/50"
                >
                  <Folder className="h-5 w-5 text-primary shrink-0" />
                  <span>{item.year}</span>
                </a>
              ))}
            </div>
          )}
        </section>

        <section id="milestone-internships" className={blockClass} aria-labelledby="internships-heading">
          <h3 id="internships-heading" className="mb-6 font-display text-2xl font-semibold text-foreground">2 Aviation Industry Internships</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {internships.map(({ title, role, icon: Icon, description, url }) => {
              const isOpen = openInternship === title;
              return (
                <article key={title} className={cardClass}>
                  <Icon className="mb-4 h-6 w-6 text-primary" />
                  <h4 className="font-display text-lg font-semibold text-foreground">{title}</h4>
                  <p className="mt-2 text-sm text-primary">{role}</p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">1 Month</p>
                  <p className="mb-6 mt-4 text-sm leading-6 text-muted-foreground">{description}</p>

                  <div className="flex flex-wrap gap-2">
                    <Button asChild variant="outline" className={proofClass}>
                      <a href={url} target="_blank" rel="noopener noreferrer">
                        Visit Organization <ExternalLink className="h-4 w-4 ml-2" />
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className={proofClass}
                      onClick={() => setOpenInternship(isOpen ? null : title)}
                    >
                      <Folder className="h-4 w-4 mr-2" />
                      View Project
                      {isOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
                    </Button>
                  </div>

                  {/* সার্টিফিকেট ও ছবির সাব-ফোল্ডার */}
                  {isOpen && (
                    <div className="mt-4 flex flex-col gap-2 rounded-lg border border-border/50 bg-background/50 p-3">
                      <a
                        href="/certificates/aviation-certificate.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-md border border-border p-2.5 text-sm transition-colors hover:bg-primary/10 hover:border-primary/50"
                      >
                        <FileDown className="h-4 w-4 text-primary" />
                        <span>Certificate (PDF)</span>
                      </a>
                      <a
                        href="/images/aviation-photos/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-md border border-border p-2.5 text-sm transition-colors hover:bg-primary/10 hover:border-primary/50"
                      >
                        <ImageIcon className="h-4 w-4 text-primary" />
                        <span>Photos / Gallery</span>
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
