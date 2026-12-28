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
    icon: GraduationCap,
  },

];

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          {/* Logo and Name */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/20 rounded-xl flex items-center justify-center border border-accent/30">
              <Plane className="h-6 w-6 text-accent" />
            </div>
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
