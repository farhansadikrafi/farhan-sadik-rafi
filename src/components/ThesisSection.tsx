import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Folder,
  ArrowLeft,
  X,
} from "lucide-react";

// public/thesis/Farhan_Thesis_2025.pdf — BASE_URL keeps this correct on Lovable and Vercel.
const THESIS_PDF = `${import.meta.env.BASE_URL}thesis/Farhan_Thesis_2025.pdf`;

const highlights = [
  "CFD Analysis",
  "FEA Simulation",
  "Bio-Inspired Design",
  "Wind Tunnel Validation",
  "MIST B.Sc. Thesis",
];

/* Every image/video inside a sub-folder of src/assets is read straight from disk
   by Vite, so filenames, spelling and extensions stay exactly as they are in the
   repo. Vite turns each file into a correct URL at build time, so the same code
   works in Lovable preview and on Vercel with no hand-written paths.
   Folders are recognised by name (case-insensitive), so small spelling
   differences in the practical-work folder name ("practicle work") do not break loading. */
const allAssetModules = import.meta.glob(
  "../assets/*/**/*.{jpg,jpeg,png,webp,gif,avif,mp4,webm,mov,JPG,JPEG,PNG,WEBP,GIF,AVIF,MP4,WEBM,MOV}",
  { eager: true, import: "default" },
) as Record<string, unknown>;

const toUrl = (mod: unknown): string => {
  if (typeof mod === "string") return mod;
  const maybe = (mod as { default?: unknown } | null)?.default;
  return typeof maybe === "string" ? maybe : "";
};

type Item = { id: string; src: string; fileName: string; caption: string };
type Group = { title: string; items: Item[] };
type FolderData = {
  id: string;
  title: string;
  subtitle: string;
  groups: Group[];
  total: number;
};
type LightboxState = { items: Item[]; index: number };

const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src.split("?")[0]);

function practicalCaption(fileName: string): string {
  const n = fileName.toLowerCase();
  if (n.includes("solidworks")) return "SOLIDWORKS model of the tubercle wing, designed by me.";
  if (n.includes("part make")) return "Fabricating a tubercle wing part by hand.";
  if (n.includes("making time")) return "Making the bio-inspired tubercle wing model.";
  if (n.includes("real model")) return "The finished physical tubercle wing model.";
  if (n.startsWith("conventional") && n.includes("pressure"))
    return "Conventional wing in the wind tunnel with pressure tapping connected.";
  if (n.startsWith("conventional")) return "Conventional wing during wind tunnel testing.";
  if (n.includes("pressure")) return "Tubercle wing with pressure tapping pipes for measurement.";
  if (n.includes("wind tunnel test")) return "Tubercle wing during wind tunnel testing.";
  return "The tubercle wing model.";
}

type FolderKind = "practical" | "conventional" | "tubercle";

const kindOf = (segment: string): FolderKind | null => {
  const s = segment.toLowerCase();
  if (s.startsWith("pract")) return "practical";
  if (s === "conventional") return "conventional";
  if (s.startsWith("tuber")) return "tubercle";
  return null;
};

function buildAll(): Record<FolderKind, Group[]> {
  const maps: Record<FolderKind, Map<string, Item[]>> = {
    practical: new Map(),
    conventional: new Map(),
    tubercle: new Map(),
  };

  for (const [path, mod] of Object.entries(allAssetModules)) {
    const src = toUrl(mod);
    if (!src) continue;
    const parts = path.split("/");
    const fileName = parts[parts.length - 1];
    const rootIndex = parts.findIndex((p, i) => i >= 2 && i < parts.length - 1 && kindOf(p) !== null);
    if (rootIndex === -1) continue;
    const kind = kindOf(parts[rootIndex]) as FolderKind;
    const sub = parts.slice(rootIndex + 1, -1).join(" / ");
    const caption = kind === "practical" ? practicalCaption(fileName) : "Ansys simulation result.";
    const list = maps[kind].get(sub) ?? [];
    // Same file found twice (for example under a second "simulations" folder): show it once.
    if (list.some((existing) => existing.fileName === fileName)) continue;
    list.push({ id: path, src, fileName, caption });
    maps[kind].set(sub, list);
  }

  const collator = new Intl.Collator(undefined, { numeric: true });
  const toGroups = (map: Map<string, Item[]>): Group[] =>
    [...map.entries()]
      .sort(([a], [b]) => collator.compare(a, b))
      .map(([title, items]) => ({
        title,
        items: items.sort((a, b) => collator.compare(a.fileName, b.fileName)),
      }));

  return {
    practical: toGroups(maps.practical),
    conventional: toGroups(maps.conventional),
    tubercle: toGroups(maps.tubercle),
  };
}

const countItems = (groups: Group[]) => groups.reduce((sum, g) => sum + g.items.length, 0);

function useFolders(): FolderData[] {
  return useMemo(() => {
    const all = buildAll();
    return [
      {
        id: "practical",
        title: "Practical Work",
        subtitle: "Real photos: model making, SOLIDWORKS and wind tunnel testing",
        groups: all.practical,
        total: countItems(all.practical),
      },
      {
        id: "conventional",
        title: "Conventional Wing",
        subtitle: "Ansys simulation visuals (sample angles)",
        groups: all.conventional,
        total: countItems(all.conventional),
      },
      {
        id: "tubercle",
        title: "Tubercle Wing",
        subtitle: "Ansys simulation visuals (sample angles)",
        groups: all.tubercle,
        total: countItems(all.tubercle),
      },
    ];
  }, []);
}

/* Freezes the page while the viewer is open. On close it restores the exact scroll
   position, and if that position is ever outside the Thesis section (for example
   after a layout change) it brings the Thesis section back into view instead, so
   the page can never end up down in the footer. */
function useScrollLock(locked: boolean, sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const body = document.body;
    const savedY = window.scrollY;
    const opener = document.activeElement as HTMLElement | null;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      left: body.style.left,
      right: body.style.right,
      behavior: html.style.scrollBehavior,
    };

    body.style.position = "fixed";
    body.style.top = `-${savedY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    const settle = () => {
      window.scrollTo(0, savedY);
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const outside = rect.bottom <= 0 || rect.top >= window.innerHeight;
      if (outside) section.scrollIntoView({ behavior: "auto", block: "start" });
    };

    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      html.style.scrollBehavior = "auto";
      settle();
      opener?.focus?.({ preventScroll: true });
      window.requestAnimationFrame(() => {
        settle();
        html.style.scrollBehavior = prev.behavior;
      });
    };
  }, [locked, sectionRef]);
}

function MediaView({ item, className }: { item: Item; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`${className ?? ""} flex items-center justify-center bg-muted p-2 text-center text-[10px] text-muted-foreground`}
      >
        {item.fileName}
      </div>
    );
  }
  if (isVideo(item.src)) {
    return (
      <video
        src={item.src}
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <img
      src={item.src}
      alt={item.caption}
      loading="lazy"
      decoding="async"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function Lightbox({
  state,
  onClose,
  onChange,
}: {
  state: LightboxState;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const { items, index } = state;
  const item = items[index];
  const hasMany = items.length > 1;

  const prev = useCallback(
    () => onChange((index - 1 + items.length) % items.length),
    [index, items.length, onChange],
  );
  const next = useCallback(
    () => onChange((index + 1) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft" && hasMany) prev();
      else if (event.key === "ArrowRight" && hasMany) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next, hasMany]);

  if (!item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.fileName}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-6 w-6" />
      </button>

      {hasMany ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            prev();
          }}
          aria-label="Previous"
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      ) : null}

      <figure
        className="flex max-h-full max-w-6xl flex-col items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        {isVideo(item.src) ? (
          <video src={item.src} controls autoPlay className="max-h-[80vh] max-w-full rounded-md" />
        ) : (
          <img
            src={item.src}
            alt={item.caption}
            className="max-h-[80vh] max-w-full rounded-md object-contain"
          />
        )}
        <figcaption className="text-center text-sm text-white/80">
          <span className="block">{item.caption}</span>
          <span className="mt-1 block font-mono text-xs text-white/50">
            {item.fileName} · {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>

      {hasMany ? (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            next();
          }}
          aria-label="Next"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      ) : null}
    </div>,
    document.body,
  );
}

/* Hovering a folder card opens it after a very short pause (so a mouse that is only
   passing over the cards does not open one by accident). Click and keyboard still work,
   which is what touch screens use. */
function FolderCard({
  folder,
  onOpen,
  canHoverOpen,
}: {
  folder: FolderData;
  onOpen: () => void;
  canHoverOpen: () => boolean;
}) {
  const timer = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const peek = folder.groups.flatMap((g) => g.items).slice(0, 3);
  return (
    <button
      type="button"
      onClick={() => {
        cancel();
        onOpen();
      }}
      onMouseEnter={() => {
        if (!canHoverOpen()) return;
        cancel();
        timer.current = window.setTimeout(onOpen, 120);
      }}
      onMouseLeave={cancel}
      className="group/folder relative rounded-md border border-border/60 bg-background/70 p-5 text-left transition-all duration-300 ease-out hover:-translate-y-2 hover:border-primary/50 hover:shadow-elegant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      {/* Teaser: partially cropped peek of the contents */}
      <div
        className="relative mb-4 h-36 overflow-hidden rounded-md"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
        }}
      >
        {peek.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
            Files will be added soon
          </div>
        ) : (
          peek.map((item, index) => (
            <div
              key={item.id}
              className="absolute top-3 transition-transform duration-300 ease-out group-hover/folder:-translate-y-2"
              style={{
                left: `${index * 28}%`,
                transform: `rotate(${(index - 1) * 4}deg)`,
                zIndex: index,
              }}
            >
              <MediaView
                item={item}
                className="h-32 w-40 rounded-md border border-border/60 object-cover opacity-80 transition-opacity duration-300 group-hover/folder:opacity-100"
              />
            </div>
          ))
        )}
      </div>
      <div className="flex items-center gap-2">
        <Folder className="h-4 w-4 text-primary" />
        <h4 className="font-montserrat text-base font-normal text-foreground">{folder.title}</h4>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{folder.subtitle}</p>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-primary/80">
        {folder.total} files · Open folder
      </p>
    </button>
  );
}

function FolderView({
  folder,
  onBack,
  onOpenItem,
}: {
  folder: FolderData;
  onBack: () => void;
  onOpenItem: (items: Item[], index: number) => void;
}) {
  const isSimulation = folder.id !== "practical";
  const flat = useMemo(() => folder.groups.flatMap((g) => g.items), [folder]);

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Back to folders
      </button>
      <h4 className="font-montserrat text-xl font-light text-foreground">{folder.title}</h4>
      <p className="mb-6 mt-1 text-sm text-muted-foreground">{folder.subtitle}</p>

      {isSimulation ? (
        <p className="mb-6 rounded-md border border-dashed border-border p-3 text-xs leading-5 text-muted-foreground">
          Only a sample subset of the angle-of-attack data is shown here (0°, 6°, 15° and 24°, with
          the 20 ms and 30 ms variants as labelled in the folders), not the complete 3° step sweep
          across the full range.
        </p>
      ) : null}

      {folder.groups.length === 0 ? (
        <p className="text-sm text-muted-foreground">Files will be added soon.</p>
      ) : (
        <div className="space-y-8">
          {folder.groups.map((group) => (
            <div key={group.title || "root"}>
              {group.title ? (
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary/80">
                  {group.title}
                </p>
              ) : null}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {group.items.map((item) => (
                  <figure
                    key={item.id}
                    className="group/img relative z-0 transition-all duration-300 ease-out hover:z-50 hover:-translate-y-1 hover:scale-[1.12]"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenItem(flat, flat.indexOf(item))}
                      title={item.fileName}
                      aria-label={`Open ${item.fileName} full screen`}
                      className="block w-full cursor-zoom-in overflow-hidden rounded-md border border-border/60 bg-card shadow-sm transition-shadow duration-300 group-hover/img:border-primary/60 group-hover/img:shadow-2xl"
                    >
                      <MediaView item={item} className="aspect-video w-full object-cover" />
                    </button>
                    <figcaption className="mt-1.5 text-xs leading-5 text-muted-foreground group-hover/img:rounded group-hover/img:bg-background/95 group-hover/img:px-1.5">
                      {isSimulation ? (
                        <span className="font-mono text-[10px]">{item.fileName}</span>
                      ) : (
                        item.caption
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ThesisSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  // After "Back to folders" the mouse is often resting on a card; this stops that
  // card from instantly re-opening the folder you just left.
  const hoverBlockedUntil = useRef(0);

  const [expanded, setExpanded] = useState(false);
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const folders = useFolders();
  const active = folders.find((f) => f.id === openFolder) ?? null;

  useScrollLock(lightbox !== null, sectionRef);

  const openItem = useCallback(
    (items: Item[], index: number) => setLightbox({ items, index }),
    [],
  );
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightbox = useCallback(
    (index: number) => setLightbox((state) => (state ? { ...state, index } : state)),
    [],
  );
  const canHoverOpen = useCallback(() => Date.now() >= hoverBlockedUntil.current, []);
  const backToFolders = useCallback(() => {
    hoverBlockedUntil.current = Date.now() + 700;
    setOpenFolder(null);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="thesis"
      className="relative overflow-visible bg-gradient-to-b from-background via-background to-background py-24"
    >
      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
            <GraduationCap className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              Undergraduate Thesis
            </span>
          </div>
          <h2 className="font-montserrat text-3xl font-light tracking-[0.04em] text-foreground lg:text-4xl">
            Thesis
          </h2>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        {/* Thesis card: grows on hover and shrinks right back when the mouse leaves.
            Only transform changes, so the page layout never moves and the Publications
            section below is never pushed down. */}
        <div className="group/card relative z-10 origin-center transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100">
          <div className="absolute -inset-0.5 rounded-md bg-gradient-to-r from-primary/40 via-accent/40 to-accent/40 opacity-40 blur transition duration-300 group-hover/card:opacity-80" />

          <div className="relative rounded-md border border-border/60 bg-background/90 p-8 shadow-elegant backdrop-blur-sm lg:p-12">
            <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

            <h3 className="mb-8 font-montserrat text-2xl font-light leading-[1.4] tracking-[0.02em] text-foreground lg:text-3xl">
              Analyzing Aero-Structural Behavior of{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-accent bg-clip-text font-normal text-transparent">
                Conventional Aircraft Wings
              </span>{" "}
              Through Computational Approach and Experimental Validation
            </h3>

            {/* Abstract with faded bottom and Read More */}
            <div className="mb-6 border-l-2 border-primary/40 pl-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary/80">
                Abstract
              </p>
              <p
                className={`overflow-hidden text-base font-light leading-[1.9] tracking-[0.01em] text-muted-foreground/90 transition-[max-height] duration-500 lg:text-[17px] ${
                  expanded ? "max-h-[600px]" : "max-h-24"
                }`}
                style={
                  expanded
                    ? undefined
                    : {
                        WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
                        maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
                      }
                }
              >
                Aircraft wings are essential for lift generation and control during flight.
                This thesis presents a comprehensive investigation of aero-structural
                characteristics of conventional aircraft wings using Computational Fluid
                Dynamics (CFD) and Finite Element Analysis (FEA). A special emphasis is
                given to bio-inspired modifications to enhance aerodynamic efficiency and
                structural integrity. Experimental validation is conducted through wind
                tunnel testing to confirm simulation outcomes and design improvements.
              </p>
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-accent"
              >
                {expanded ? "Show Less" : "Read More (Full Thesis)"}
                {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <Badge
                  key={item}
                  className="border border-border bg-secondary/70 px-4 py-1.5 text-xs font-light tracking-wide text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {item}
                </Badge>
              ))}
            </div>

            {/* Expanded details */}
            {expanded && (
              <div className="mt-8 space-y-8 border-t border-border/60 pt-8">
                <div>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary/80">
                    My Role and Team Contributions
                  </p>
                  <p className="text-sm leading-7 text-muted-foreground">
                    I was the core CAD designer of this thesis: I designed the SOLIDWORKS models and
                    ran the ANSYS simulations. It was a team effort. One teammate was strong on the
                    research side, contributing ideas and research support, and another contributed
                    meaningfully to the practical wind tunnel and experimental work.
                  </p>
                </div>

                <div>
                  <Button asChild variant="hero" size="lg" className="tracking-wide">
                    <a href={THESIS_PDF} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4" />
                      Open Full Thesis (PDF)
                    </a>
                  </Button>
                </div>

                <div>
                  <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary/80">
                    Thesis Files
                  </p>
                  {active ? (
                    <FolderView folder={active} onBack={backToFolders} onOpenItem={openItem} />
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-3">
                      {folders.map((folder) => (
                        <FolderCard
                          key={folder.id}
                          folder={folder}
                          canHoverOpen={canHoverOpen}
                          onOpen={() => setOpenFolder(folder.id)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {lightbox ? (
        <Lightbox state={lightbox} onClose={closeLightbox} onChange={changeLightbox} />
      ) : null}
    </section>
  );
}