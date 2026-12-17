import { useEffect, useState } from "react";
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

import dbf2022Report from "@/assets/2022 DBF MIST DESIGN REPORT.pdf";
import dbf2022Additional from "@/assets/2022 DBF-PDF.pdf";
import dbf2024Report from "@/assets/2024 DBF MIST DESIGN REPORT.pdf";
import dbf2025Planning from "@/assets/planning DBF 2025.pdf";

import dbf2022Assembly from "@/assets/assembly plane dbf 2022.jpg";
import dbf2022WorkTime from "@/assets/dbf 2022 work time.jpg";
import dbf2022WorkingTime from "@/assets/working time 2022 dbf.jpeg";

import dbf2024Tail from "@/assets/Conventional Tail Assembly.jpg";

import dbf2025AllAssembly from "@/assets/all assembly dbf 2025.jpg";
import dbf2025Plane from "@/assets/dbf plane 2025.jpg";
import dbf2025Team from "@/assets/dbf team 2025.jpg";
import dbf2025Position from "@/assets/position overall DBF 2025.jpg";
import dbf2025Glider from "@/assets/DBF 25 Air Launched Glider Prototype.jpg";
import dbf2025FlyTest from "@/assets/fly test dbf 2025.mp4";

const blockClass = "rounded-xl border bg-card p-6 shadow-sm";
const cardClass = "flex flex-col justify-between rounded-xl border bg-card p-6 shadow-sm";
const proofClass = "font-medium";
const linkRowClass =
  "flex items-center gap-2 rounded-md border border-border p-2.5 text-sm transition-colors hover:bg-primary/10 hover:border-primary/50";

/* =====================================================================
   ফাইলগুলো src/assets ফোল্ডারে রাখুন, উপরে import করুন, তারপর এখানে বসান।
   ফাঁকা ("" বা []) থাকলে সাইটে "will be added soon" দেখাবে,
   কোনো ভাঙা লিংক বা এরর আসবে না।

   সরাসরি লিংকের ঠিকানা (ডোমেইনের পরে):
   #milestone-dbf  -> তিন বছরের DBF প্রজেক্ট একসাথে (সিভির জন্য)
   #dbf-2022, #dbf-2024, #dbf-2025  -> নির্দিষ্ট বছর
   #dbf-certificates  -> DBF সার্টিফিকেট
   #internship-us-bangla, #internship-bscl  -> নির্দিষ্ট ইন্টার্নশিপ
   ===================================================================== */

type Media = { src: string; caption: string };
type DocFile = { label: string; file: string };

type DbfProject = {
  year: string;
  summary: string;
  report: string; // ডিজাইন রিপোর্ট PDF
  documents: DocFile[]; // অতিরিক্ত PDF
  photos: Media[]; // কাজের ছবি
  videos: Media[]; // ভিডিও
};

const dbfProjects: DbfProject[] = [
  {
    year: "2022",
    summary:
      "First year of the DBF journey with MIST. Covers the design report, aircraft assembly, and the build-phase working sessions of the 2022 competition aircraft.",
    report: dbf2022Report,
    documents: [{ label: "DBF 2022 Additional PDF", file: dbf2022Additional }],
    photos: [
      { src: dbf2022Assembly, caption: "Aircraft assembly during the DBF 2022 build." },
      { src: dbf2022WorkTime, caption: "Team at work during the DBF 2022 build phase." },
      { src: dbf2022WorkingTime, caption: "Working session during DBF 2022 preparation." },
    ],
    videos: [],
  },
  {
    year: "2024",
    summary:
      "DBF 2024 design report and build documentation, including the conventional tail assembly of the competition aircraft.",
    report: dbf2024Report,
    documents: [],
    photos: [
      { src: dbf2024Tail, caption: "Conventional tail assembly of the DBF 2024 aircraft." },
    ],
    videos: [],
  },
  {
    year: "2025",
    summary:
      "DBF 2025 campaign documentation: mission planning, the air-launched glider prototype, complete aircraft assembly, flight testing, team, and overall competition position.",
    report: "", // ২০২৫-এর ডিজাইন রিপোর্ট পেলে এখানে বসান
    documents: [{ label: "DBF 2025 Planning Document", file: dbf2025Planning }],
    photos: [
      { src: dbf2025AllAssembly, caption: "Complete assembly of the DBF 2025 aircraft." },
      { src: dbf2025Plane, caption: "The DBF 2025 competition aircraft." },
      { src: dbf2025Team, caption: "The DBF 2025 team." },
      { src: dbf2025Position, caption: "Overall position results at DBF 2025." },
      { src: dbf2025Glider, caption: "Air-launched glider prototype developed for DBF 2025." },
    ],
    videos: [{ src: dbf2025FlyTest, caption: "Flight test, DBF 2025." }],
  },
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
  photos: Media[]; // ইন্টার্নশিপের ছবি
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

/* ------------------------- সরাসরি লিংক (URL হ্যাশ) ------------------------- */

type HashTarget =
  | { panel: "projects" | "certificates" }
  | { proof: string }
  | { scrollOnly: true };

function resolveHash(id: string): HashTarget | null {
  if (id === "milestone-dbf" || dbfProjects.some((p) => `dbf-${p.year}` === id)) {
    return { panel: "projects" };
  }
  if (id === "dbf-certificates") return { panel: "certificates" };
  const item = internships.find((i) => `internship-${i.id}` === id);
  if (item) return { proof: item.id };
  if (id === "milestone-internships") return { scrollOnly: true };
  return null;
}

function readHash(): string {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

// ঠিকানার হ্যাশ বদলায়, কিন্তু পেজ লাফায় না আর ইতিহাসে বাড়তি এন্ট্রি হয় না
function writeHash(id: string) {
  const base = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(window.history.state, "", `${base}#${id}`);
}

// শুধু এই সেকশনের নিজের হ্যাশ হলে মুছে ফেলে, অন্য হ্যাশে হাত দেয় না
function clearOwnHash() {
  const id = readHash();
  if (!id || !resolveHash(id)) return;
  const base = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(window.history.state, "", base);
}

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

function Photos({ items, label }: { items: Media[]; label: string }) {
  if (items.length === 0) return <Soon text="Photos will be added soon" />;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {items.map((item, index) => (
        <figure key={item.src} className="space-y-1.5">
          <a href={item.src} target="_blank" rel="noopener noreferrer">
            <img
              src={item.src}
              alt={item.caption || `${label} photo ${index + 1}`}
              loading="lazy"
              className="aspect-video w-full rounded-md border border-border object-cover"
            />
          </a>
          {item.caption ? (
            <figcaption className="text-xs leading-5 text-muted-foreground">
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

function Videos({ items }: { items: Media[] }) {
  if (items.length === 0) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <figure key={item.src} className="space-y-1.5">
          <video
            src={item.src}
            controls
            preload="metadata"
            aria-label={item.caption}
            className="aspect-video w-full rounded-md border border-border bg-black"
          />
          {item.caption ? (
            <figcaption className="text-xs leading-5 text-muted-foreground">
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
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

export function MilestonesSection() {
  const [dbfPanel, setDbfPanel] = useState<"projects" | "certificates" | null>(null);
  const [openProof, setOpenProof] = useState<string | null>(null);

  // লিংক খুললে বা ব্যাক/ফরওয়ার্ড চাপলে ঠিক অংশটা খুলে সেখানে স্ক্রল করে
  useEffect(() => {
    let timer: number | undefined;

    const applyHash = () => {
      const id = readHash();
      const target = id ? resolveHash(id) : null;
      if (!id || !target) return;

      if ("panel" in target) setDbfPanel(target.panel);
      else if ("proof" in target) setOpenProof(target.proof);

      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    window.addEventListener("popstate", applyHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyHash);
      window.removeEventListener("popstate", applyHash);
    };
  }, []);

  const toggleDbf = (panel: "projects" | "certificates") => {
    if (dbfPanel === panel) {
      setDbfPanel(null);
      clearOwnHash();
    } else {
      setDbfPanel(panel);
      writeHash(panel === "projects" ? "milestone-dbf" : "dbf-certificates");
    }
  };

  const toggleProof = (id: string) => {
    if (openProof === id) {
      setOpenProof(null);
      clearOwnHash();
    } else {
      setOpenProof(id);
      writeHash(`internship-${id}`);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-12">
        <header className="mb-12">
          <h2 className="font-display text-4xl font-semibold text-foreground lg:text-5xl">
            Professional Milestones
          </h2>
        </header>

        {/* ------------------------------ DBF ------------------------------ */}
        <section
          id="milestone-dbf"
          className={`${blockClass} scroll-mt-24`}
          aria-labelledby="dbf-heading"
        >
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

          {/* DBF প্রজেক্ট: ২০২২, ২০২৪, ২০২৫ আলাদা সেকশন, প্রতিটার নিজস্ব লিংক */}
          {dbfPanel === "projects" && (
            <div className="mt-6 space-y-6 rounded-lg border border-border/50 bg-background/50 p-4">
              {dbfProjects.map((project) => (
                <div
                  key={project.year}
                  id={`dbf-${project.year}`}
                  className="scroll-mt-24 space-y-3"
                >
                  <h4 className="font-display text-lg font-semibold text-foreground">
                    <a href={`#dbf-${project.year}`} className="transition-colors hover:text-primary">
                      DBF {project.year}
                    </a>
                  </h4>
                  {project.summary ? (
                    <p className="text-sm leading-6 text-muted-foreground">{project.summary}</p>
                  ) : null}
                  <AssetLink
                    href={project.report}
                    label={`DBF ${project.year} Design Report`}
                    icon={FileText}
                  />
                  {project.documents.map((doc) => (
                    <AssetLink key={doc.file} href={doc.file} label={doc.label} icon={FileText} />
                  ))}
                  <Photos items={project.photos} label={`DBF ${project.year}`} />
                  <Videos items={project.videos} />
                </div>
              ))}
            </div>
          )}

          {/* DBF সার্টিফিকেট: আলাদা প্যানেল */}
          {dbfPanel === "certificates" && (
            <div
              id="dbf-certificates"
              className="mt-6 grid scroll-mt-24 gap-4 rounded-lg border border-border/50 bg-background/50 p-4 sm:grid-cols-3"
            >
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
        <section
          id="milestone-internships"
          className={`${blockClass} scroll-mt-24`}
          aria-labelledby="internships-heading"
        >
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
                <article
                  key={item.id}
                  id={`internship-${item.id}`}
                  className={`${cardClass} scroll-mt-24`}
                >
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
                        onClick={() => toggleProof(item.id)}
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
                          <Photos items={item.photos} label={item.title} />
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