import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Rover Arm (ARC Competition)",
    description: "Designed and developed a robotic arm system for the ARC (Autonomous Robotics Competition), featuring precise manipulation capabilities and autonomous control for complex tasks.",
    technologies: ["SolidWorks", "Arduino", "C++", "Servo Control"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Robotics & Control"
  },
  {
    title: "Whale-inspired Wing Thesis",
    description: "Research project analyzing biomimetic wing design inspired by whale fin structures, studying aerodynamic efficiency improvements through nature-inspired engineering solutions.",
    technologies: ["ANSYS CFX", "SolidWorks", "MATLAB", "Biomimetics"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Aerodynamics Research"
  },
  {
    title: "UAV Hybrid Drone",
    description: "Development of a hybrid UAV system combining fixed-wing and multirotor capabilities for enhanced flight versatility and mission adaptability in various operational scenarios.",
    technologies: ["CATIA", "Flight Dynamics", "Control Systems", "Hybrid Design"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "UAV Development"
  },
  {
    title: "ANSYS Structural Simulations",
    description: "Comprehensive finite element analysis projects using ANSYS for aerospace structures, including stress analysis, fatigue assessment, and optimization of aircraft components.",
    technologies: ["ANSYS Mechanical", "FEA", "Structural Analysis", "Optimization"],
    image: "/placeholder.svg",
    githubUrl: "#",
    liveUrl: "#",
    category: "Structural Engineering"
  }
];

export function ProjectsSection() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-montserrat text-slate-900 dark:text-white mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-6 max-w-2xl mx-auto">
            A showcase of my aerospace engineering projects and technical innovations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={project.title} className="group bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
              <div className="aspect-video bg-slate-100 dark:bg-slate-700 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-sky-500 to-teal-500 text-white border-none">
                    {project.category}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <CardTitle className="text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors text-xl">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 group/btn border-slate-300 dark:border-slate-600 hover:border-sky-400 hover:text-sky-600"
                  >
                    <Github className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Code
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 group/btn bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white"
                  >
                    <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            asChild
            variant="outline" 
            size="lg" 
            className="group border-sky-400 text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-900/20"
          >
            <Link to="/portfolio">
              View All Projects
              <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}