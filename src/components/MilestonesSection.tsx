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
  Video,
  ChevronDown,
  ChevronUp,
  Link2,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import dbf2022Report from "@/assets/dbf-2022-design-report.pdf";
import dbf2022Additional from "@/assets/dbf-2022-additional.pdf";
import dbf2024Report from "@/assets/dbf-2024-design-report.pdf";
import dbf2025Planning from "@/assets/dbf-2025-planning.pdf";
import dbf2024CertificatePdf from "@/assets/dbf-2024-certificate.pdf";

import dbf2022Assembly from "@/assets/dbf-2022-assembly.jpg";
import dbf2022WorkTime from "@/assets/dbf-2022-work-time.jpg";
import dbf2022WorkingTime from "@/assets/dbf-2022-working-time.jpeg";
import dbf2022PrototypeStructure from "@/assets/dbf-2022-prototype-structure.jpg";
import dbf2022FirstTesting from "@/assets/dbf-2022-first-testing.jpg";
import dbf2022TestingPlane from "@/assets/dbf-2022-testing-plane.jpg";
import dbf2022WingMaking from "@/assets/twin_boom_rc_aircraft_wing_making_aiaa_2022_dbf_lab_workbench.jpeg";
import dbf2022FinalAircraft from "@/assets/final_twin_boom_rc_aircraft_red_fuselage_radiolink_controller_aiaa_2022_dbf_mist_corridor.jpeg";

import dbf2024Tail from "@/assets/dbf-2024-tail-assembly.jpg";
import dbf2024CadBox from "@/assets/cad_model_disassembled_rc_aircraft_transport_box_sizing_layout_aiaa_2024_dbf.webp";
import dbf2024SolidworksCad from "@/assets/solidworks_cad_final_rc_aircraft_assembly_fuselage_tail_boom_aiaa_2024_dbf_team_contribution.webp";
import dbf2024FinalAircraft from "@/assets/real_final_rc_aircraft_blue_wing_carbon_fuselage_transmitter_aiaa_2024_dbf_tarmac.jpeg";
import dbf2024Group from "@/assets/group_photo_aiaa_2024_dbf_team_two_faculty_members_rc_aircraft_mist_campus_steps.jpeg";
import dbf2024LaserCutting from "@/assets/laser_cutting_wooden_sheet_airfoil_wing_aiaa_2024_dbf_cnc_machine.mp4";
import dbf2024Certificate from "@/assets/framed_certificate_aiaa_2024_dbf_mist_team_members_farhan_sadik_rafi_department_wall.jpeg";
import dbf2025Report from "../assets/2025_dbf_report.pdf";
import aiaaCertificate from "@/assets/aiaa_certificate.jpeg";

import dbf2025AllAssembly from "@/assets/dbf-2025-all-assembly.jpg";
import dbf2025Plane from "@/assets/dbf-2025-plane.jpg";
import dbf2025Team from "@/assets/dbf-2025-team.jpg";
import dbf2025Position from "@/assets/dbf-2025-position.jpg";
import dbf2025Glider from "@/assets/dbf-2025-glider.jpg";
import dbf2025FlyTest from "@/assets/dbf-2025-fly-test.mp4";
import bsclCeoBriefing from "@/assets/bscl-ceo-briefing.jpeg";
import bsclReport from "@/assets/bscl-report.pdf";
import bsclCertificate from "@/assets/bscl-btcl-certificate.jpeg";
import bsclPresentation from "@/assets/bscl-final-presentation.mp4";
import bsclStation from "@/assets/bscl-gazipur-station.jpg";
import bsclGroup from "@/assets/bscl-gazipur-group.jpg";

/**
 * Safe asset loader for the US-Bangla files.
 * Uses a relative glob and tolerant filename matching, so it works in both
 * Vercel and Lovable builds. If a file is missing, the page shows a
 * "will be added soon" placeholder instead of breaking.
 */
const localAssets = import.meta.glob("../assets/*.{jpg,jpeg,png,webp,mp4,pdf,JPG,JPEG,PNG,WEBP,MP4,PDF}", {
  eager: true,
}) as Record<string, string | { default: string }>;

// Matches names ignoring case, spaces, dashes, underscores and the extension.
const normalizeName = (name: string) =>
  name.toLowerCase().replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/g, "");

const assetIndex: Record<string, string> = {};
for (const [path, mod] of Object.entries(localAssets)) {
  const base = path.split("/").pop() ?? path;
  const url = typeof mod === "string" ? mod : mod?.default ?? "";
  if (url) assetIndex[normalizeName(base)] = url;
}

function asset(fileName: string): string {
  const url = assetIndex[normalizeName(fileName)] ?? "";
  if (!url && import.meta.env.DEV) {
    console.warn(`[MilestonesSection] File not found in src/assets: "${fileName}"`);
  }
  return url;
}

// Exact file names inside src/assets. If you rename a file, change it here only.
const usBanglaFiles = {
  certificate: "us-bangla-certificate.jpeg",
  airportPass:
    "for internship airport pass all of aircraft carrier and ranway it means overall airport for 1 month.jpg",
  firstDay: "1st day of intership in airport.jpg",
  boeingEngine: "boing 787 aircraft engine front side and me.jpg",
  ndtTesting: "ndt testing time.jpg",
  testing: "testing time but i dont know test name.jpg",
  videoMaintenanceTest: "aircraft maitainance test going time.mp4",
  videoRunway: "aircraft_maintance see going time in airport run way.mp4",
  videoGroundCrew: "Biman_Dash8-Q400_Maintenance_Ground_Crew.mp4",
  videoPropeller: "Biman_Dash8-Q400_Propeller_Spin.mp4",
};

const blockClass = "rounded-xl border bg-card p-6 shadow-sm transition-all duration-300";
const rowClass =
  "rounded-xl border bg-card/70 p-6 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md";
const proofClass = "font-medium transition-transform duration-200 hover:scale-[1.02]";
const linkRowClass =
  "flex items-center gap-2 rounded-md border border-border p-2.5 text-sm transition-all duration-200 hover:scale-[1.01] hover:bg-primary/10 hover:border-primary/50 hover:shadow-sm";
const popOutClass =
  "group relative z-0 transition-all duration-300 ease-out hover:z-50 hover:scale-[1.35] hover:-translate-y-2";
const popOutVideoClass =
  "group relative z-0 transition-all duration-300 ease-out hover:z-50 hover:scale-[1.25] hover:-translate-y-2";
const certBoxWidth = "w-full max-w-[210px] shrink-0 lg:w-52";

type Media = { src: string; caption: string };
type DocFile = { label: string; file: string };

const hasMedia = (items?: Media[]) => !!items && items.some((item) => item.src);

type DbfProject = {
  year: string;
  summary: string;
  report: string;
  documents: DocFile[];
  photos: Media[];
  videos: Media[];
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
      {
        src: dbf2022WingMaking,
        caption: "Wing making for the twin-boom RC aircraft at a lab workbench, DBF 2022.",
      },
      { src: dbf2022PrototypeStructure, caption: "Prototype structure of the DBF 2022 aircraft." },
      { src: dbf2022FirstTesting, caption: "First testing session of the DBF 2022 aircraft." },
      { src: dbf2022TestingPlane, caption: "Testing the DBF 2022 aircraft." },
      {
        src: dbf2022FinalAircraft,
        caption:
          "Final twin-boom RC aircraft with red fuselage and Radiolink controller in a MIST corridor, DBF 2022.",
      },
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
      {
        src: dbf2024CadBox,
        caption:
          "CAD model of the disassembled RC aircraft with the transport box sizing layout, DBF 2024.",
      },
      {
        src: dbf2024SolidworksCad,
        caption:
          "SolidWorks CAD of the final RC aircraft assembly with fuselage and tail boom, a DBF 2024 team contribution.",
      },
      { src: dbf2024Tail, caption: "Conventional tail assembly of the DBF 2024 aircraft." },
      {
        src: dbf2024FinalAircraft,
        caption:
          "Final RC aircraft with blue wing, carbon fuselage and transmitter on the tarmac, DBF 2024.",
      },
      {
        src: dbf2024Group,
        caption:
          "DBF 2024 team group photo with two faculty members and the RC aircraft on the MIST campus steps.",
      },
    ],
    videos: [
      {
        src: dbf2024LaserCutting,
        caption: "Laser cutting of a wooden sheet for the airfoil wing on a CNC machine, DBF 2024.",
      },
    ],
  },
  {
    year: "2025",
    summary:
      "DBF 2025 campaign documentation: mission planning, the air-launched glider prototype, complete aircraft assembly, flight testing, team, and overall competition position.",
    report: dbf2025Report,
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

type DbfCertificate = {
  year: string;
  file: string;
  pdf?: string;
  caption?: string;
  note?: string;
};

const dbfCertificates: DbfCertificate[] = [
  {
    year: "2022",
    file: "",
    note: "Selected for Finals. Unable to travel to US due to visa processing delays; participation confirmed by department.",
  },
  {
    year: "2024",
    file: dbf2024Certificate,
    pdf: dbf2024CertificatePdf,
    caption: "Framed copy displayed on the department wall.",
  },
  {
    year: "2025",
    file: "",
    note: "Certificate Pending (Post-Competition Issuance)",
  },
];

type FeaturedPhotoData = { src: string; title: string; caption: string };

type Internship = {
  id: string;
  title: string;
  role: string;
  duration: string;
  icon: LucideIcon;
  description: string;
  url: string;
  certificate: string;
  photos: Media[];
  certificateCaption?: string;
  featuredPhoto?: FeaturedPhotoData;
  documents?: DocFile[];
  documentsLabel?: string;
  documentNote?: string;
  videos?: Media[];
  videosLabel?: string;
};

const internships: Internship[] = [
  {
    id: "us-bangla",
    title: "US-Bangla Airlines",
    role: "Maintenance Intern",
    duration: "1 Month",
    icon: Plane,
    description:
      "Hands-on exposure to aircraft maintenance procedures and airline engineering operations. Gained practical exposure in airport operations, including hangar maintenance protocols, line servicing, and Non-Destructive Testing (NDT) procedures used to ensure airworthiness.",
    url: "https://www.usbair.com",
    certificate: asset(usBanglaFiles.certificate),
    featuredPhoto: {
      src: asset(usBanglaFiles.airportPass),
      title: "Airport Pass",
      caption:
        "One-month airport pass giving access to the aircraft apron and runway area, covering the whole airport operations environment during the internship.",
    },
    photos: [
      { src: asset(usBanglaFiles.firstDay), caption: "First day of the internship at the airport." },
      { src: asset(usBanglaFiles.boeingEngine), caption: "In front of a Boeing 787 engine." },
      {
        src: asset(usBanglaFiles.ndtTesting),
        caption: "Non-Destructive Testing (NDT) session during the internship.",
      },
      {
        src: asset(usBanglaFiles.testing),
        caption: "Component testing session during the internship.",
      },
    ],
    videosLabel: "Videos",
    videos: [
      {
        src: asset(usBanglaFiles.videoMaintenanceTest),
        caption: "Aircraft maintenance testing in progress during the internship.",
      },
      {
        src: asset(usBanglaFiles.videoRunway),
        caption: "Aircraft maintenance activity observed at the airport runway area.",
      },
      {
        src: asset(usBanglaFiles.videoGroundCrew),
        caption: "Dash 8-Q400 maintenance work by the ground crew.",
      },
      {
        src: asset(usBanglaFiles.videoPropeller),
        caption: "Dash 8-Q400 propeller spinning.",
      },
    ],
  },
  {
    id: "bscl",
    title: "Bangladesh Satellite Company Ltd. (BSCL)",
    role: "Engineering Intern · Certificate Obtained",
    duration: "1 Month",
    icon: Satellite,
    description:
      "Gained experience in satellite ground station operations and infrastructure.",
    url: "https://bscl.gov.bd/",
    certificate: bsclCertificate,
    certificateCaption:
      "Internship certificate issued by the CEO of BSCL and BTCL, two leading national companies of Bangladesh.",
    photos: [
      {
        src: bsclCeoBriefing,
        caption: "BSCL CEO briefing the interns in a meeting room about ongoing work.",
      },
      {
        src: bsclStation,
        caption: "At the Gazipur ground station with the satellite dish in the background.",
      },
      {
        src: bsclGroup,
        caption: "The intern team together at the Gazipur ground station.",
      },
    ],
    documentsLabel: "Final Report",
    documents: [
      {
        label: "BSCL Final Internship Report",
        file: bsclReport,
      },
    ],
    documentNote:
      "My own final report: honest observations on planning gaps and server issues, worth reading for a practical view of operations.",
    videosLabel: "Final Presentation",
    videos: [
      {
        src: bsclPresentation,
        caption:
          "Final internship presentation I prepared, delivered before BSCL, BTCL and ministry officials.",
      },
    ],
  },
];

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

function writeHash(id: string) {
  const base = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(window.history.state, "", `${base}#${id}`);
}

function clearOwnHash() {
  const id = readHash();
  if (!id || !resolveHash(id)) return;
  const base = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(window.history.state, "", base);
}

const isPdf = (path: string) => path.toLowerCase().endsWith(".pdf");

function CopyLinkButton({ hashId, label = "Link" }: { hashId: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#${hashId}`;
    navigator.clipboard.writeText(url);
    writeHash(hashId);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy direct link (#${hashId}) for CV or portfolio`}
      className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs font-mono text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Link2 className="h-3.5 w-3.5" />}
      <span>{copied ? "Copied!" : label}</span>
    </button>
  );
}

function Soon({ text }: { text: string }) {
  return (
    <p className="rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground">
      {text}
    </p>
  );
}

function AssetLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  if (!href) return <Soon text={`${label} — will be added soon`} />;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkRowClass}>
      <Icon className="h-4 w-4 shrink-0 text-primary" />
      <span>{label}</span>
    </a>
  );
}

function Photos({ items, label }: { items: Media[]; label: string }) {
  const valid = items.filter((item) => item.src);
  if (valid.length === 0) return <Soon text="Photos will be added soon" />;
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {valid.map((item, index) => (
        <figure key={item.src} className={`${popOutClass} space-y-1.5`}>
          <a
            href={item.src}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-md border border-border bg-card shadow-sm transition-shadow duration-300 group-hover:border-primary/60 group-hover:shadow-2xl"
          >
            <img
              src={item.src}
              alt={item.caption || `${label} photo ${index + 1}`}
              loading="lazy"
              className="aspect-video w-full rounded-md object-cover"
            />
          </a>
          {item.caption ? (
            <figcaption className="rounded bg-background/95 px-1.5 py-1 text-xs leading-5 text-muted-foreground shadow-sm border border-border/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}

function Videos({ items }: { items: Media[] }) {
  const valid = items.filter((item) => item.src);
  if (valid.length === 0) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {valid.map((item) => (
        <figure key={item.src} className={`${popOutVideoClass} space-y-1.5`}>
          <video
            src={item.src}
            controls
            preload="metadata"
            aria-label={item.caption}
            className="aspect-video w-full rounded-md border border-border bg-black shadow-sm transition-shadow duration-300 group-hover:border-primary/60 group-hover:shadow-2xl"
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

function PassBox({ src, title, caption }: FeaturedPhotoData) {
  if (!src) {
    return (
      <div className={certBoxWidth}>
        <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 p-3 text-center">
          <Award className="h-6 w-6 text-muted-foreground" />
          <p className="text-xs leading-5 text-muted-foreground">{title} — will be added soon</p>
        </div>
      </div>
    );
  }
  return (
    <div className={`${certBoxWidth} space-y-2`}>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className={`${popOutClass} block rounded-xl border border-border bg-card p-2.5 shadow-sm hover:border-primary/60 hover:shadow-2xl`}
        title={`Click to open ${title}`}
      >
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted/40">
          <img
            src={src}
            alt={`${title}: ${caption}`}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
        <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] font-medium text-muted-foreground group-hover:text-primary">
          <Award className="h-3 w-3 shrink-0" />
          <span>{title}</span>
        </p>
      </a>
      <p className="text-[11px] leading-4 text-muted-foreground">{caption}</p>
    </div>
  );
}

function CertificateView({
  file,
  pdf,
  caption,
  label,
  note,
}: {
  file: string;
  pdf?: string;
  caption?: string;
  label: string;
  note?: string;
}) {
  if (!file) {
    return (
      <div className="rounded-md border border-dashed border-border p-3 text-sm text-muted-foreground">
        <p className="font-medium text-amber-600 dark:text-amber-400">
          {note || `${label} — will be added soon`}
        </p>
      </div>
    );
  }
  if (isPdf(file)) return <AssetLink href={file} label={`${label} (PDF)`} icon={FileText} />;
  return (
    <div className="space-y-2">
      <figure className={`${popOutClass} space-y-1.5`}>
        <a
          href={file}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-md border border-border bg-card shadow-sm transition-shadow duration-300 group-hover:border-primary/60 group-hover:shadow-2xl"
        >
          <img
            src={file}
            alt={caption || label}
            loading="lazy"
            className="max-h-72 w-full rounded-md object-contain"
          />
        </a>
        {caption ? (
          <figcaption className="rounded bg-background/95 px-1.5 py-1 text-xs leading-5 text-muted-foreground shadow-sm border border-border/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {caption}
          </figcaption>
        ) : null}
      </figure>
      {pdf ? <AssetLink href={pdf} label={`${label} (PDF)`} icon={FileText} /> : null}
    </div>
  );
}

function CertificateBox({
  file,
  caption,
  label,
  shortLabel,
}: {
  file: string;
  caption?: string;
  label: string;
  shortLabel: string;
}) {
  if (!file) {
    return (
      <div className={certBoxWidth}>
        <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 p-3 text-center">
          <Award className="h-6 w-6 text-muted-foreground" />
          <p className="text-xs leading-5 text-muted-foreground">
            {label} — will be added soon
          </p>
        </div>
      </div>
    );
  }
  if (isPdf(file)) {
    return (
      <div className={certBoxWidth}>
        <AssetLink href={file} label={`${label} (PDF)`} icon={FileText} />
      </div>
    );
  }
  return (
    <div className={`${certBoxWidth} space-y-2`}>
      <a
        href={file}
        target="_blank"
        rel="noopener noreferrer"
        className={`${popOutClass} block rounded-xl border border-border bg-card p-2.5 shadow-sm hover:border-primary/60 hover:shadow-2xl`}
        title={`Click to open ${label}`}
      >
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted/40">
          <img
            src={file}
            alt={caption || label}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
        <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] font-medium text-muted-foreground group-hover:text-primary">
          <Award className="h-3 w-3 shrink-0" />
          <span>{shortLabel}</span>
        </p>
      </a>
      {caption ? (
        <p className="text-[11px] leading-4 text-muted-foreground">{caption}</p>
      ) : null}
    </div>
  );
}

export function MilestonesSection() {
  const [dbfPanel, setDbfPanel] = useState<"projects" | "certificates" | null>(null);
  const [dbfHover, setDbfHover] = useState<"projects" | "certificates" | null>(null);
  const [openProof, setOpenProof] = useState<string | null>(null);
  const [hoverProof, setHoverProof] = useState<string | null>(null);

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

  const activeDbfPanel = dbfHover ?? dbfPanel;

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
    <section id="milestones" className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-12">
        <header className="mb-12">
          <h2 className="font-display text-4xl font-semibold text-foreground lg:text-5xl">
            Professional Milestones
          </h2>
        </header>

        {/* AIAA DBF SECTION */}
        <section
          id="milestone-dbf"
          className={`${blockClass} scroll-mt-24 overflow-visible`}
          aria-labelledby="dbf-heading"
          onMouseLeave={() => {
            setDbfHover(null);
            setDbfPanel(null);
          }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            {/* Left Info */}
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Plane className="h-6 w-6 shrink-0 text-primary" />
                  <h3 id="dbf-heading" className="font-display text-2xl font-semibold text-foreground">
                    AIAA DBF International Competition
                  </h3>
                </div>
                <CopyLinkButton hashId="milestone-dbf" label="Link" />
              </div>

              <p className="font-mono text-base font-medium text-primary">
                Recruitment Director (2024–2025) · AIAA MIST Student Branch · UAV Lead
              </p>
              <p className="text-sm text-muted-foreground">
                AIAA — American Institute of Aeronautics &amp; Astronautics (Official International Student Branch at MIST)
              </p>
              <p className="text-sm text-muted-foreground">
                AIAA Membership ID: <strong className="font-mono text-foreground">1368430</strong>
              </p>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                My journey started in the Design/Build/Fly (DBF) competition team. Together with my close friends, we took the initiative to communicate, coordinate, and push forward the effort to establish the official international AIAA Student Branch at MIST with full institutional backing. Serving as Recruitment Director (2024–2025), I led talent recruitment and cross-team coordination while representing MIST internationally in the design, build, and flight testing of competition UAVs.
              </p>
            </div>

            {/* Right Square Pop-Out Hover-Zoom Certificate Preview Box */}
            <div className="w-full max-w-[210px] shrink-0 lg:w-52">
              <a
                href={aiaaCertificate}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative z-0 block rounded-xl border border-border bg-card p-2.5 shadow-sm transition-all duration-300 ease-out hover:z-50 hover:scale-[1.4] hover:-translate-y-2 hover:border-primary/60 hover:shadow-2xl"
                title="Click to open Recruitment Director Certificate"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-muted/40">
                  <img
                    src={aiaaCertificate}
                    alt="AIAA Recruitment Director Certificate"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] font-medium text-muted-foreground group-hover:text-primary">
                  <Award className="h-3 w-3 shrink-0" />
                  <span>Recruitment Director Cert</span>
                </p>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              variant="outline"
              className={proofClass}
              aria-expanded={activeDbfPanel === "projects"}
              onMouseEnter={() => setDbfHover("projects")}
              onClick={() => toggleDbf("projects")}
            >
              <Folder className="mr-2 h-4 w-4" />
              View My DBF Projects
              {activeDbfPanel === "projects" ? (
                <ChevronUp className="ml-2 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4" />
              )}
            </Button>
            <Button
              variant="outline"
              className={proofClass}
              aria-expanded={activeDbfPanel === "certificates"}
              onMouseEnter={() => setDbfHover("certificates")}
              onClick={() => toggleDbf("certificates")}
            >
              <Award className="mr-2 h-4 w-4" />
              View My DBF Certificate
              {activeDbfPanel === "certificates" ? (
                <ChevronUp className="ml-2 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4" />
              )}
            </Button>
            <Button asChild variant="ghost" className={proofClass}>
              <a href="https://www.aiaa.org/dbf" target="_blank" rel="noopener noreferrer">
                AIAA Design / Build / Fly <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Expandable Projects Panel */}
          {activeDbfPanel === "projects" && (
            <div className="mt-6 space-y-6 rounded-lg border border-border/50 bg-background/50 p-4 overflow-visible">
              {dbfProjects.map((project) => (
                <div
                  key={project.year}
                  id={`dbf-${project.year}`}
                  className="scroll-mt-24 space-y-4 rounded-lg border border-border/60 bg-card/70 p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-md overflow-visible"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-foreground">
                      <a
                        href={`#dbf-${project.year}`}
                        className="transition-colors hover:text-primary"
                      >
                        DBF {project.year}
                      </a>
                    </h4>
                    <CopyLinkButton hashId={`dbf-${project.year}`} label={`#dbf-${project.year}`} />
                  </div>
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

          {/* Expandable Certificates Panel */}
          {activeDbfPanel === "certificates" && (
            <div
              id="dbf-certificates"
              className="mt-6 scroll-mt-24 space-y-4 rounded-lg border border-border/50 bg-background/50 p-4 overflow-visible"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-mono text-muted-foreground">
                  3-Year DBF Certificate Archive
                </p>
                <CopyLinkButton hashId="dbf-certificates" label="#dbf-certificates" />
              </div>
              <div className="grid gap-6 sm:grid-cols-3">
                {dbfCertificates.map((cert) => (
                  <div
                    key={cert.year}
                    className="space-y-2 rounded-lg border border-border/60 bg-card/70 p-3 transition-all duration-300 hover:border-primary/40 hover:shadow-md overflow-visible"
                  >
                    <h4 className="font-display text-base font-semibold text-foreground">
                      DBF {cert.year}
                    </h4>
                    <CertificateView
                      file={cert.file}
                      pdf={cert.pdf}
                      caption={cert.caption}
                      label={`DBF ${cert.year} Certificate`}
                      note={cert.note}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* AVIATION INTERNSHIPS SECTION */}
        <section
          id="milestone-internships"
          className={`${blockClass} scroll-mt-24 overflow-visible`}
          aria-labelledby="internships-heading"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3
              id="internships-heading"
              className="font-display text-2xl font-semibold text-foreground"
            >
              2 Aviation Industry Internships
            </h3>
            <CopyLinkButton hashId="milestone-internships" label="Link" />
          </div>

          <div className="space-y-6">
            {internships.map((item) => {
              const Icon = item.icon;
              const isOpen = openProof === item.id || hoverProof === item.id;
              return (
                <article
                  key={item.id}
                  id={`internship-${item.id}`}
                  className={`${rowClass} scroll-mt-24 overflow-visible`}
                  onMouseLeave={() => {
                    setHoverProof(null);
                    setOpenProof((prev) => (prev === item.id ? null : prev));
                  }}
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    {/* Left Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <Icon className="h-6 w-6 shrink-0 text-primary" />
                          <h4 className="font-display text-2xl font-semibold text-foreground">
                            {item.title}
                          </h4>
                        </div>
                        <CopyLinkButton hashId={`internship-${item.id}`} label="Link" />
                      </div>
                      <p className="font-mono text-base font-medium text-primary">{item.role}</p>
                      <p className="font-mono text-xs text-muted-foreground">{item.duration}</p>
                      <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>

                    {/* Right Box: Airport Pass for US-Bangla, Certificate for others */}
                    {item.featuredPhoto ? (
                      <PassBox {...item.featuredPhoto} />
                    ) : (
                      <CertificateBox
                        file={item.certificate}
                        caption={item.certificateCaption}
                        label={`${item.title} Certificate`}
                        shortLabel="Internship Certificate"
                      />
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild variant="outline" className={proofClass}>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        Visit Organization <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className={proofClass}
                      aria-expanded={isOpen}
                      onMouseEnter={() => setHoverProof(item.id)}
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

                  {/* Expandable Proof Area */}
                  {isOpen && (
                    <div className="mt-6 space-y-5 rounded-lg border border-border/50 bg-background/50 p-4 overflow-visible">
                      {item.featuredPhoto ? (
                        <div className="max-w-xs space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <Award className="h-4 w-4 text-primary" /> Certificate
                          </p>
                          <CertificateView
                            file={item.certificate}
                            caption={item.certificateCaption}
                            label={`${item.title} Certificate`}
                          />
                        </div>
                      ) : null}

                      <div className="space-y-2">
                        <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <ImageIcon className="h-4 w-4 text-primary" /> Experience Photos
                        </p>
                        <Photos items={item.photos} label={item.title} />
                      </div>

                      {item.documents && item.documents.length > 0 ? (
                        <div className="space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <FileText className="h-4 w-4 text-primary" />{" "}
                            {item.documentsLabel ?? "Documents"}
                          </p>
                          {item.documentNote ? (
                            <p className="text-xs leading-5 text-muted-foreground">
                              {item.documentNote}
                            </p>
                          ) : null}
                          {item.documents.map((doc) => (
                            <AssetLink
                              key={doc.file || doc.label}
                              href={doc.file}
                              label={doc.label}
                              icon={FileText}
                            />
                          ))}
                        </div>
                      ) : null}

                      {hasMedia(item.videos) ? (
                        <div className="space-y-2">
                          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                            <Video className="h-4 w-4 text-primary" />{" "}
                            {item.videosLabel ?? "Videos"}
                          </p>
                          <Videos items={item.videos ?? []} />
                        </div>
                      ) : null}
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