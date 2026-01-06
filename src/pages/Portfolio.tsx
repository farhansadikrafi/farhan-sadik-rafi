import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Calendar, ExternalLink, Github } from "lucide-react";

const researchPapers = [
  {
    title: "Biomimetic Wing Design: Aerodynamic Analysis of Whale Fin-Inspired Aircraft Surfaces",
    abstract: "This research investigates the aerodynamic properties of tubercle-inspired leading edges derived from humpback whale pectoral fins. Through computational fluid dynamics simulations and wind tunnel validation, we demonstrate improved stall characteristics and enhanced lift-to-drag ratios at high angles of attack.",
    publishedDate: "March 2024",
    paperUrl: "#",
  },
  {
    title: "Optimization of Hybrid UAV Transition Dynamics Using Machine Learning Control Systems",
    abstract: "A novel approach to managing the complex transition phase between hover and forward flight in hybrid VTOL aircraft. Our machine learning-based control system reduces transition time by 40% while maintaining stability margins, validated through extensive flight testing.",
    publishedDate: "November 2023",
    paperUrl: "#",
  },
];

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

export default function Portfolio() {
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
      <section className="py-16 relative">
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
              Academic publications and research contributions to the aerospace field
            </p>
          </div>

          {/* Research Cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            {researchPapers.map((paper, index) => (
              <Card 
                key={index} 
                className="group bg-slate-900/80 border-2 border-slate-700 hover:border-sky-500/50 transition-all duration-300 overflow-hidden relative"
              >
                {/* Gradient accent border on top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-teal-500"></div>
                
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2 text-sky-400 text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{paper.publishedDate}</span>
                  </div>
                  <CardTitle className="text-white text-xl leading-tight group-hover:text-sky-400 transition-colors">
                    {paper.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-slate-400 leading-relaxed mb-6">
                    {paper.abstract}
                  </CardDescription>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white group/btn"
                  >
                    <FileText className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Read Paper
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Projects Section */}
      <section className="py-16 bg-slate-900">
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
