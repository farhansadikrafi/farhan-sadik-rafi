import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Mail, Linkedin, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { Aerospace3DBackground } from "./Aerospace3DBackground";

export function HeroSection() {
  const profilePhoto = "/lovable-uploads/56af87b9-253e-49a5-b1f5-acad62b022e6.png";

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Immersive 3D Aerospace Environment */}
      <Aerospace3DBackground />

      {/* Dark Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 z-[5] pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(2, 6, 23, 0.85) 0%, rgba(2, 6, 23, 0.6) 40%, rgba(2, 6, 23, 0.3) 70%, transparent 100%)'
          }}
        />
      </div>

      {/* Floating Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          
          {/* Left Side - Text Content with Enhanced Visibility */}
          <div className="space-y-8 animate-fade-in order-2 lg:order-1">
            {/* Main Headline - Sharp Text Shadows */}
            <div className="space-y-4">
              <h1 
                className="text-5xl lg:text-7xl font-bold font-montserrat leading-[1.1] tracking-tight"
                style={{ textShadow: '0px 2px 4px rgba(0,0,0,0.5)' }}
              >
                <span className="text-white">I'm </span>
                <span 
                  className="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"
                  style={{ 
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
                    WebkitTextStroke: '0.5px rgba(255,255,255,0.1)'
                  }}
                >
                  Farhan Sadik Rafi
                </span>
              </h1>
              
              {/* Title on its own line with distinct gradient */}
              <h2 
                className="text-3xl lg:text-4xl font-semibold font-montserrat tracking-wide"
                style={{ textShadow: '0px 2px 4px rgba(0,0,0,0.5)' }}
              >
                <span 
                  className="bg-gradient-to-r from-[#0284c7] via-[#06b6d4] to-[#14b8a6] bg-clip-text text-transparent"
                  style={{ 
                    filter: 'drop-shadow(0 0 20px rgba(6,182,212,0.6)) drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                  }}
                >
                  Aeronautical Engineer
                </span>
              </h2>
              
              {/* Professional Bio - Sharp and Readable */}
              <p 
                className="text-lg lg:text-xl text-slate-300 max-w-2xl leading-[1.8] tracking-wide pt-4"
                style={{ textShadow: '0px 1px 3px rgba(0,0,0,0.8)' }}
              >
                Specializing in high-performance aircraft design, CFD simulations, and cutting-edge thermal management systems. Bridging the gap between mathematical precision and innovative aerospace solutions.
              </p>
            </div>

            {/* CTA Buttons - Solid with Outer Glow on Hover */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                asChild
                size="lg" 
                className="relative overflow-hidden bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold px-8 py-6 rounded-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] border border-sky-400/50 group"
              >
                <Link to="/portfolio">
                  <span className="relative z-10 flex items-center">
                    View My Work
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-sky-400/60 text-sky-400 hover:bg-sky-500/20 hover:border-sky-400 hover:text-white px-8 py-6 rounded-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[0_0_25px_rgba(14,165,233,0.4)] bg-slate-900/50 backdrop-blur-sm group"
                onClick={() => window.open('/Farhan_Sadik_Rafi_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
            </div>

            {/* Social Links - Minimalistic & Aligned */}
            <div className="flex items-center gap-6 pt-4">
              <a
                href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 text-slate-400 hover:text-sky-400 transition-all duration-500 ease-out hover:scale-110 cursor-pointer"
                style={{ filter: 'drop-shadow(0 0 0px transparent)' }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(14,165,233,0.8))'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)'}
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Farhan-Rafi-8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ResearchGate"
                className="p-3 text-slate-400 hover:text-emerald-400 transition-all duration-500 ease-out hover:scale-110 cursor-pointer"
                style={{ filter: 'drop-shadow(0 0 0px transparent)' }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(16,185,129,0.8))'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)'}
              >
                <GraduationCap className="h-6 w-6" />
              </a>
              <a
                href="mailto:farhan.rafi.sp@gmail.com"
                aria-label="Email"
                className="p-3 text-slate-400 hover:text-cyan-400 transition-all duration-500 ease-out hover:scale-110 cursor-pointer"
                style={{ filter: 'drop-shadow(0 0 0px transparent)' }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(6,182,212,0.8))'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)'}
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Side - Profile Display */}
          <div className="relative flex justify-center animate-fade-in order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Holographic glow layers */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500/15 to-teal-500/15 rounded-full blur-[80px] transform scale-150 animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-[60px] transform scale-130"></div>
                
                {/* Holographic ring */}
                <div className="absolute inset-[-2px] rounded-full bg-gradient-to-br from-sky-400/20 via-transparent to-teal-400/20"></div>
                
                {/* Main Photo */}
                <div className="relative w-full h-full rounded-full overflow-hidden border border-sky-400/30 transform transition-all duration-700 hover:scale-[1.05] group-hover:border-sky-400/50 shadow-[0_0_40px_rgba(14,165,233,0.2)]">
                  <img 
                    src={profilePhoto} 
                    alt="Farhan Sadik Rafi - Aeronautical Engineer"
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                    style={{ 
                      filter: 'brightness(1.05) contrast(1.1) saturate(1.1)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-teal-500/5"></div>
                </div>
                
                {/* Glassmorphic Badge - Clean & Readable */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="relative">
                    {/* Glow behind badge */}
                    <div className="absolute inset-0 bg-cyan-500/40 rounded-full blur-xl"></div>
                    
                    {/* Glass badge */}
                    <div 
                      className="relative px-6 py-3 rounded-full border border-cyan-400/60"
                      style={{
                        background: 'rgba(8, 15, 26, 0.7)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        boxShadow: '0 0 20px rgba(6, 182, 212, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
                      }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                        <span className="text-sm font-semibold text-white whitespace-nowrap">
                          Innovating Aerospace Solutions
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Floating particles */}
                <div className="absolute -top-8 -right-8 w-3 h-3 bg-sky-400 rounded-full animate-ping opacity-60 shadow-[0_0_15px_rgba(14,165,233,0.8)]"></div>
                <div className="absolute -bottom-6 -left-8 w-2 h-2 bg-teal-400 rounded-full animate-pulse opacity-60 shadow-[0_0_10px_rgba(20,184,166,0.8)]" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-10 -left-6 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse opacity-50" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-20 -right-4 w-2 h-2 bg-sky-300 rounded-full animate-pulse opacity-50" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border border-sky-400/50 rounded-full flex justify-center shadow-[0_0_10px_rgba(14,165,233,0.3)]">
          <div className="w-1 h-3 bg-sky-400 rounded-full mt-2 animate-pulse shadow-[0_0_6px_rgba(14,165,233,0.6)]"></div>
        </div>
      </div>
    </section>
  );
}
