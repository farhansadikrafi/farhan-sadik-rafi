import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, ExternalLink, Github, Award, GraduationCap, Download, Briefcase, Clock, BadgeCheck, Globe } from "lucide-react";

const featuredThesis = {
  title: "Analyzing Aero-Structural Behavior of Conventional Aircraft Wings Through Computational Approach and Experimental Validation",
  abstract: "Aircraft wings are essential for lift generation and control during flight. This thesis presents a comprehensive investigation of aero-structural characteristics of conventional aircraft wings using Computational Fluid Dynamics (CFD) and Finite Element Analysis (FEA). A special emphasis is given to bio-inspired modifications to enhance aerodynamic efficiency and structural integrity. Experimental validation is conducted through wind tunnel testing to confirm simulation outcomes and design improvements.",
  date: "2025",
  badge: "B.Sc. Thesis — MIST",
  pdfUrl: "/thesis/Farhan_Thesis_2025.pdf",
  highlights: ["CFD Analysis", "FEA Simulation", "Bio-Inspired Design", "Wind Tunnel Validation"],
};

const featuredResearch = {
  title: "A Mathematical Model for Capillary Evaporation and Cooling in Micropillar Arrays Under Ambient Conditions",
  abstract: "This work introduces an innovative thermally driven heat removal system using vertically arrayed micropillars. By leveraging capillary action and the high latent heat of vaporization, the system manages extreme thermal power densities (up to 1,500 W/cm²). Using multi-scale modeling in COMSOL/ANSYS, the research optimizes micropillar geometry (20μm diameter) to exceed aerospace industry standards for heat flux management and improve Overall Size, Weight, and Power (SWaP) efficiency.",
  publishedDate: "12 Dec 2025",
  paperUrl: "https://arc.aiaa.org/doi/10.2514/6.2025-105282",
  conference: "AIAA Conference Paper",
};

const projects = [
  {
    title: "Rover Arm (ARC Competition)",
    description: "Designed and developed a robotic arm system for the ARC competition, featuring precise manipulation capabilities and autonomous control.",
    technologies: ["SolidWorks", "Arduino", "C++", "Servo Control"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Robotics & Control",
  },
  {
    title: "Whale-inspired Wing Thesis",
    description: "Research project analyzing biomimetic wing design inspired by whale fin structures for aerodynamic efficiency improvements.",
    technologies: ["ANSYS CFX", "SolidWorks", "MATLAB", "Biomimetics"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Aerodynamics Research",
  },
  {
    title: "UAV Hybrid Drone",
    description: "Development of a hybrid UAV system combining fixed-wing and multirotor capabilities for enhanced flight versatility.",
    technologies: ["CATIA", "Flight Dynamics", "Control Systems", "Hybrid Design"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "UAV Development",
  },
  {
    title: "ANSYS Structural Simulations",
    description: "Comprehensive finite element analysis projects using ANSYS for aerospace structures and stress optimization.",
    technologies: ["ANSYS Mechanical", "FEA", "Structural Analysis", "Optimization"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Structural Engineering",
  },
];

const experiences = [
  {
    company: "US-Bangla Airlines",
    role: "Undergraduate Intern",
    subRole: "Mandatory University Internship",
    duration: "1 Month",
    details:
      "Gained hands-on experience in aircraft maintenance and airline operations within a leading private airline in Bangladesh. Focused on practical application of aeronautical engineering principles.",
    url: "https://usbair.com/",
    accent: "sky" as const,
    certificate: false,
  },
  {
    company: "Bangladesh Satellite Company Limited (BSCL)",
    role: "Engineering Intern",
    subRole: "Satellite Communications & Space Technology",
    duration: "1 Month",
    details:
      "Completed a specialized internship at the national satellite regulatory and operating body. Focused on satellite communications and space technology operations.",
    url: "https://bscl.portal.gov.bd/",
    accent: "teal" as const,
    certificate: true,
  },
];

export default function Portfolio() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.slice(1);
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, []);
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      
      {/* Hero Header */}
      <div className="pt-24 pb-12 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explore my research contributions and engineering projects in aerospace technology
          </p>
        </div>
      </div>

      {/* Featured Research Section */}
      <section id="featured-research" className="py-16 relative scroll-mt-24">
        {/* Distinctive background */}
        <div className="absolute inset-0 bg-slate-800/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 via-transparent to-teal-500/5"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Featured Research
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Undergraduate thesis and published research contributions to the aerospace field
            </p>
          </div>

          {/* Featured Thesis Card */}
          <Card className="group bg-slate-900/90 border-2 border-teal-500/30 hover:border-teal-400/60 transition-all duration-500 overflow-hidden relative mb-10 shadow-[0_0_30px_rgba(20,184,166,0.15)] hover:shadow-[0_0_50px_rgba(20,184,166,0.25)]">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-teal-500/20 via-sky-500/20 to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-400 via-sky-400 to-teal-400"></div>

            <CardHeader className="pb-4 relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-teal-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredThesis.date}</span>
                </div>
                <Badge className="bg-gradient-to-r from-teal-600 to-sky-600 text-white border-none flex items-center gap-1.5 px-3 py-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {featuredThesis.badge}
                </Badge>
              </div>
              <CardTitle className="text-white text-xl lg:text-2xl leading-tight group-hover:text-teal-300 transition-colors font-semibold">
                {featuredThesis.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="relative">
              <CardDescription className="text-slate-300 leading-relaxed mb-6 text-sm lg:text-base">
                {featuredThesis.abstract}
              </CardDescription>

              <div className="flex flex-wrap gap-2 mb-6">
                {featuredThesis.highlights.map((h) => (
                  <Badge
                    key={h}
                    variant="outline"
                    className="text-xs border-teal-500/40 text-teal-200 bg-teal-500/5"
                  >
                    {h}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-center">
                <Button
                  asChild
                  className="bg-gradient-to-r from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 text-white shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all duration-300"
                >
                  <a href={featuredThesis.pdfUrl} target="_blank" rel="noopener noreferrer">
                    <FileText className="w-4 h-4 mr-2" />
                    View Thesis
                    <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-70" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Featured Research Card - Premium Styling */}
          <Card className="group bg-slate-900/90 border-2 border-sky-500/30 hover:border-sky-400/60 transition-all duration-500 overflow-hidden relative mb-10 shadow-[0_0_30px_rgba(14,165,233,0.15)] hover:shadow-[0_0_50px_rgba(14,165,233,0.25)]">
            {/* Animated glowing border effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-sky-500/20 via-teal-500/20 to-sky-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            
            {/* Gradient accent border on top */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-sky-400 via-teal-400 to-sky-400"></div>
            
            <CardHeader className="pb-4 relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-sky-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredResearch.publishedDate}</span>
                </div>
                <Badge className="bg-gradient-to-r from-sky-600 to-teal-600 text-white border-none flex items-center gap-1.5 px-3 py-1">
                  <Award className="w-3.5 h-3.5" />
                  {featuredResearch.conference}
                </Badge>
              </div>
              <CardTitle className="text-white text-xl lg:text-2xl leading-tight group-hover:text-sky-400 transition-colors font-semibold">
                {featuredResearch.title}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="relative">
              <CardDescription className="text-slate-300 leading-relaxed mb-6 text-sm lg:text-base">
                {featuredResearch.abstract}
              </CardDescription>
              
              <div className="flex justify-center">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white group/btn shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300"
                >
                  <a href={featuredResearch.paperUrl} target="_blank" rel="noopener noreferrer">
                    <FileText className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    View Paper
                    <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-70" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* Professional Experience Section */}
      <section id="experience" className="py-16 relative scroll-mt-24">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-sky-500/5"></div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Hands-on industry exposure in aviation and space technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, idx) => {
              const isSky = exp.accent === "sky";
              const borderClass = isSky
                ? "border-sky-500/30 hover:border-sky-400/60 shadow-[0_0_30px_rgba(14,165,233,0.15)] hover:shadow-[0_0_50px_rgba(14,165,233,0.25)]"
                : "border-teal-500/30 hover:border-teal-400/60 shadow-[0_0_30px_rgba(20,184,166,0.15)] hover:shadow-[0_0_50px_rgba(20,184,166,0.25)]";
              const stripClass = isSky
                ? "bg-gradient-to-r from-sky-400 via-teal-400 to-sky-400"
                : "bg-gradient-to-r from-teal-400 via-sky-400 to-teal-400";
              const glowClass = isSky
                ? "from-sky-500/20 via-teal-500/20 to-sky-500/20"
                : "from-teal-500/20 via-sky-500/20 to-teal-500/20";
              const iconColor = isSky ? "text-sky-400" : "text-teal-400";
              const titleHover = isSky ? "group-hover:text-sky-300" : "group-hover:text-teal-300";
              const badgeGrad = isSky
                ? "from-sky-600 to-teal-600"
                : "from-teal-600 to-sky-600";
              const btnGrad = isSky
                ? "from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 shadow-sky-500/25 hover:shadow-sky-500/40"
                : "from-teal-500 to-sky-500 hover:from-teal-600 hover:to-sky-600 shadow-teal-500/25 hover:shadow-teal-500/40";

              return (
                <Card
                  key={exp.company}
                  className={`group bg-slate-900/90 border-2 ${borderClass} transition-all duration-500 overflow-hidden relative animate-fade-in`}
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${glowClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}></div>
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${stripClass}`}></div>

                  <CardHeader className="pb-4 relative">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg bg-slate-800/80 ${iconColor}`}>
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <CardTitle className={`text-white text-lg lg:text-xl leading-tight ${titleHover} transition-colors font-semibold`}>
                        {exp.company}
                      </CardTitle>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={`bg-gradient-to-r ${badgeGrad} text-white border-none px-3 py-1`}>
                        {exp.role}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exp.duration}</span>
                      </div>
                      {exp.certificate && (
                        <Badge variant="outline" className="border-emerald-500/40 text-emerald-300 bg-emerald-500/10 flex items-center gap-1">
                          <BadgeCheck className="w-3.5 h-3.5" />
                          Certificate Obtained
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-2 italic">{exp.subRole}</p>
                  </CardHeader>

                  <CardContent className="relative">
                    <CardDescription className="text-slate-300 leading-relaxed mb-6 text-sm lg:text-base">
                      {exp.details}
                    </CardDescription>

                    <div className="flex justify-center">
                      <Button
                        asChild
                        className={`bg-gradient-to-r ${btnGrad} text-white shadow-lg transition-all duration-300`}
                      >
                        <a href={exp.url} target="_blank" rel="noopener noreferrer">
                          <Globe className="w-4 h-4 mr-2" />
                          Visit Website
                          <ExternalLink className="w-3.5 h-3.5 ml-2 opacity-70" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Projects Section */}
      <section id="technical-projects" className="py-16 bg-slate-900 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Technical Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              Engineering projects showcasing practical applications and innovations
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="group bg-slate-800 border-slate-700 hover:border-sky-500/30 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-video bg-slate-700 relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-sky-500 to-teal-500 text-white border-none">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <CardTitle className="text-white group-hover:text-sky-400 transition-colors text-xl">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-slate-400 line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline" 
                        className="text-xs border-slate-600 text-slate-400"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 border-slate-600 text-slate-300 hover:border-sky-400 hover:text-sky-400"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
