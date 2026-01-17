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
            {/* Main Headline - Premium Typography */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold font-montserrat leading-[1.1] tracking-tight">
                <span className="text-foreground/95 drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">I'm </span>
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_40px_hsl(var(--primary)/0.6)]">
                    Farhan Sadik Rafi
                  </span>
                  {/* Subtle glow underline */}
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-accent to-primary opacity-60 blur-[2px]"></span>
                </span>
              </h1>
              
              {/* Title with Enhanced Glow Effect */}
              <div className="relative inline-block">
                <h2 className="text-3xl lg:text-4xl font-semibold font-montserrat tracking-wide">
                  <span className="relative bg-gradient-to-r from-[hsl(205,85%,55%)] via-[hsl(185,75%,50%)] to-[hsl(205,85%,55%)] bg-clip-text text-transparent drop-shadow-[0_0_30px_hsl(var(--primary)/0.5)] animate-text-glow">
                    Aeronautical Engineer
                  </span>
                </h2>
                {/* Ambient glow behind text */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-2xl -z-10 scale-150"></div>
              </div>
              
              {/* Updated Bio with Premium Typography */}
              <p className="text-lg lg:text-xl text-muted-foreground/90 max-w-2xl leading-[1.8] tracking-wide drop-shadow-[0_2px_15px_rgba(0,0,0,0.9)]">
                Specializing in high-performance aircraft design, CFD simulations, and cutting-edge thermal management systems. Bridging the gap between mathematical precision and innovative aerospace solutions.
              </p>
            </div>

            {/* CTA Buttons - Futuristic Style with Shimmer */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                asChild
                size="lg" 
                className="relative overflow-hidden bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold px-8 py-6 rounded-sm transition-all duration-300 hover:scale-105 shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_60px_hsl(var(--primary)/0.6)] border border-primary/30 group before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-200%] hover:before:translate-x-[200%] before:transition-transform before:duration-700"
              >
                <Link to="/portfolio">
                  <span className="relative z-10 flex items-center">
                    View My Work
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/40 text-primary hover:bg-primary/10 hover:border-primary/60 px-8 py-6 rounded-sm transition-all duration-300 hover:scale-105 shadow-[0_0_20px_hsl(var(--primary)/0.2)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] bg-background/5 backdrop-blur-sm group"
                onClick={() => window.open('/Farhan_Sadik_Rafi_Resume.pdf', '_blank')}
              >
                <Download className="mr-2 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
            </div>

            {/* Social Links - Minimalistic & Perfectly Aligned */}
            <div className="flex items-center gap-6 pt-4">
              <a
                href="https://www.linkedin.com/in/farhan-rafi-a0a0b8261"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 text-muted-foreground hover:text-primary transition-all duration-500 ease-out hover:scale-110 cursor-pointer hover:drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://www.researchgate.net/profile/Farhan-Rafi-8"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ResearchGate"
                className="p-3 text-muted-foreground hover:text-accent transition-all duration-500 ease-out hover:scale-110 cursor-pointer hover:drop-shadow-[0_0_20px_hsl(var(--accent)/0.8)]"
              >
                <GraduationCap className="h-6 w-6" />
              </a>
              <a
                href="mailto:farhan.rafi.sp@gmail.com"
                aria-label="Email"
                className="p-3 text-muted-foreground hover:text-primary transition-all duration-500 ease-out hover:scale-110 cursor-pointer hover:drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Side - Holographic Profile Display */}
          <div className="relative flex justify-center animate-fade-in order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
            <div className="relative group">
              {/* Holographic Photo Display */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Deep holographic glow layers */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-[80px] transform scale-150 animate-pulse" style={{ animationDuration: '4s' }}></div>
                <div className="absolute inset-0 bg-gradient-to-br from-accent/15 to-primary/15 rounded-full blur-[60px] transform scale-130"></div>
                
                {/* Holographic ring effect */}
                <div className="absolute inset-[-2px] rounded-full bg-gradient-to-br from-primary/30 via-transparent to-accent/30"></div>
                
                {/* Main Photo - Floating in space */}
                <div className="relative w-full h-full rounded-full overflow-hidden border border-primary/20 transform transition-all duration-700 hover:scale-[1.05] group-hover:border-primary/40 shadow-[0_0_60px_hsl(var(--primary)/0.25),inset_0_0_30px_hsl(var(--primary)/0.1)]">
                  <img 
                    src={profilePhoto} 
                    alt="Farhan Sadik Rafi - Aeronautical Engineer"
                    className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
                    style={{ 
                      filter: 'brightness(1.05) contrast(1.1) saturate(1.1)',
                    }}
                  />
                  
                  {/* Holographic overlay shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5"></div>
                </div>
                
                {/* Floating Status Badge - Glass Morphism */}
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2">
                  <div className="relative">
                    {/* Holographic glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50 animate-[pulse_3s_ease-in-out_infinite]"></div>
                    
                    {/* Glass morphism badge */}
                    <div className="relative bg-background/20 backdrop-blur-md text-foreground px-6 py-3 rounded-full text-sm font-semibold shadow-[0_0_30px_hsl(var(--primary)/0.4)] border border-primary/40">
                      <span className="relative z-10 flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_hsl(var(--primary)/0.8)]"></span>
                        <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent font-medium">
                          Innovating Aerospace Solutions
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Floating holographic particles */}
                <div className="absolute -top-8 -right-8 w-3 h-3 bg-primary rounded-full animate-ping shadow-[0_0_20px_hsl(var(--primary)/0.8)]"></div>
                <div className="absolute -bottom-6 -left-8 w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_15px_hsl(var(--accent)/0.8)]" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-10 -left-6 w-1.5 h-1.5 bg-primary/80 rounded-full animate-pulse opacity-80" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-20 -right-4 w-2 h-2 bg-primary/70 rounded-full animate-pulse opacity-70" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Holographic */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border border-primary/40 rounded-full flex justify-center shadow-[0_0_15px_hsl(var(--primary)/0.3)]">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse shadow-[0_0_10px_hsl(var(--primary)/0.6)]"></div>
        </div>
      </div>
    </section>
  );
}
