import { Plane, Instagram, Facebook, Linkedin, Mail, GraduationCap } from "lucide-react";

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
    href: "https://www.linkedin.com/in/farhan-rafi-a0a0b8261",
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
];

export function Footer() {
  return (
    <footer className="py-16 bg-[#020617] border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo and Name */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30">
              <Plane className="h-6 w-6 text-cyan-400" />
            </div>
            <div className="text-center sm:text-left">
              <div className="text-slate-200 font-semibold text-lg tracking-wide">
                Farhan Sadik Rafi
              </div>
              <div className="text-slate-500 text-sm tracking-wider uppercase">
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
                className="text-slate-500 hover:text-cyan-400 transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-slate-600 tracking-wide">
            © 2026 Farhan Sadik Rafi. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
