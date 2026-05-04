import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
  "CFD Analysis",
  "FEA Simulation",
  "Bio-Inspired Design",
  "Wind Tunnel Validation",
  "MIST B.Sc. Thesis",
];

export function ThesisSection() {
  return (
    <section
      id="thesis"
      className="relative py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6">
            <GraduationCap className="h-4 w-4 text-sky-400" />
            <span className="text-xs uppercase tracking-[0.2em] text-sky-300 font-medium">
              Undergraduate Thesis
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-light font-montserrat text-white tracking-[0.04em]">
            Thesis & Featured Work
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent mx-auto mt-6" />
        </div>

        {/* Thesis card */}
        <div className="group relative">
          {/* Glow border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500/40 via-cyan-400/40 to-teal-500/40 rounded-2xl blur opacity-40 group-hover:opacity-80 transition duration-500" />

          <div className="relative bg-slate-900/90 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-8 lg:p-12 shadow-elegant">
            {/* Top gradient accent */}
            <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />

            <h3
              className="text-2xl lg:text-3xl font-light font-montserrat text-slate-100 leading-[1.4] tracking-[0.02em] mb-8"
              style={{ textShadow: "0px 2px 12px rgba(0,0,0,0.6)" }}
            >
              Analyzing Aero-Structural Behavior of{" "}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent font-normal">
                Conventional Aircraft Wings
              </span>{" "}
              Through Computational Approach and Experimental Validation
            </h3>

            <div className="border-l-2 border-sky-400/40 pl-6 mb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80 mb-3 font-medium">
                Abstract
              </p>
              <p className="text-base lg:text-[17px] text-slate-300/90 font-light leading-[1.9] tracking-[0.01em]">
                Aircraft wings are essential for lift generation and control during flight.
                This thesis presents a comprehensive investigation of aero-structural
                characteristics of conventional aircraft wings using Computational Fluid
                Dynamics (CFD) and Finite Element Analysis (FEA). A special emphasis is
                given to bio-inspired modifications to enhance aerodynamic efficiency and
                structural integrity. Experimental validation is conducted through wind
                tunnel testing to confirm simulation outcomes and design improvements.
              </p>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {highlights.map((item) => (
                <Badge
                  key={item}
                  className="bg-slate-800/70 text-slate-300 border border-slate-700 px-4 py-1.5 text-xs font-light tracking-wide hover:bg-sky-500/10 hover:border-sky-400/40 hover:text-sky-200 transition-all duration-300"
                >
                  {item}
                </Badge>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                variant="hero"
                size="lg"
                className="tracking-wide"
              >
                <a
                  href="/thesis/Farhan_Thesis_2025.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="h-4 w-4" />
                  View Thesis
                </a>
              </Button>
              <Button
                asChild
                variant="outline-primary"
                size="lg"
                className="tracking-wide"
              >
                <Link to="/portfolio#featured-research">
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
