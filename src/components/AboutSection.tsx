import { GraduationCap, MapPin, Award } from "lucide-react";

export function AboutSection() {
  const profilePhoto = "/lovable-uploads/56af87b9-253e-49a5-b1f5-acad62b022e6.png";
  return (
    <section className="py-24 bg-[#001f3f]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] text-[#4682B4] font-medium uppercase mb-3">01 — Profile</p>
          <h2 className="text-4xl lg:text-5xl font-semibold font-montserrat text-white">
            About Me
          </h2>
          <div className="w-16 h-px bg-[#4682B4] mt-6"></div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Portrait — sharp framed card */}
          <div className="lg:col-span-2">
            <div className="relative border border-[#4682B4]/40 rounded-md overflow-hidden bg-slate-900/60">
              <img
                src={profilePhoto}
                alt="Farhan Sadik Rafi — Aeronautical Engineer"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/80 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="mt-5 border-l-2 border-[#4682B4] pl-4 space-y-2">
              <div className="flex items-center gap-2 text-slate-200 text-sm">
                <GraduationCap className="w-4 h-4 text-[#4682B4]" />
                <span className="font-mono">B.Sc. Aeronautical Engineering</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <Award className="w-4 h-4 text-[#4682B4]" />
                <span className="font-mono">MIST — Military Institute of Science & Technology</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <MapPin className="w-4 h-4 text-[#4682B4]" />
                <span className="font-mono">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-3 space-y-6">
            <p className="text-lg text-slate-200 leading-relaxed">
              I am an Aeronautical Engineer with a B.Sc. from the{" "}
              <span className="text-[#4682B4] font-medium">Military Institute of Science &amp; Technology (MIST)</span>,
              specializing in aero-structural analysis, computational fluid dynamics, and unmanned aerial systems.
              My work bridges rigorous simulation with experimental validation to deliver designs that meet
              real-world aerospace standards.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed">
              Over the past three years, I have represented Bangladesh internationally in the{" "}
              <span className="text-white font-medium">AIAA Design/Build/Fly (DBF) Competition</span>, authored and
              presented an <span className="text-white font-medium">AIAA International Conference paper</span> on
              "Aero-Structural Wing Analysis", and completed hands-on internships at{" "}
              <span className="text-white font-medium">US-Bangla Airlines</span> (aircraft maintenance) and the{" "}
              <span className="text-white font-medium">Bangladesh Satellite Company Limited (BSCL)</span>.
            </p>

            {/* Metric strip */}
            <div className="grid grid-cols-3 border border-[#4682B4]/30 rounded-md divide-x divide-[#4682B4]/30 mt-8">
              <div className="p-5">
                <div className="text-2xl font-semibold text-white">3 Yrs</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">AIAA DBF Intl.</div>
              </div>
              <div className="p-5">
                <div className="text-2xl font-semibold text-white">1</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">AIAA Paper</div>
              </div>
              <div className="p-5">
                <div className="text-2xl font-semibold text-white">2</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">Aerospace Internships</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}