import { Badge } from "@/components/ui/badge";
import { Plane, Wind, Boxes, PlaneTakeoff, Award, ExternalLink } from "lucide-react";

const expertise = [
  {
    icon: Plane,
    title: "Aircraft Design",
    description: "Conceptual to detail-level design of fixed-wing and UAV airframes.",
    tools: ["SolidWorks", "CATIA", "XFLR5"],
  },
  {
    icon: Wind,
    title: "CFD Analysis",
    description: "Aerodynamic simulation, flow visualization, and performance prediction.",
    tools: ["ANSYS Fluent", "ANSYS CFX", "OpenFOAM"],
  },
  {
    icon: Boxes,
    title: "Finite Element Analysis",
    description: "Structural integrity, stress, and modal analysis for aerospace components.",
    tools: ["ANSYS Mechanical", "Abaqus", "MATLAB"],
  },
  {
    icon: PlaneTakeoff,
    title: "UAV / UAS Systems",
    description: "Design, build, and flight testing of unmanned aerial systems.",
    tools: ["Flight Dynamics", "Pixhawk", "Mission Planner"],
  },
];

const specialties = [
  "Aircraft Design", "Structural Analysis", "Aerodynamics", "Flight Mechanics", 
  "CAD Modeling", "FEA Analysis", "UAV Development", "MATLAB Programming",
  "Engineering Simulation", "Technical Documentation"
];

export function SkillsSection() {
  return (
    <section className="py-24 bg-[#001f3f]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] text-[#4682B4] font-medium uppercase mb-3">03 — Capabilities</p>
          <h2 className="text-4xl lg:text-5xl font-semibold font-montserrat text-white">
            Core Expertise
          </h2>
          <div className="w-16 h-px bg-[#4682B4] mt-6"></div>
          <p className="text-base text-slate-400 mt-6 max-w-2xl">
            Industry-standard tools and methodologies applied across the full aerospace engineering lifecycle.
          </p>
        </div>

        {/* 4-card focused expertise grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {expertise.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group p-6 bg-slate-900/40 border border-[#4682B4]/25 rounded-md hover:border-[#4682B4] transition-colors duration-300 flex flex-col"
              >
                <div className="w-11 h-11 border border-[#4682B4]/40 rounded-md flex items-center justify-center bg-[#001f3f] mb-5">
                  <Icon className="w-5 h-5 text-[#4682B4]" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4 flex-1">{item.description}</p>
                <ul className="space-y-1 pt-3 border-t border-[#4682B4]/15">
                  {item.tools.map((t) => (
                    <li key={t} className="text-xs font-mono text-slate-500">{t}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Specialties */}
        <div>
          <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400 mb-6">Engineering Specialties</h3>
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty) => (
              <Badge 
                key={specialty} 
                className="bg-[#001f3f] text-slate-300 border border-[#4682B4]/40 px-4 py-2 text-xs font-mono rounded-sm hover:border-[#4682B4] hover:text-white transition-colors cursor-default"
              >
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400 mb-6">Certifications</h3>
          <div className="flex flex-wrap gap-2">
            <a
              href="/certificates/CSWA-Certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#001f3f] text-slate-300 border border-[#4682B4]/40 px-4 py-2 text-xs font-mono rounded-sm hover:border-[#4682B4] hover:text-white transition-colors"
            >
              <Award className="w-3.5 h-3.5 text-[#4682B4]" />
              CSWA — Certified SOLIDWORKS Associate
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-[#4682B4] transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}