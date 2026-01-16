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

      {/* Floating Holographic Content - No Containers */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
          
          {/* Left Side - Floating Holographic Text */}
          <div className="space-y-8 animate-fade-in order-2 lg:order-1">
            {/* Main Headline - Holographic Style */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold font-montserrat leading-tight">
                <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">I'm </span>
                <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(14,165,233,0.5)]">
                  Farhan Sadik Rafi
                </span>
                <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">, an</span>
                <br />
                <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(14,165,233,0.5)]">
                  Aeronautical Engineer
                </span>
              </h1>
              
              <p className="text-xl text-slate-300/90 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                Passionate about aerospace technology, aircraft design, and innovative engineering solutions.
              </p>
            </div>

            {/* CTA Buttons - Floating Style */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-to-r from-sky-500/90 to-teal-500/90 hover:from-sky-500 hover:to-teal-500 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(14,165,233,0.4)] hover:shadow-[0_0_60px_rgba(14,165,233,0.6)] border border-sky-400/30 group"
              >
                <Link to="/portfolio">
                  View My Work
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-sky-400/40 text-sky-400 hover:bg-sky-400/10 hover:border-sky-400/60 px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(14,165,233,0.2)] hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] bg-transparent group"
                onClick={() => window.open('/Farhan_Sadik_Rafi_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
            </div>

            {/* Social Links - Floating Icons */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 text-slate-300/80 hover:text-sky-400 transition-all duration-300 hover:scale-125 cursor-pointer hover:drop-shadow-[0_0_15px_rgba(14,165,233,0.8)]"
              >
                <Linkedin className="h-7 w-7" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Farhan-Rafi-8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ResearchGate"
                className="p-3 text-slate-300/80 hover:text-emerald-400 transition-all duration-300 hover:scale-125 cursor-pointer hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]"
              >
                <GraduationCap className="h-7 w-7" />
              </a>
              <a
                href="mailto:farhan.rafi.sp@gmail.com"
                aria-label="Email"
                className="p-3 text-slate-300/80 hover:text-teal-400 transition-all duration-300 hover:scale-125 cursor-pointer hover:drop-shadow-[0_0_15px_rgba(20,184,166,0.8)]"
              >
                <Mail className="h-7 w-7" />
              </a>
            </div>
          </div>

          {/* Right Side - Holographic Profile Display */}
          <div className="relative flex justify-center animate-fade-in order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              {/* Holographic Photo Display */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Deep holographic glow layers */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-teal-500/20 rounded-full blur-[80px] transform scale-150 animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 to-blue-500/15 rounded-full blur-[60px] transform scale-130"></div>
                
                {/* Holographic ring effect */}
                <div className="absolute inset-[-2px] rounded-full bg-gradient-to-br from-sky-400/30 via-transparent to-teal-400/30"></div>
                
                {/* Main Photo - Floating in space */}
                <div className="relative w-full h-full rounded-full overflow-hidden border border-sky-400/20 transform transition-all duration-700 hover:scale-[1.05] group-hover:border-sky-400/40 shadow-[0_0_60px_rgba(14,165,233,0.25),inset_0_0_30px_rgba(14,165,233,0.1)]">
                  <img 
                    src={profilePhoto} 
                    alt="Farhan Sadik Rafi - Aeronautical Engineer"
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                    style={{ 
                      filter: 'brightness(1.05) contrast(1.1) saturate(1.1)',
                    }}
                  />
                  
                  {/* Holographic overlay shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/5 via-transparent to-teal-500/5"></div>
                </div>
                
                {/* Floating Status Badge - Holographic */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="relative">
                    {/* Holographic glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full blur-xl opacity-50 animate-[pulse_3s_ease-in-out_infinite]"></div>
                    
                    <div className="relative bg-gradient-to-r from-sky-500/80 via-cyan-500/80 to-teal-500/80 text-white px-6 py-3 rounded-full text-sm font-semibold shadow-[0_0_30px_rgba(14,165,233,0.4)] border border-white/10">
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(255,255,255,0.8)]"></span>
                        Innovating Aerospace Solutions
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Floating holographic particles */}
                <div className="absolute -top-8 -right-8 w-3 h-3 bg-sky-400 rounded-full animate-ping shadow-[0_0_20px_rgba(14,165,233,0.8)]"></div>
                <div className="absolute -bottom-6 -left-8 w-2 h-2 bg-teal-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(20,184,166,0.8)]" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-10 -left-6 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-pulse opacity-80" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-20 -right-4 w-2 h-2 bg-sky-300 rounded-full animate-pulse opacity-70" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Holographic */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border border-sky-400/40 rounded-full flex justify-center shadow-[0_0_15px_rgba(14,165,233,0.3)]">
          <div className="w-1 h-3 bg-sky-400 rounded-full mt-2 animate-pulse shadow-[0_0_10px_rgba(14,165,233,0.6)]"></div>
        </div>
      </div>
    </section>
  );
}
