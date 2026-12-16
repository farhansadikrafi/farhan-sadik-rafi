import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Plane,
  Satellite,
  ExternalLink,
  FileText,
  Award,
  Folder,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const blockClass = "rounded-xl border bg-card p-6 shadow-sm";
const cardClass = "flex flex-col justify-between rounded-xl border bg-card p-6 shadow-sm";
const proofClass = "font-medium";
const linkRowClass =
  "flex items-center gap-2 rounded-md border border-border p-2.5 text-sm transition-colors hover:bg-primary/10 hover:border-primary/50";

/* =====================================================================
   এখানে শুধু ফাইলের নাম বসান। ফাঁকা ("" বা []) থাকলে সাইটে
   "will be added soon" দেখাবে, কোনো ভাঙা লিংক বা এরর আসবে না।
   ফাইলগুলো রাখবেন প্রজেক্টের `public` ফোল্ডারে।
   উদাহরণ: public/dbf/2024/design-report.pdf  ->  "/dbf/2024/design-report.pdf"
   ===================================================================== */

type DbfProject = {
  year: string;
  summary: string;
  report: string; // ডিজাইন রিপোর্ট PDF
  photos: string[]; // কাজের ছবি
};

const dbfProjects: DbfProject[] = [
  { year: "2022", summary: "", report: "", photos: [] },
  { year: "2024", summary: "", report: "", photos: [] },
  { year: "2025", summary: "", report: "", photos: [] },
];

type DbfCertificate = { year: string; file: string }; // ছবি (.jpg/.png) বা .pdf

const dbfCertificates: DbfCertificate[] = [
  { year: "2022", file: "" },
  { year: "2024", file: "" }, // আপাতত শুধু ২০২৪-এর সার্টিফিকেট আছে
  { year: "2025", file: "" },
];

type Internship = {
  id: string;
  title: string;
  role: string;
  duration: string;
  icon: LucideIcon;
  description: string;
  url: string; // প্রতিষ্ঠানের ওয়েবসাইট
  certificate: string; // সার্টিফিকেটের ছবি বা PDF
  photos: string[]; // ইন্টার্নশিপের ছবি
};

const internships: Internship[] = [
  {
    id: "us-bangla",
    title: "US-Bangla Airlines",
    role: "Maintenance Intern",
    duration: "1 Month",
    icon: Plane,
    description:
      "Hands-on exposure to aircraft maintenance procedures and airline engineering operations.",
    url: "https://www.usbair.com",
    certificate: "",
    photos: [],
  },
  {
    id: "bscl",
    title: "Bangladesh Satellite Company Ltd. (BSCL)",
    role: "Engineering Intern · Certificate Obtained",
    duration: "1 Month",
    icon: Satellite,
    description:
      "Gained experience in satellite ground station operations and infrastructure.",
    url: "https://bsccl.gov.bd",
    certificate: "",
    photos: [],
  },
];

/* ------------------------- ছোট সহায়ক কম্পোনেন্ট ------------------------- */

const isPdf = (path: string) => path.toLowerCase().endsWith(".pdf");

function Soon({ text }: { text: string }) {
  return (
    <p className="rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground">
      {text}
    </p>
  );
}

function AssetLink({ href, label, icon: Icon }: { href: string; label: string; icon: LucideIcon }) {
  if (!href) return <Soon text={`${label} — will be added soon`} />;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkRowClass}>
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <span>{label}</span>
    </a>
  );
}

function Photos({ files, label }: { files: string[]; label: string }) {
  if (files.length === 0) return <Soon text="Photos will be added soon" />;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {files.map((file, index) => (
        <a key={file} href={file} target="_blank" rel="noopener noreferrer">
          <img
            src={file}
            alt={`${label} photo ${index + 1}`}
            loading="lazy"
            className="aspect-video w-full rounded-md border border-border object-cover"
          />
        </a>
      ))}
    </div>
  );
}

function CertificateView({ file, label }: { file: string; label: string }) {
  if (!file) return <Soon text={`${label} — will be added soon`} />;
  if (isPdf(file)) return <AssetLink href={file} label={`${label} (PDF)`} icon={FileText} />;
  return (
    <a href={file} target="_blank" rel="noopener noreferrer">
      <img
        src={file}
        alt={label}
        loading="lazy"
        className="w-full rounded-md border border-border object-contain"
      />
    </a>
  );
}

/* ------------------------------ মূল কম্পোনেন্ট ------------------------------ */

export default function Milestones() {
  const [dbfPanel, setDbfPanel] = useState<"projects" | "certificates" | null>(null);
  const [openProof, setOpenProof] = useState<string | null>(null);

  const toggleDbf = (panel: "projects" | "certificates") =>
    setDbfPanel(dbfPanel === panel ? null : panel);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-12">
        <header className="mb-12">
          <h2 className="font-display text-4xl font-semibold text-foreground lg:text-5xl">
            Professional Milestones
          </h2>
        </header>

        {/* ------------------------------ DBF ------------------------------ */}
        <section id="milestone-dbf" className={blockClass} aria-labelledby="dbf-heading">
          <div className="mb-6 flex items-center gap-3">
            <Plane className="h-6 w-6 shrink-0 text-primary" />
            <h3 id="dbf-heading" className="font-display text-2xl font-semibold text-foreground">
              AIAA DBF International Competition
            </h3>
          </div>
          <p className="font-mono text-sm text-primary">3-Year Tenure · UAV Lead</p>
          <p className="mt-3 text-sm text-muted-foreground">
            AIAA — American Institute of Aeronautics &amp; Astronautics
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
            Represented MIST internationally in design, build, and flight performance of competition UAVs.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="outline"
              className={proofClass}
              aria-expanded={dbfPanel === "projects"}
              onClick={() => toggleDbf("projects")}
            >
              <Folder className="mr-2 h-4 w-4" />
              View My DBF Projects
              {dbfPanel === "projects" ? (
                <ChevronUp className="ml-2 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              className={proofClass}
              aria-expanded={dbfPanel === "certificates"}
              onClick={() => toggleDbf("certificates")}
            >
              <Award className="mr-2 h-4 w-4" />
              View My DBF Certificate
              {dbfPanel === "certificates" ? (
                <ChevronUp className="ml-2 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4" />
              )}
            </Button>
            <Button asChild variant="ghost">
              <a href="https://www.aiaa.org/dbf" target="_blank" rel="noopener noreferrer">
                AIAA Design / Build / Fly <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* DBF প্রজেক্ট: ২০২২, ২০২৪, ২০২৫ আলাদা সেকশন */}
          {dbfPanel === "projects" && (
            <div className="mt-6 space-y-6 rounded-lg border border-border/50 bg-background/50 p-4">
              {dbfProjects.map((project) => (
                <div key={project.year} className="space-y-3">
                  <h4 className="font-display text-lg font-semibold text-foreground">
                    DBF {project.year}
                  </h4>
                  {project.summary ? (
                    <p className="text-sm leading-6 text-muted-foreground">{project.summary}</p>
                  ) : null}
                  <AssetLink
                    href={project.report}
                    label={`DBF ${project.year} Design Report`}
                    icon={FileText}
                  />
                  <Photos files={project.photos} label={`DBF ${project.year}`} />
                </div>
              ))}
            </div>
          )}

          {/* DBF সার্টিফিকেট: আলাদা প্যানেল */}
          {dbfPanel === "certificates" && (
            <div className="mt-6 grid gap-4 rounded-lg border border-border/50 bg-background/50 p-4 sm:grid-cols-3">
              {dbfCertificates.map((cert) => (
                <div key={cert.year} className="space-y-2">
                  <h4 className="font-display text-base font-semibold text-foreground">
                    DBF {cert.year}
                  </h4>
                  <CertificateView file={cert.file} label={`DBF ${cert.year} Certificate`} />
                </div>
              ))}
            </div>
          )}
        </section>

        {/* -------------------------- ইন্টার্নশিপ -------------------------- */}
        <section id="milestone-internships" className={blockClass} aria-labelledby="internships-heading">
          <h3
            id="internships-heading"
            className="mb-6 font-display text-2xl font-semibold text-foreground"
          >
            2 Aviation Industry Internships
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {internships.map((item) => {
              const Icon = item.icon;
              const isOpen = openProof === item.id;
              return (
                <article key={item.id} className={cardClass}>
                  <div>
                    <Icon className="mb-4 h-6 w-6 text-primary" />
                    <h4 className="font-display text-lg font-semibold text-foreground">{item.title}</h4>
                    <p className="mt-2 text-sm text-primary">{item.role}</p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">{item.duration}</p>
                    <p className="mb-6 mt-4 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Button asChild variant="outline" className={proofClass}>
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          Visit Organization <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        className={proofClass}
                        aria-expanded={isOpen}
                        onClick={() => setOpenProof(isOpen ? null : item.id)}
                      >
                        <Folder className="mr-2 h-4 w-4" />
                        View My Proof
                        {isOpen ? (
                          <ChevronUp className="ml-2 h-4 w-4" />
                        ) : (
                          <ChevronDown className="ml-2 h-4 w-4" />
                        )}
                      </Button>
                    </div>

                    {isOpen && (
                      <div className="mt-4 space-y-4 rounded-lg border border-border/50 bg-background/50 p-3">
                        <div className="space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <Award className="h-4 w-4 text-primary" /> Certificate
                          </p>
                          <CertificateView file={item.certificate} label={`${item.title} Certificate`} />
                        </div>
                        <div className="space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <ImageIcon className="h-4 w-4 text-primary" /> Experience Photos
                          </p>
                          <Photos files={item.photos} label={item.title} />
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}