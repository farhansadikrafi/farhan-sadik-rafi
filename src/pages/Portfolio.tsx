import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, ExternalLink, Github, Award, GraduationCap, Download, Briefcase, Clock, BadgeCheck, Globe } from "lucide-react";
import tubercledWingPaper from "@/assets/conventional-bio-inspired-tubercled-wing-paper.pdf.asset.json";
import modalDeformation from "@/assets/simulations/modal-17841.asset.json";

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

const secondResearch = {
  title: "Computational Analysis of Aerodynamic Performance in Conventional and Bio-Inspired Tubercled Aircraft Wings",
  authors: "Farhan Sadik Rafi, Mehrab Hossen, Sifat Perves",
  publishedDate: "2026",
  doi: "10.38032/scse.2026.4.65",
  paperUrl: tubercledWingPaper.url,
  conference: "SciEn Conference Series: Engineering",
};

const projects = [
  {
    title: "Rover Arm (ARC Competition)",
    description: "Designed and developed a robotic arm system for the ARC competition, featuring precise manipulation capabilities and autonomous control.",
    technologies: ["SolidWorks", "Arduino", "C++", "Servo Control"],
    image: "/placeholder.svg",
    githubUrl: "mailto:farhan.rafi.sp@gmail.com?subject=Request%20for%20Rover%20Arm%20project%20proof",
    liveUrl: "mailto:farhan.rafi.sp@gmail.com?subject=Request%20for%20Rover%20Arm%20project%20details",
    category: "Robotics & Control",
  },
  {
    title: "Whale-inspired Wing Thesis",
    description: "Research project analyzing biomimetic wing design inspired by whale fin structures for aerodynamic efficiency improvements.",
    technologies: ["ANSYS CFX", "SolidWorks", "MATLAB", "Biomimetics"],
    image: "/placeholder.svg",
    githubUrl: "/thesis/Farhan_Thesis_2025.pdf",
    liveUrl: tubercledWingPaper.url,
    category: "Aerodynamics Research",
  },
  {
    title: "UAV Hybrid Drone",
    description: "Development of a hybrid UAV system combining fixed-wing and multirotor capabilities for enhanced flight versatility.",
    technologies: ["CATIA", "Flight Dynamics", "Control Systems", "Hybrid Design"],
    image: "/placeholder.svg",
    githubUrl: "/certificates/AIAA-DBF-Certificate.pdf",
    liveUrl: "https://www.aiaa.org/dbf",
    category: "UAV Development",
  },
  {
    title: "ANSYS Structural Simulations",
    description: "Comprehensive finite element analysis projects using ANSYS for aerospace structures and stress optimization.",
    technologies: ["ANSYS Mechanical", "FEA", "Structural Analysis", "Optimization"],
    image: "/placeholder.svg",
    githubUrl: "/thesis/Farhan_Thesis_2025.pdf",
    liveUrl: modalDeformation.url,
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
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <div className="pt-24 pb-12 bg-gradient-to-b from-background via-secondary to-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            My <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my research contributions and engineering projects in aerospace technology
          </p>
        </div>
      </div>

      {/* Featured Research Section */}
      <section id="featured-research" className="py-16 relative scroll-mt-24">
        {/* Distinctive background */}
        <div className="absolute inset-0 bg-secondary/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
        
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured Research
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Undergraduate thesis and published research contributions to the aerospace field
            </p>
          </div>

          {/* Featured Thesis Card */}
          <Card className="group bg-background/90 border-2 border-accent/30 hover:border-accent/60 transition-all duration-500 overflow-hidden relative mb-10 shadow-aerospace shadow-aerospace">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent/20 via-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-accent via-primary to-accent"></div>

            <CardHeader className="pb-4 relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-accent text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredThesis.date}</span>
                </div>
                <Badge className="bg-gradient-to-r from-accent to-primary text-foreground border-none flex items-center gap-1.5 px-3 py-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {featuredThesis.badge}
                </Badge>
              </div>
              <CardTitle className="text-foreground text-xl lg:text-2xl leading-tight group-hover:text-accent transition-colors font-semibold">
                {featuredThesis.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="relative">
              <CardDescription className="text-muted-foreground leading-relaxed mb-6 text-sm lg:text-base">
                {featuredThesis.abstract}
              </CardDescription>

              <div className="flex flex-wrap gap-2 mb-6">
                {featuredThesis.highlights.map((h) => (
                  <Badge
                    key={h}
                    variant="outline"
                    className="text-xs border-accent/40 text-accent bg-accent/5"
                  >
                    {h}
                  </Badge>
                ))}
              </div>

              <div className="flex justify-center">
                <Button
                  asChild
                  className="bg-gradient-to-r from-accent to-primary hover:from-accent hover:to-primary text-foreground shadow-aerospace transition-all duration-300"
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
          <Card className="group bg-background/90 border-2 border-primary/30 hover:border-primary/60 transition-all duration-500 overflow-hidden relative mb-10 shadow-aerospace shadow-aerospace">
            {/* Animated glowing border effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            
            {/* Gradient accent border on top */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary"></div>
            
            <CardHeader className="pb-4 relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-primary text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredResearch.publishedDate}</span>
                </div>
                <Badge className="bg-gradient-to-r from-primary to-accent text-foreground border-none flex items-center gap-1.5 px-3 py-1">
                  <Award className="w-3.5 h-3.5" />
                  {featuredResearch.conference}
                </Badge>
              </div>
              <CardTitle className="text-foreground text-xl lg:text-2xl leading-tight group-hover:text-primary transition-colors font-semibold">
                {featuredResearch.title}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="relative">
              <CardDescription className="text-muted-foreground leading-relaxed mb-6 text-sm lg:text-base">
                {featuredResearch.abstract}
              </CardDescription>
              
              <div className="flex justify-center">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-foreground group/btn shadow-aerospace transition-all duration-300"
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

          <Card className="group bg-background/90 border-2 border-primary/30 hover:border-primary/60 transition-all duration-500 overflow-hidden relative mb-10 shadow-aerospace shadow-aerospace">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary"></div>
            <CardHeader className="pb-4 relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center gap-2 text-primary text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{secondResearch.publishedDate}</span>
                </div>
                <Badge className="bg-gradient-to-r from-primary to-accent text-foreground border-none flex items-center gap-1.5 px-3 py-1">
                  <Award className="w-3.5 h-3.5" />
                  {secondResearch.conference}
                </Badge>
              </div>
              <CardTitle className="text-foreground text-xl lg:text-2xl leading-tight group-hover:text-primary transition-colors font-semibold">
                {secondResearch.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <CardDescription className="text-muted-foreground leading-relaxed mb-3 text-sm lg:text-base">
                Authors: {secondResearch.authors}
              </CardDescription>
              <p className="text-muted-foreground mb-6 font-mono text-xs break-words">DOI: {secondResearch.doi}</p>
              <div className="flex justify-center">
                <Button
                  asChild
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-foreground group/btn shadow-aerospace transition-all duration-300"
                >
                  <a href={secondResearch.paperUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Download Full Paper (PDF)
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
        <div className="absolute inset-0 bg-background"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-primary/5"></div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Hands-on industry exposure in aviation and space technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, idx) => {
              const isSky = exp.accent === "sky";
              const borderClass = isSky
                ? "border-primary/30 hover:border-primary/60 shadow-aerospace shadow-aerospace"
                : "border-accent/30 hover:border-accent/60 shadow-aerospace shadow-aerospace";
              const stripClass = isSky
                ? "bg-gradient-to-r from-primary via-accent to-primary"
                : "bg-gradient-to-r from-accent via-primary to-accent";
              const glowClass = isSky
                ? "from-primary/20 via-accent/20 to-primary/20"
                : "from-accent/20 via-primary/20 to-accent/20";
              const iconColor = isSky ? "text-primary" : "text-accent";
              const titleHover = isSky ? "group-hover:text-primary" : "group-hover:text-accent";
              const badgeGrad = isSky
                ? "from-primary to-accent"
                : "from-accent to-primary";
              const btnGrad = isSky
                ? "from-primary to-accent hover:from-primary hover:to-accent shadow-primary/25 hover:shadow-primary/40"
                : "from-accent to-primary hover:from-accent hover:to-primary shadow-accent/25 hover:shadow-accent/40";

              return (
                <Card
                  key={exp.company}
                  className={`group bg-background/90 border-2 ${borderClass} transition-all duration-500 overflow-hidden relative animate-fade-in`}
                  style={{ animationDelay: `${idx * 120}ms` }}
                >
                  <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${glowClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}></div>
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${stripClass}`}></div>

                  <CardHeader className="pb-4 relative">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg bg-secondary/80 ${iconColor}`}>
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <CardTitle className={`text-foreground text-lg lg:text-xl leading-tight ${titleHover} transition-colors font-semibold`}>
                        {exp.company}
                      </CardTitle>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={`bg-gradient-to-r ${badgeGrad} text-foreground border-none px-3 py-1`}>
                        {exp.role}
                      </Badge>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{exp.duration}</span>
                      </div>
                      {exp.certificate && (
                        <Badge variant="outline" className="border-accent/40 text-accent bg-accent/10 flex items-center gap-1">
                          <BadgeCheck className="w-3.5 h-3.5" />
                          Certificate Obtained
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 italic">{exp.subRole}</p>
                  </CardHeader>

                  <CardContent className="relative">
                    <CardDescription className="text-muted-foreground leading-relaxed mb-6 text-sm lg:text-base">
                      {exp.details}
                    </CardDescription>

                    <div className="flex justify-center">
                      <Button
                        asChild
                        className={`bg-gradient-to-r ${btnGrad} text-foreground shadow-lg transition-all duration-300`}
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
      <section id="technical-projects" className="py-16 bg-background scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Technical Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              Engineering projects showcasing practical applications and innovations
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="group bg-secondary border-border hover:border-primary/30 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-video bg-secondary relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-to-r from-primary to-accent text-foreground border-none">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader className="pb-4">
                  <CardTitle className="text-foreground group-hover:text-primary transition-colors text-xl">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="outline" 
                        className="text-xs border-border text-muted-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button asChild variant="outline" size="sm" className="flex-1 border-border text-muted-foreground hover:border-primary hover:text-primary">
                      <a
                        href={project.githubUrl}
                        target={project.githubUrl.startsWith("mailto:") ? undefined : "_blank"}
                        rel={project.githubUrl.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        aria-label={`Code or proof for ${project.title}`}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button asChild size="sm" className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary hover:to-accent text-foreground">
                      <a href={project.liveUrl} target={project.liveUrl.startsWith("mailto:") ? undefined : "_blank"} rel={project.liveUrl.startsWith("mailto:") ? undefined : "noopener noreferrer"}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Details
                      </a>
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
