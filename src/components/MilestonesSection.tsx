import { Plane, FileText, Wrench, Satellite, Award, ExternalLink, FileDown } from "lucide-react";

const milestones = [
  {
    icon: Plane,
    title: "AIAA DBF International Competition",
    org: "AIAA — American Institute of Aeronautics & Astronautics",
    duration: "3-Year Tenure",
    description: "Represented MIST internationally in design, build, and flight performance of competition UAVs.",
    url: "https://www.aiaa.org/dbf",
    certificate: true,
    certificateUrl: "/certificates/AIAA-DBF-Certificate.pdf",
  },
  {
    icon: FileText,
    title: "AIAA International Conference",
    org: "Author & Presenter",
    duration: "Published",
    description: "Co-authored and presented research on Aero-Structural Wing Analysis using CFD and FEA methods.",
    url: "https://arc.aiaa.org/",
  },
  {
    icon: Wrench,
    title: "US-Bangla Airlines",
    org: "Maintenance Intern",
    duration: "1 Month",
    description: "Hands-on exposure to aircraft maintenance procedures and airline engineering operations.",
    url: "https://usbair.com/",
  },
  {
    icon: Satellite,
    title: "Bangladesh Satellite Company Ltd. (BSCL)",
    org: "Engineering Intern · Certificate Obtained",
    duration: "1 Month",
    description: "Worked on satellite communications systems and ground-segment operations.",
    url: "https://bscl.portal.gov.bd/",
  },
  {
    icon: Award,
    title: "Certified SOLIDWORKS Associate (CSWA)",
    org: "Dassault Systèmes · SOLIDWORKS",
    duration: "Credential ID: C-HCNXBEU5PA",
    description: "Professional certification validating proficiency in 3D parametric modeling, assemblies, and engineering drawings using SOLIDWORKS.",
    url: "https://www.solidworks.com/certifications",
    certificate: true,
    certificateUrl: "/certificates/CSWA-Certificate.pdf",
  },
];

export function MilestonesSection() {
  return (
    <section id="milestones" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] text-[#4682B4] font-medium uppercase mb-3">02 — Experience</p>
          <h2 className="text-4xl lg:text-5xl font-semibold font-montserrat text-white">
            Professional Milestones
          </h2>
          <div className="w-16 h-px bg-[#4682B4] mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {milestones.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="group relative flex gap-5 p-6 bg-slate-900/40 border border-[#4682B4]/25 rounded-md hover:border-[#4682B4] transition-colors duration-300"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#4682B4] opacity-0 group-hover:opacity-100 transition-opacity rounded-l-md" />
                <div className="flex-shrink-0 w-12 h-12 border border-[#4682B4]/40 rounded-md flex items-center justify-center bg-[#001f3f]">
                  <Icon className="w-5 h-5 text-[#4682B4]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h3 className="text-lg font-semibold text-white leading-snug">{m.title}</h3>
                    <a
                      href={m.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${m.title}`}
                      className="flex-shrink-0 mt-1"
                    >
                      <ExternalLink className="w-4 h-4 text-slate-500 hover:text-[#4682B4] transition-colors" />
                    </a>
                  </div>
                  <p className="text-sm text-[#4682B4] font-mono mb-1">{m.org}</p>
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{m.duration}</p>
                    {m.certificate && (
                      <span className="text-[10px] tracking-wider uppercase px-2 py-0.5 border border-[#4682B4]/60 bg-[#001f3f] text-[#4682B4] rounded-sm font-mono">
                        Certificate Obtained
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{m.description}</p>
                  {m.certificateUrl && (
                    <a
                      href={m.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-xs font-mono uppercase tracking-wider text-[#4682B4] hover:text-white border border-[#4682B4]/40 hover:border-[#4682B4] px-3 py-1.5 rounded-sm transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      View Certificate
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}