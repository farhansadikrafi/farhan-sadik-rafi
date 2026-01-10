import { Heart, Plane, Instagram, Facebook, Linkedin, Mail, GraduationCap } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/farhansadik_rafi",
    icon: Instagram,
    hoverColor: "hover:text-pink-400",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/1GXU86UzLk/",
    icon: Facebook,
    hoverColor: "hover:text-blue-400",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/farhan-rafi-a0a0b8261",
    icon: Linkedin,
    hoverColor: "hover:text-sky-400",
  },
  {
    name: "Email",
    href: "mailto:farhan.rafi.sp@gmail.com",
    icon: Mail,
    hoverColor: "hover:text-teal-400",
  },
  {
    name: "ResearchGate",
    href: "https://www.researchgate.net/profile/Farhan-Rafi-8",
    icon: GraduationCap,
    hoverColor: "hover:text-emerald-400",
  },
];

export function Footer() {
  return (
    <footer className="py-12 bg-slate-800 border-t border-slate-700">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Logo and Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-teal-500 rounded-lg flex items-center justify-center">
              <Plane className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="text-white font-semibold">Farhan Sadik Rafi</div>
              <div className="text-slate-400 text-sm">Aeronautical Engineer</div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className={`text-slate-400 ${social.hoverColor} transition-all duration-300 hover:scale-110`}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>© 2024 • Made with</span>
            <Heart className="h-4 w-4 text-red-400 fill-current" />
            <span>for aerospace innovation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}