import type React from "react";
import { useRef } from "react";
import {
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/farhansadik_rafi",
    icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1GXU86UzLk/",
    icon: Facebook,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/farhan-sadik-rafi",
    icon: Linkedin,
  },
  {
    name: "Email",
    href: "mailto:farhan.rafi.sp@gmail.com",
    icon: Mail,
  },
  {
    name: "ResearchGate",
    href: "https://www.researchgate.net/profile/Farhan-Rafi-8",
    icon: GraduationCap,
  },
  {
    name: "ORCID",
    href: "https://orcid.org/0009-0003-4096-877X",
    icon: BookOpen,
  },
];

interface MotionRocketBadgeProps {
  footerRef: React.RefObject<HTMLElement | null>;
  pointerX: ReturnType<typeof useMotionValue<number>>;
  pointerY: ReturnType<typeof useMotionValue<number>>;
  pointerActive: ReturnType<typeof useMotionValue<number>>;
}

function MotionRocketBadge({
  footerRef,
  pointerX,
  pointerY,
  pointerActive,
}: MotionRocketBadgeProps) {
  const springConfig = { stiffness: 180, damping: 18, mass: 0.7 };

  const followX = useSpring(
    useTransform(pointerX, (v) => v * 14),
    springConfig
  );
  const followY = useSpring(
    useTransform(pointerY, (v) => v * 10),
    springConfig
  );
  const tilt = useSpring(
    useTransform(pointerX, (v) => v * 22),
    { stiffness: 200, damping: 20 }
  );

  return (
    <div className="relative w-12 h-12 rounded-xl flex items-center justify-center border border-accent/25 bg-transparent">
      <motion.div
        drag
        dragConstraints={footerRef}
        dragElastic={0.35}
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
        whileDrag={{ scale: 1.12, cursor: "grabbing" }}
        style={{ x: followX, y: followY, rotate: tilt }}
        className="flex items-center justify-center text-accent/90 cursor-grab touch-none select-none"
      >
        <motion.div
          animate={{
            y: [0, -2.5, 0, 2, 0],
            rotate: [0, 3, 0, -2, 0],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center justify-center"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
          </svg>
        </motion.div>
      </motion.div>

      <motion.span
        aria-hidden="true"
        style={{ opacity: useTransform(pointerActive, [0, 1], [0.25, 0.65]) }}
        className="pointer-events-none absolute -bottom-1 w-6 h-1 rounded-full bg-accent/30 blur-[1px]"
      />
    </div>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointerActive = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
    pointerActive.set(1);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    pointerActive.set(0);
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-16 bg-background border-t border-border/50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo and Name */}
          <div className="flex items-center gap-4">
            <MotionRocketBadge
              footerRef={footerRef}
              pointerX={pointerX}
              pointerY={pointerY}
              pointerActive={pointerActive}
            />
            <div className="text-center sm:text-left">
              <div className="text-foreground font-semibold text-lg tracking-wide">
                Farhan Sadik Rafi
              </div>
              <div className="text-muted-foreground text-sm tracking-wider uppercase">
                Aeronautical Engineer
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110 hover:drop-shadow-aerospace"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground tracking-wide">
            © {new Date().getFullYear()} Farhan Sadik Rafi
          </div>
        </div>
      </div>
    </footer>
  );
}
