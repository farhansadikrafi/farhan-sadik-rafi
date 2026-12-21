import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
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
 * US-Bangla files are served from the /public folder using root-relative
 * paths, so they do not depend on bundler imports. The file names must match
 * the files inside the public folder exactly.
 */
const usBanglaFiles = {
  airportPass: "/us-bangla-airport-pass.jpg",
  firstDay: "/us-bangla-first-day.jpg",
  boeingEngine: "/us-bangla-boeing-787-engine.jpg",
  ndtTesting: "/us-bangla-ndt-testing.jpg",
  testing: "/us-bangla-testing.jpg",
  videoMaintenanceTest: "/us-bangla-maintenance-test.mp4",
  videoRunway: "/us-bangla-runway.mp4",
  videoGroundCrew: "/us-bangla-ground-crew.mp4",
  videoPropeller: "/us-bangla-propeller.mp4",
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

/**
 * Milestone card lift. Only `transform` changes, so layout, siblings and image sizes never move.
 * The invisible ::after strip keeps the hover area under the card's ORIGINAL bottom edge, so the
 * card cannot flicker (lift -> pointer slips out -> drop -> lift ...) when the pointer sits on its edge.
 * `hover:z-20` keeps a lifted card (and its pop-out images) above the cards that follow it.
 */
const liftClass =
  "relative z-0 ease-out hover:z-20 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 after:absolute after:inset-x-0 after:top-full after:h-3 after:content-['']";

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
    certificate: "",
    featuredPhoto: {
      src: usBanglaFiles.airportPass,
      title: "Airport Pass",
      caption:
        "One-month airport pass giving access to the aircraft apron and runway area, covering the whole airport operations environment during the internship.",
    },
    photos: [
      { src: usBanglaFiles.firstDay, caption: "First day of the internship at the airport." },
      { src: usBanglaFiles.boeingEngine, caption: "In front of a Boeing 787 engine." },
      {
        src: usBanglaFiles.ndtTesting,
        caption: "Non-Destructive Testing (NDT) session during the internship.",
      },
      {
        src: usBanglaFiles.testing,
        caption: "Component testing session during the internship.",
      },
    ],
    videosLabel: "Videos",
    videos: [
      {
        src: usBanglaFiles.videoMaintenanceTest,
        caption: "Aircraft maintenance testing in progress during the internship.",
      },
      {
        src: usBanglaFiles.videoRunway,
        caption: "Aircraft maintenance activity observed at the airport runway area.",
      },
      {
        src: usBanglaFiles.videoGroundCrew,
        caption: "Dash 8-Q400 maintenance work by the ground crew.",
      },
      {
        src: usBanglaFiles.videoPropeller,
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

/* ------------------------------ smooth return on mouse leave ------------------------------ */

// Short pause before the return starts, so a quick "out and straight back in" does nothing.
const LEAVE_DELAY_MS = 90;

const SCROLL_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Spacebar"]);

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

// Instant jump, even if the site has smooth scrolling turned on globally.
function jumpScroll(top: number) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, Math.max(0, top));
  html.style.scrollBehavior = previous;
}

// Height of a fixed or sticky top bar, so a section is never left hidden underneath it.
function stickyOffset(): number {
  const bar = document.querySelector("header, nav") as HTMLElement | null;
  if (!bar) return 0;
  const position = window.getComputedStyle(bar).position;
  return position === "fixed" || position === "sticky" ? bar.getBoundingClientRect().height : 0;
}

/* Our own eased scroll animation (so it can be cancelled at any frame).
   - onDone: the animation arrived.
   - onInterrupt: the user took over (wheel / touch / click / scroll keys), so we stop at once.
   Returns a function that silently cancels it. */
function animateScrollTo(targetY: number, onDone: () => void, onInterrupt: () => void): () => void {
  const html = document.documentElement;
  const maxY = Math.max(0, html.scrollHeight - window.innerHeight);
  const to = Math.min(Math.max(0, Math.round(targetY)), maxY);
  const from = window.scrollY;
  const distance = to - from;

  if (Math.abs(distance) < 2) {
    onDone();
    return () => {};
  }
  if (prefersReducedMotion()) {
    jumpScroll(to);
    onDone();
    return () => {};
  }

  const duration = Math.min(700, Math.max(280, Math.abs(distance) * 0.35));
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto"; // otherwise a global CSS "smooth" would fight every frame
  const startedAt = performance.now();
  let frame = 0;
  let stopped = false;

  const finishUp = () => {
    stopped = true;
    window.cancelAnimationFrame(frame);
    html.style.scrollBehavior = previousBehavior;
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    window.removeEventListener("keydown", onKey);
  };

  function interrupt() {
    if (stopped) return;
    finishUp();
    onInterrupt();
  }

  function onKey(event: KeyboardEvent) {
    if (SCROLL_KEYS.has(event.key)) interrupt();
  }

  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  window.addEventListener("pointerdown", interrupt);
  window.addEventListener("keydown", onKey);

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const step = (now: number) => {
    if (stopped) return;
    const t = Math.min(1, (now - startedAt) / duration);
    window.scrollTo(0, from + distance * ease(t));
    if (t < 1) {
      frame = window.requestAnimationFrame(step);
    } else {
      finishUp();
      onDone();
    }
  };
  frame = window.requestAnimationFrame(step);

  return () => {
    if (!stopped) finishUp();
  };
}

type Anchor = { id: string; offset: number };
type Pending = { id: string; collapse: () => void };

/* Remembers where a card sat on screen when its panel opened. When the pointer leaves, the page
   first scrolls smoothly back to that exact view and only THEN collapses the panel, so the page
   never gets shorter underneath a moving viewport (no jump to the footer or to other sections). */
function useSmoothReset() {
  const anchorRef = useRef<Anchor | null>(null);
  const pendingRef = useRef<Pending | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const stopAnimRef = useRef<(() => void) | null>(null);

  // Cancel the delay timer and the running animation (does not touch the queued collapse).
  const stop = useCallback(() => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
    stopAnimRef.current?.();
    stopAnimRef.current = null;
  }, []);

  // Run the queued collapse now, keeping the element `keepId` still on screen.
  const runCollapse = useCallback((keepId: string | null) => {
    const pending = pendingRef.current;
    pendingRef.current = null;
    stopAnimRef.current = null;
    if (!pending) return;
    const keepEl = keepId ? document.getElementById(keepId) : null;
    const before = keepEl ? keepEl.getBoundingClientRect().top : null;
    flushSync(pending.collapse);
    if (anchorRef.current?.id === pending.id) anchorRef.current = null;
    if (keepEl && before !== null) {
      const delta = keepEl.getBoundingClientRect().top - before;
      if (Math.abs(delta) > 1) jumpScroll(window.scrollY + delta);
    }
  }, []);

  // A panel is about to open: remember where its card is on screen right now.
  const remember = useCallback((id: string) => {
    const el = document.getElementById(id);
    anchorRef.current = el ? { id, offset: el.getBoundingClientRect().top } : null;
  }, []);

  const forget = useCallback((id: string) => {
    if (anchorRef.current?.id === id) anchorRef.current = null;
  }, []);

  // Collapse whatever is queued right now (used when the pointer moves on to a different card).
  const settle = useCallback(
    (keepId: string | null) => {
      if (!pendingRef.current) return;
      stop();
      runCollapse(keepId);
    },
    [stop, runCollapse],
  );

  // Pointer entered card `id`. If it is the card waiting to reset, keep it open;
  // if another card was waiting, finish that one immediately.
  const enter = useCallback(
    (id: string) => {
      if (pendingRef.current?.id === id) {
        stop();
        pendingRef.current = null;
      } else {
        settle(id);
      }
    },
    [stop, settle],
  );

  // Pointer left card `id`: scroll back smoothly, then collapse.
  const reset = useCallback(
    (id: string, collapse: () => void) => {
      stop(); // rapid toggles: always restart from a clean state
      pendingRef.current = { id, collapse };

      timerRef.current = window.setTimeout(() => {
        timerRef.current = undefined;
        const el = document.getElementById(id);
        if (!el) {
          runCollapse(id);
          return;
        }

        const anchor = anchorRef.current?.id === id ? anchorRef.current : null;
        const rect = el.getBoundingClientRect();
        let target: number | null = null;

        if (anchor) {
          target = rect.top + window.scrollY - anchor.offset;
        } else {
          // No remembered position (e.g. opened by a link): only move if the card is out of view.
          const bar = stickyOffset();
          const hidden = rect.top < bar || rect.top > window.innerHeight - 80;
          if (hidden) target = rect.top + window.scrollY - bar - 24;
        }

        if (target === null) {
          runCollapse(id);
          return;
        }

        stopAnimRef.current = animateScrollTo(
          target,
          () => runCollapse(id),
          () => runCollapse(id),
        );
      }, LEAVE_DELAY_MS);
    },
    [stop, runCollapse],
  );

  useEffect(
    () => () => {
      stop();
    },
    [stop],
  );

  return useMemo(
    () => ({ remember, forget, settle, enter, reset }),
    [remember, forget, settle, enter, reset],
  );
}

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
  const ctl = useSmoothReset();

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

  const hoverDbf = (panel: "projects" | "certificates") => {
    ctl.settle("milestone-dbf");
    if (activeDbfPanel === null) ctl.remember("milestone-dbf");
    setDbfHover(panel);
  };

  const toggleDbf = (panel: "projects" | "certificates") => {
    ctl.settle("milestone-dbf");
    if (dbfPanel === panel) {
      setDbfPanel(null);
      clearOwnHash();
      ctl.forget("milestone-dbf");
    } else {
      if (activeDbfPanel === null) ctl.remember("milestone-dbf");
      setDbfPanel(panel);
      writeHash(panel === "projects" ? "milestone-dbf" : "dbf-certificates");
    }
  };

  const toggleProof = (id: string) => {
    const elId = `internship-${id}`;
    ctl.settle(elId);
    if (openProof === id) {
      setOpenProof(null);
      clearOwnHash();
      ctl.forget(elId);
    } else {
      if (hoverProof !== id) ctl.remember(elId);
      setOpenProof(id);
      writeHash(elId);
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
          className={`${blockClass} ${liftClass} scroll-mt-24 overflow-visible`}
          aria-labelledby="dbf-heading"
          onMouseEnter={() => ctl.enter("milestone-dbf")}
          onMouseLeave={() => {
            if (activeDbfPanel === null) {
              setDbfHover(null);
              setDbfPanel(null);
              return;
            }
            ctl.reset("milestone-dbf", () => {
              setDbfHover(null);
              setDbfPanel(null);
            });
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
              onMouseEnter={() => hoverDbf("projects")}
              onClick={() => toggleDbf("projects")}
            >
              <Folder className="mr-2 h-4 w-4" />
              Engineering Projects & Reports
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
              onMouseEnter={() => hoverDbf("certificates")}
              onClick={() => toggleDbf("certificates")}
            >
              <Award className="mr-2 h-4 w-4" />
               DBF Certificate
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
               Aviation Industry Internships
            </h3>
            <CopyLinkButton hashId="milestone-internships" label="Link" />
          </div>

          <div className="space-y-6">
            {internships.map((item) => {
              const Icon = item.icon;
              const elId = `internship-${item.id}`;
              const isOpen = openProof === item.id || hoverProof === item.id;
              return (
                <article
                  key={item.id}
                  id={elId}
                  className={`${rowClass} ${liftClass} scroll-mt-24 overflow-visible`}
                  onMouseEnter={() => ctl.enter(elId)}
                  onMouseLeave={() => {
                    if (!isOpen) return;
                    ctl.reset(elId, () => {
                      setHoverProof(null);
                      setOpenProof((prev) => (prev === item.id ? null : prev));
                    });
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
                        <CopyLinkButton hashId={elId} label="Link" />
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
                      onMouseEnter={() => {
                        ctl.settle(elId);
                        if (!isOpen) ctl.remember(elId);
                        setHoverProof(item.id);
                      }}
                      onClick={() => toggleProof(item.id)}
                    >
                      <Folder className="mr-2 h-4 w-4" />
                      Internship Visuals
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