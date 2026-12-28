import type React from "react";
import {
  Instagram,
  Facebook,
  Linkedin,
  Mail,
  GraduationCap,
  BookOpen,
} from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";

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

function MotionRocketBadge() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 260, damping: 22 });
  const y = useSpring(rawY, { stiffness: 260, damping: 22 });
  const rotate = useSpring(0, { stiffness: 220, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) / 2.2;
    const offsetY = (e.clientY - rect.top - rect.height / 2) / 2.2;
    rawX.set(offsetX);
    rawY.set(offsetY);
    rotate.set(offsetX * 1.4);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rotate.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/20 rounded-xl flex items-center justify-center border border-accent/30 overflow-hidden cursor-pointer"
    >
      <motion.div
        style={{ x, y, rotate }}
        animate={{
          y: [0, -2.5, 0, 2, 0],
          rotate: [0, 3, 0, -2, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center justify-center text-accent"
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
    </div>
  );
}

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo and Name */}
          <div className="flex items-center gap-4">
            <MotionRocketBadge />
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
