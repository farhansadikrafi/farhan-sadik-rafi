import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Mail, Linkedin, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroSection() {
  const profilePhoto = "/lovable-uploads/56af87b9-253e-49a5-b1f5-acad62b022e6.png";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dark Background with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-teal-900/20 to-slate-900/20"></div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          
          {/* Left Side - Text Content */}
          <div className="space-y-8 animate-fade-in order-2 lg:order-1">
            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold font-montserrat leading-tight">
                <span className="text-white">I'm </span>
                <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                  Farhan Sadik Rafi
                </span>
                <span className="text-white">, an</span>
                <br />
                <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                  Aeronautical Engineer
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
                Passionate about aerospace technology, aircraft design, and innovative engineering solutions.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg group"
              >
                <Link to="/portfolio">
                  View My Work
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-sky-400 text-sky-400 hover:bg-sky-400/10 px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 group"
                onClick={() => window.open('/Farhan_Sadik_Rafi_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-6">
              <a
                href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 text-slate-400 hover:text-sky-400 hover:bg-sky-400/10 transition-all duration-300 hover:scale-110 rounded-lg cursor-pointer"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Farhan-Rafi-8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ResearchGate"
                className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all duration-300 hover:scale-110 rounded-lg cursor-pointer"
              >
                <GraduationCap className="h-6 w-6" />
              </a>
              <a
                href="mailto:farhan.rafi.sp@gmail.com"
                aria-label="Email"
                className="p-2 text-slate-400 hover:text-teal-400 hover:bg-teal-400/10 transition-all duration-300 hover:scale-110 rounded-lg cursor-pointer"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Side - Professional Photo */}
          <div className="relative flex justify-center animate-fade-in order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              {/* Professional Photo Container with Enhanced 3D Effects */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Enhanced Multi-layer Glow Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-400/30 to-teal-400/30 rounded-full blur-[40px] transform scale-125 animate-pulse" style={{ animationDuration: '3s' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-teal-500/20 rounded-full blur-2xl transform scale-110"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/15 to-blue-400/15 rounded-full blur-xl transform scale-105"></div>
                
                {/* 3D Shadow Layer */}
                <div className="absolute inset-2 bg-slate-900/40 rounded-full blur-lg transform translate-y-2 translate-x-1"></div>
                
                {/* Main Photo Frame with Enhanced Border */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-gradient-to-r from-sky-400/60 via-teal-400/60 to-sky-400/60 bg-slate-800/60 backdrop-blur-sm transform transition-all duration-700 hover:scale-[1.08] group-hover:border-sky-300/80 shadow-2xl">
                  {/* Inner glow border */}
                  <div className="absolute inset-0 rounded-full border-2 border-white/10"></div>
                  
                  <img 
                    src={profilePhoto} 
                    alt="Farhan Sadik Rafi - Aeronautical Engineer"
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 group-hover:contrast-105"
                    style={{ 
                      filter: 'brightness(1.05) contrast(1.1) saturate(1.1)',
                      transformOrigin: 'center center'
                    }}
                  />
                  
                  {/* Professional overlay with depth */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/5"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-teal-500/5"></div>
                </div>
                
                {/* Enhanced Status Badge */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-xl animate-pulse backdrop-blur-sm border border-white/20">
                  <span className="relative z-10">Available for Work</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-sky-400/20 to-teal-400/20 rounded-full blur-md"></div>
                </div>
                
                {/* Enhanced Floating Elements */}
                <div className="absolute -top-6 -right-6 w-4 h-4 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full animate-ping shadow-lg"></div>
                <div className="absolute -bottom-4 -left-6 w-3 h-3 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full animate-pulse shadow-lg" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-8 -left-4 w-2 h-2 bg-sky-300 rounded-full animate-pulse opacity-60" style={{ animationDelay: '2s' }}></div>
                
                {/* Subtle geometric accents */}
                <div className="absolute top-12 right-8 w-1 h-8 bg-gradient-to-b from-sky-400/30 to-transparent transform rotate-45"></div>
                <div className="absolute bottom-16 left-6 w-6 h-1 bg-gradient-to-r from-teal-400/30 to-transparent transform -rotate-45"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-sky-400 rounded-full flex justify-center opacity-60">
          <div className="w-1 h-3 bg-sky-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}