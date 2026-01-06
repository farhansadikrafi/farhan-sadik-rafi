import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Box, Calculator, Zap, Plane, Cpu } from "lucide-react";

const skills = [
  { name: "SolidWorks", icon: Box, description: "3D CAD Design & Modeling" },
  { name: "ANSYS", icon: Calculator, description: "Finite Element Analysis" },
  { name: "CATIA", icon: Wrench, description: "Advanced CAD Design" },
  { name: "MATLAB/Simulink", icon: Cpu, description: "Programming & Simulation" },
  { name: "UAV Systems", icon: Plane, description: "Drone Design & Control" },
  { name: "CFD Analysis", icon: Zap, description: "Computational Fluid Dynamics" },
];

const specialties = [
  "Aircraft Design", "Structural Analysis", "Aerodynamics", "Flight Mechanics", 
  "CAD Modeling", "FEA Analysis", "UAV Development", "MATLAB Programming",
  "Engineering Simulation", "Technical Documentation"
];

export function SkillsSection() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-montserrat text-white mb-6">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto">
            Technical proficiency in industry-standard aerospace engineering tools and methodologies
          </p>
        </div>

        {/* Core Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((skill, index) => (
            <Card key={skill.name} className="bg-slate-800/50 border-slate-700 group hover:border-sky-400/50 transition-all duration-300 hover:transform hover:scale-105">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-r from-sky-500/20 to-teal-500/20 rounded-2xl flex items-center justify-center group-hover:from-sky-500/30 group-hover:to-teal-500/30 transition-all duration-300">
                    <skill.icon className="h-8 w-8 text-sky-400" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{skill.name}</h3>
                <p className="text-slate-400 text-sm">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Specialties */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-white mb-8">Engineering Specialties</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {specialties.map((specialty, index) => (
              <Badge 
                key={specialty} 
                className="bg-slate-800/80 text-slate-300 border-slate-600 px-6 py-3 text-sm hover:bg-gradient-to-r hover:from-sky-500/20 hover:to-teal-500/20 hover:border-sky-400/50 hover:text-white transition-all duration-300 hover:scale-110 cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {specialty}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}