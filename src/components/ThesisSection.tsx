import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { createPortal, flushSync } from "react-dom";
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
  X,
} from "lucide-react";

// public/thesis/Farhan_Thesis_2025.pdf. BASE_URL keeps this correct on Lovable and Vercel.
const THESIS_PDF = `${import.meta.env.BASE_URL}thesis/Farhan_Thesis_2025.pdf`;

const highlights = [
  "CFD Analysis",
  "FEA Simulation",
  "Bio-Inspired Design",
  "Wind Tunnel Validation",
  "MIST B.Sc. Thesis",
];

/* Every image/video inside a sub-folder of src/assets is read straight from disk
   by Vite, so filenames, spelling and extensions stay exactly as they are in the repo.
   Folders are recognised by name (case-insensitive), so small spelling differences in
   the practical-work folder name ("practicle work") do not break loading. */
const allAssetModules = import.meta.glob(
  "../assets/*/**/*.{jpg,jpeg,png,webp,gif,avif,mp4,webm,mov,JPG,JPEG,PNG,WEBP,GIF,AVIF,MP4,WEBM,MOV}",
  { eager: true, import: "default" },
) as Record<string, unknown>;

const toUrl = (mod: unknown): string => {
  if (typeof mod === "string") return mod;
  const maybe = (mod as { default?: unknown } | null)?.default;
  return typeof maybe === "string" ? maybe : "";
};

type Item = {
  id: string;
  /* Same file, several ways to reach it. The first one is what Vite resolved at build
     time (used on Vercel and in production). The next ones are tried only if the first
     one fails to load (used by the Lovable dev preview). The file itself is never
     renamed or moved. */
  candidates: string[];
  fileName: string;
  caption: string;
};
type Group = { title: string; items: Item[] };
type FolderData = {
  id: string;
  title: string;
  subtitle: string;
  groups: Group[];
  total: number;
};
type LightboxState = { items: Item[]; index: number };

const isVideo = (item: Item) => /\.(mp4|webm|mov)$/i.test((item.candidates[0] ?? "").split("?")[0]);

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
  const base = import.meta.env.BASE_URL ?? "/";

  for (const [path, mod] of Object.entries(allAssetModules)) {
    const resolved = toUrl(mod);
    if (!resolved) continue;
    const parts = path.split("/");
    const fileName = parts[parts.length - 1];
    const rootIndex = parts.findIndex((p, i) => i >= 2 && i < parts.length - 1 && kindOf(p) !== null);
    if (rootIndex === -1) continue;
    const kind = kindOf(parts[rootIndex]) as FolderKind;
    const sub = parts.slice(rootIndex + 1, -1).join(" / ");
    const caption = kind === "practical" ? practicalCaption(fileName) : "Ansys simulation result.";

    // "../assets/x/y.jpg" -> "/src/assets/x/y.jpg", the address the Vite dev server (Lovable preview) serves.
    const devUrl = encodeURI(`${base}src/${parts.slice(1).join("/")}`);
    const candidates = [...new Set([resolved, devUrl])];

    const list = maps[kind].get(sub) ?? [];
    // Same file found twice (for example under a second "simulations" folder): show it once.
    if (list.some((existing) => existing.fileName === fileName)) continue;
    list.push({ id: path, candidates, fileName, caption });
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
    const folders: FolderData[] = [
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
    // Diagnostic: 0 here means the files never reached this build (not committed / not pushed).
    console.info("[ThesisSection] asset files found by Vite:", {
      total: Object.keys(allAssetModules).length,
      practical: folders[0].total,
      conventional: folders[1].total,
      tubercle: folders[2].total,
    });
    return folders;
  }, []);
}

/* ------------------------------ scroll helpers ------------------------------ */

// Instant jump, even if the site has smooth scrolling turned on globally.
function jumpScroll(top: number) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, Math.max(0, top));
  html.style.scrollBehavior = previous;
}

// Height of a fixed or sticky top bar, so a section is not hidden underneath it.
function stickyOffset(): number {
  const bar = document.querySelector("header, nav") as HTMLElement | null;
  if (!bar) return 0;
  const position = window.getComputedStyle(bar).position;
  return position === "fixed" || position === "sticky" ? bar.getBoundingClientRect().height : 0;
}

const canHover = () => window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/* Scrolls smoothly to `top`, then calls `done` once the page has really arrived
   (or after a safety timeout). Returns a function that cancels the pending `done`.
   The content is only collapsed AFTER the scroll, so the page never gets shorter
   underneath a moving viewport (that is what used to throw you to the footer). */
function scrollSmoothThen(top: number, done: () => void): () => void {
  const target = Math.max(0, Math.round(top));
  const noop = () => {};

  if (Math.abs(window.scrollY - target) < 3) {
    done();
    return noop;
  }
  if (prefersReducedMotion()) {
    jumpScroll(target);
    done();
    return noop;
  }

  let frame = 0;
  let finished = false;
  const startedAt = performance.now();
  window.scrollTo({ top: target, behavior: "smooth" });

  const tick = () => {
    if (finished) return;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    const arrived =
      Math.abs(window.scrollY - target) < 3 || (target > maxY && window.scrollY >= maxY - 2);
    if (arrived || performance.now() - startedAt > 1000) {
      finished = true;
      done();
      return;
    }
    frame = window.requestAnimationFrame(tick);
  };
  frame = window.requestAnimationFrame(tick);

  return () => {
    if (finished) return;
    finished = true;
    window.cancelAnimationFrame(frame);
  };
}

/* Freezes the page while the viewer is open and puts you back at the exact same
   scroll position when it closes. No jumping to other sections. */
function useScrollLock(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    const body = document.body;
    const savedY = window.scrollY;
    const opener = document.activeElement as HTMLElement | null;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      left: body.style.left,
      right: body.style.right,
      overflowY: body.style.overflowY,
    };

    body.style.position = "fixed";
    body.style.top = `-${savedY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflowY = "scroll"; // keeps the scrollbar gutter, so nothing shifts sideways

    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.left = prev.left;
      body.style.right = prev.right;
      body.style.width = prev.width;
      body.style.overflowY = prev.overflowY;
      jumpScroll(savedY);
      opener?.focus?.({ preventScroll: true });
      // Once more after the browser has laid everything out again.
      window.requestAnimationFrame(() => jumpScroll(savedY));
    };
  }, [locked]);
}

/* ------------------------------ media + viewer ------------------------------ */

function MediaView({
  item,
  className,
  full = false,
}: {
  item: Item;
  className?: string;
  full?: boolean;
}) {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = item.candidates[attempt] ?? "";

  // Try the next address for the same file; only show the placeholder when all of them fail.
  const handleError = () => {
    if (attempt + 1 < item.candidates.length) setAttempt(attempt + 1);
    else setFailed(true);
  };

  if (failed || !src) {
    return (
      <div
        className={`${className ?? ""} flex items-center justify-center bg-muted p-2 text-center text-[10px] text-muted-foreground`}
      >
        {item.fileName}
      </div>
    );
  }

  if (isVideo(item)) {
    return full ? (
      <video key={src} src={src} controls autoPlay playsInline className={className} onError={handleError} />
    ) : (
      <video
        key={src}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
        onError={handleError}
      />
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={item.caption}
      loading={full ? "eager" : "lazy"}
      decoding="async"
      className={className}
      onError={handleError}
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
        <MediaView
          key={item.id}
          item={item}
          full
          className="max-h-[80vh] max-w-full rounded-md object-contain"
        />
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

/* ------------------------------ folders ------------------------------ */

/* Mouse: just point at a folder card and its files appear below it, no click needed.
   Touch and keyboard: tap / press Enter to open (tap again to close). */
function FolderCard({
  folder,
  active,
  onHover,
  onActivate,
}: {
  folder: FolderData;
  active: boolean;
  onHover: () => void;
  onActivate: () => void;
}) {
  const peek = folder.groups.flatMap((g) => g.items).slice(0, 3);
  return (
    <button
      type="button"
      aria-expanded={active}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onHover();
      }}
      onPointerMove={(event) => {
        // Also opens when the page moved under a resting pointer (no new "enter" event then).
        if (event.pointerType === "mouse" && !active) onHover();
      }}
      onClick={onActivate}
      className={`group/folder relative rounded-md border bg-background/70 p-5 text-left transition-all duration-300 ease-out hover:-translate-y-2 hover:border-primary/50 hover:shadow-elegant focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        active ? "border-primary/60 shadow-elegant" : "border-border/60"
      }`}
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
        {folder.total} files
      </p>
    </button>
  );
}

function FolderPanel({
  folder,
  onOpenItem,
}: {
  folder: FolderData;
  onOpenItem: (items: Item[], index: number) => void;
}) {
  const isSimulation = folder.id !== "practical";
  const flat = useMemo(() => folder.groups.flatMap((g) => g.items), [folder]);

  return (
    <div className="mt-6 rounded-lg border border-border/50 bg-background/50 p-5 animate-in fade-in-0 duration-200">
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
                    className="group/img relative z-0 origin-center transition-transform duration-200 ease-out hover:z-50 hover:scale-[1.35]"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenItem(flat, flat.indexOf(item))}
                      title={item.fileName}
                      aria-label={`Open ${item.fileName} full screen`}
                      className="block w-full cursor-zoom-in overflow-hidden rounded-md border border-border/60 bg-card shadow-sm transition-shadow duration-200 group-hover/img:border-primary/60 group-hover/img:shadow-2xl"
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

/* ------------------------------ main component ------------------------------ */

export function ThesisSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const filesRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const stopScrollRef = useRef<(() => void) | null>(null);

  const [expanded, setExpanded] = useState(false);
  const [openFolder, setOpenFolder] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const folders = useFolders();
  const active = folders.find((f) => f.id === openFolder) ?? null;

  // Latest values for event handlers that must not go stale.
  const expandedRef = useRef(false);
  const openFolderRef = useRef<string | null>(null);
  const lightboxOpenRef = useRef(false);
  expandedRef.current = expanded;
  openFolderRef.current = openFolder;
  lightboxOpenRef.current = lightbox !== null;

  // Where the section header sat on screen when the card opened (so we can return to it).
  const anchorRef = useRef<{ offset: number } | null>(null);
  // True while a "scroll back, then collapse" animation is running.
  const returningRef = useRef(false);
  // True when the card was opened by pointing at it (not by the button).
  const expandedByHoverRef = useRef(false);
  // After pressing "Show Less" with a mouse, stay closed until the pointer leaves the card.
  const manualClosedRef = useRef(false);

  useScrollLock(lightbox !== null);

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      stopScrollRef.current?.();
    },
    [],
  );

  const openItem = useCallback(
    (items: Item[], index: number) => setLightbox({ items, index }),
    [],
  );

  // Closing the viewer restores the exact scroll position (see useScrollLock) and keeps the
  // folder open, so the page layout is unchanged and nothing jumps.
  const closeLightbox = useCallback(() => setLightbox(null), []);

  const changeLightbox = useCallback(
    (index: number) => setLightbox((state) => (state ? { ...state, index } : state)),
    [],
  );

  const cancelClose = useCallback(() => window.clearTimeout(closeTimer.current), []);

  /* ---------- whole card: hover to open, leave to go back to where it started ---------- */

  const rememberHeader = useCallback(() => {
    const section = sectionRef.current;
    anchorRef.current = section ? { offset: section.getBoundingClientRect().top } : null;
  }, []);

  const expandCard = useCallback(() => {
    if (expandedRef.current) return;
    if (returningRef.current || manualClosedRef.current || !canHover()) return;
    rememberHeader();
    expandedByHoverRef.current = true;
    setExpanded(true);
  }, [rememberHeader]);

  /* Scroll back so the section header is exactly where it was when the card opened,
     and only then collapse everything (card + open folder). */
  const collapseCard = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    if (!expandedRef.current || returningRef.current) return;

    const finish = () => {
      returningRef.current = false;
      stopScrollRef.current = null;
      anchorRef.current = null;
      flushSync(() => {
        setOpenFolder(null);
        setExpanded(false);
      });
    };

    const section = sectionRef.current;
    const anchor = anchorRef.current;
    if (!section || !anchor) {
      finish();
      return;
    }

    returningRef.current = true;
    const target = section.getBoundingClientRect().top + window.scrollY - anchor.offset;
    stopScrollRef.current = scrollSmoothThen(target, finish);
  }, []);

  const handleCardLeave = useCallback(
    (event?: { clientX: number }) => {
      manualClosedRef.current = false;
      if (lightboxOpenRef.current) return;
      // Moving onto the page scrollbar is not "leaving": people drag it to scroll the files.
      if (event && event.clientX >= document.documentElement.clientWidth) return;
      collapseCard();
    },
    [collapseCard],
  );

  // Button: the way to open/close on touch screens and with the keyboard.
  const toggleExpanded = useCallback(() => {
    if (expandedRef.current) {
      manualClosedRef.current = true;
      collapseCard();
    } else {
      manualClosedRef.current = false;
      expandedByHoverRef.current = false;
      rememberHeader();
      setExpanded(true);
    }
  }, [collapseCard, rememberHeader]);

  // Safety net: if the card was opened by hovering and the pointer is somewhere else
  // (for example after closing the full-screen viewer), close it on the next mouse move.
  useEffect(() => {
    if (!expanded) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !expandedByHoverRef.current) return;
      if (lightboxOpenRef.current || returningRef.current) return;
      const card = cardRef.current;
      if (!card || card.contains(event.target as Node)) return;
      handleCardLeave(event);
    };
    document.addEventListener("pointermove", onMove);
    return () => document.removeEventListener("pointermove", onMove);
  }, [expanded, handleCardLeave]);

  /* ---------- folders: hover to open, leave to go back to the parent view ---------- */

  /* Closing a folder makes the page shorter. If the "Thesis Files" cards are out of view
     (you had scrolled down into the files), first scroll back up to them, then close. */
  const closeFolder = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    if (openFolderRef.current === null || returningRef.current) return;

    const files = filesRef.current;
    if (!files) {
      setOpenFolder(null);
      return;
    }

    const collapse = () => {
      const before = files.getBoundingClientRect().top;
      flushSync(() => setOpenFolder(null));
      const delta = files.getBoundingClientRect().top - before;
      if (Math.abs(delta) > 1) jumpScroll(window.scrollY + delta);
    };

    const bar = stickyOffset();
    const rect = files.getBoundingClientRect();
    const outOfView = rect.top < bar + 8 || rect.top > window.innerHeight - 160;
    if (!outOfView) {
      collapse();
      return;
    }

    returningRef.current = true;
    const target = rect.top + window.scrollY - bar - 24;
    stopScrollRef.current = scrollSmoothThen(target, () => {
      returningRef.current = false;
      stopScrollRef.current = null;
      collapse();
    });
  }, []);

  const showFolder = useCallback((id: string) => {
    if (returningRef.current) return;
    window.clearTimeout(closeTimer.current);
    setOpenFolder(id);
  }, []);

  const activateFolder = useCallback(
    (id: string) => {
      if (!canHover() && openFolderRef.current === id) closeFolder();
      else showFolder(id);
    },
    [closeFolder, showFolder],
  );

  // Pointer leaves the "Thesis Files" area but stays inside the card: close the folder soon.
  // If it leaves the whole card, the card's own mouse-leave handles everything.
  const handleAreaLeave = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      if (lightboxOpenRef.current || returningRef.current) return;
      if (event.clientX >= document.documentElement.clientWidth) return;
      const next = event.relatedTarget;
      if (!(next instanceof Node) || !cardRef.current?.contains(next)) return;
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => {
        if (!lightboxOpenRef.current) closeFolder();
      }, 120);
    },
    [closeFolder],
  );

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

        {/* Thesis card: opens on hover, grows slightly, and on leave the page scrolls back to
            where the section started before everything collapses. */}
        <div
          ref={cardRef}
          onMouseEnter={expandCard}
          onMouseMove={expandCard}
          onMouseLeave={handleCardLeave}
          className="group/card relative z-10 origin-center transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
        >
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

            {/* Abstract with faded bottom and Read More (the button is for touch / keyboard) */}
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
                onClick={toggleExpanded}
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

                {/* Thesis Files: the three folder cards stay put; the files of the folder you
                    point at appear underneath, and disappear when the pointer leaves this area. */}
                <div
                  ref={filesRef}
                  onMouseEnter={cancelClose}
                  onMouseLeave={handleAreaLeave}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && !lightboxOpenRef.current) closeFolder();
                  }}
                >
                  <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary/80">
                    Thesis Files
                  </p>
                  <div className="grid gap-5 sm:grid-cols-3">
                    {folders.map((folder) => (
                      <FolderCard
                        key={folder.id}
                        folder={folder}
                        active={openFolder === folder.id}
                        onHover={() => showFolder(folder.id)}
                        onActivate={() => activateFolder(folder.id)}
                      />
                    ))}
                  </div>
                  {active ? <FolderPanel key={active.id} folder={active} onOpenItem={openItem} /> : null}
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