export function AboutSection() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold font-montserrat text-slate-900 dark:text-white mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              I'm a passionate Aeronautical Engineer with expertise in aircraft design, structural analysis, 
              and innovative aerospace solutions. My educational background in B.Sc. Aeronautical Engineering 
              has provided me with a strong foundation in flight mechanics, propulsion systems, and advanced 
              engineering principles.
            </p>
            
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Throughout my academic and professional journey, I've specialized in CAD design, UAV/drone systems, 
              and computational analysis using industry-standard tools. I'm driven by the challenge of creating 
              efficient, safe, and innovative aerospace solutions that push the boundaries of flight technology.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-sky-500 mb-2">5+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Major Projects</div>
              </div>
              <div className="text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg">
                <div className="text-3xl font-bold text-teal-500 mb-2">3+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-8">Core Expertise</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Aircraft Design & Analysis</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Structural Analysis & FEA</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">CAD Design & 3D Modeling</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">UAV/Drone Systems</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">Computational Fluid Dynamics</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-gradient-to-r from-sky-500 to-teal-500 rounded-full"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">MATLAB/Simulink Programming</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}