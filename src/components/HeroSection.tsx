import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Mail, Linkedin, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { Aerospace3DBackground } from "./Aerospace3DBackground";

export function HeroSection() {
  const profilePhoto = "/lovable-uploads/56af87b9-253e-49a5-b1f5-acad62b022e6.png";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Premium 3D Aerospace Background */}
      <Aerospace3DBackground />

      {/* Content Container with Glassmorphism */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          
          {/* Left Side - Text Content with Glassmorphism */}
          <div className="space-y-8 animate-fade-in order-2 lg:order-1">
            {/* Glassmorphism Card for Text */}
            <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-slate-900/40 border border-white/10 shadow-2xl">
              {/* Subtle inner glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 via-transparent to-teal-500/5 pointer-events-none" />
              
              {/* Main Headline */}
              <div className="space-y-6 relative z-10">
                <h1 className="text-5xl lg:text-7xl font-bold font-montserrat leading-tight">
                  <span className="text-white drop-shadow-lg">I'm </span>
                  <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
                    Farhan Sadik Rafi
                  </span>
                  <span className="text-white drop-shadow-lg">, an</span>
                  <br />
                  <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg">
                    Aeronautical Engineer
                  </span>
                </h1>
                
                <p className="text-xl text-slate-300 max-w-2xl leading-relaxed drop-shadow-md">
                  Passionate about aerospace technology, aircraft design, and innovative engineering solutions.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 relative z-10">
                <Button 
                  asChild
                  size="lg" 
                  className="bg-gradient-to-r from-sky-500 to-teal-500 hover:from-sky-600 hover:to-teal-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] group"
                >
                  <Link to="/portfolio">
                    View My Work
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-sky-400/50 text-sky-400 hover:bg-sky-400/10 hover:border-sky-400 px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(14,165,233,0.2)] group backdrop-blur-sm"
                  onClick={() => window.open('/Farhan_Sadik_Rafi_Resume.pdf', '_blank')}
                >
                  <Download className="mr-2 group-hover:scale-110 transition-transform" />
                  Download Resume
                </Button>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 pt-6 relative z-10">
                <a
                  href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3 text-slate-400 hover:text-sky-400 hover:bg-sky-400/10 transition-all duration-300 hover:scale-110 rounded-xl cursor-pointer backdrop-blur-sm border border-transparent hover:border-sky-400/30"
                >
                  <Linkedin className="h-6 w-6" />
                </a>
                <a
                  href="https://www.researchgate.net/profile/Farhan-Rafi-8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ResearchGate"
                  className="p-3 text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10 transition-all duration-300 hover:scale-110 rounded-xl cursor-pointer backdrop-blur-sm border border-transparent hover:border-emerald-400/30"
                >
                  <GraduationCap className="h-6 w-6" />
                </a>
                <a
                  href="mailto:farhan.rafi.sp@gmail.com"
                  aria-label="Email"
                  className="p-3 text-slate-400 hover:text-teal-400 hover:bg-teal-400/10 transition-all duration-300 hover:scale-110 rounded-xl cursor-pointer backdrop-blur-sm border border-transparent hover:border-teal-400/30"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Professional Photo */}
          <div className="relative flex justify-center animate-fade-in order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              {/* Professional Photo Container with Enhanced 3D Effects */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Enhanced Multi-layer Glow Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-400/30 to-teal-400/30 rounded-full blur-[60px] transform scale-125 animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-teal-500/20 rounded-full blur-3xl transform scale-110"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-400/15 to-blue-400/15 rounded-full blur-2xl transform scale-105"></div>
                
                {/* 3D Shadow Layer */}
                <div className="absolute inset-2 bg-slate-900/50 rounded-full blur-xl transform translate-y-3 translate-x-2"></div>
                
                {/* Metallic ring effect */}
                <div className="absolute inset-[-4px] rounded-full bg-gradient-to-br from-sky-400/40 via-teal-400/20 to-sky-400/40 blur-sm"></div>
                
                {/* Main Photo Frame with Enhanced Border */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-[3px] border-sky-400/50 bg-slate-800/60 backdrop-blur-md transform transition-all duration-700 hover:scale-[1.08] group-hover:border-sky-300/80 shadow-[0_0_40px_rgba(14,165,233,0.3)]">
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
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/10"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-teal-500/5"></div>
                </div>
                
                {/* Enhanced Status Badge with Soft Pulse */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="relative">
                    {/* Soft glow behind badge */}
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full blur-lg opacity-60 animate-[pulse_3s_ease-in-out_infinite]"></div>
                    
                    <div className="relative bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-500 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-xl backdrop-blur-sm border border-white/20">
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full animate-[pulse_2s_ease-in-out_infinite]"></span>
                        Innovating Aerospace Solutions
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Floating Elements */}
                <div className="absolute -top-6 -right-6 w-4 h-4 bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full animate-ping shadow-[0_0_20px_rgba(14,165,233,0.5)]"></div>
                <div className="absolute -bottom-4 -left-6 w-3 h-3 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(20,184,166,0.5)]" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-8 -left-4 w-2 h-2 bg-sky-300 rounded-full animate-pulse opacity-80" style={{ animationDelay: '2s' }}></div>
                
                {/* Subtle geometric accents */}
                <div className="absolute top-12 right-8 w-1 h-10 bg-gradient-to-b from-sky-400/40 to-transparent transform rotate-45"></div>
                <div className="absolute bottom-16 left-6 w-8 h-1 bg-gradient-to-r from-teal-400/40 to-transparent transform -rotate-45"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-sky-400/60 rounded-full flex justify-center backdrop-blur-sm bg-slate-900/20">
          <div className="w-1 h-3 bg-sky-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
