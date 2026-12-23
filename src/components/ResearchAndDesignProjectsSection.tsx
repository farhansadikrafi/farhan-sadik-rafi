import React, { useRef, useState } from 'react';
import { FileText, Award, ExternalLink } from 'lucide-react';

interface RoverImage {
  id: string;
  src: string;
  alt: string;
  viewName: string;
}

// আপনার নির্দেশনা অনুযায়ী নিখুঁত পাথ ও ভিউয়ের নাম
const roverImages: RoverImage[] = [
  {
    id: '1',
    src: '/assets/aiaa space competition/aa.jpg',
    alt: 'Rover Isometric View',
    viewName: 'Isometric View',
  },
  {
    id: '2',
    src: '/assets/aiaa space competition/aas.jpg',
    alt: 'Rover Front View',
    viewName: 'Front View',
  },
  {
    id: '3',
    src: '/assets/aiaa space competition/bbs.jpg',
    alt: 'Rover Left View',
    viewName: 'Left View',
  },
  {
    id: '4',
    src: '/assets/aiaa space competition/ddd.jpg',
    alt: 'Rover Top View',
    viewName: 'Top View',
  },
  {
    id: '5',
    src: '/assets/aiaa space competition/fff.jpg',
    alt: 'Rover Side Profile',
    viewName: 'Side Profile',
  },
  {
    id: '6',
    src: '/assets/aiaa space competition/ggg.jpg',
    alt: 'Rover Chassis Detail',
    viewName: 'Chassis Detail',
  },
];

const pdfUrl = '/assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf';

export const ResearchAndDesignProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'none' | 'report' | 'gallery'>('none');
  const sectionRef = useRef<HTMLElement | null>(null);

  const handleCardLeave = () => {
    setActiveTab('none');
    // মাউস সরলে সেকশনের মাথায় ফোকাস ধরে রাখা
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < -40) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="research-design-projects"
      className="scroll-mt-20 py-24 px-6 sm:px-12 lg:px-24 border-b border-gray-200/40 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
          Research & Design Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-12 text-lg">
          Engineering analysis, CAD modeling, and competitive design work.
        </p>

        <div
          onMouseLeave={handleCardLeave}
          className="group relative rounded-3xl p-8 sm:p-10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md border border-gray-200/70 dark:border-white/10 shadow-lg transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-gray-200/40 dark:border-white/10">
            <div className="space-y-5 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Award className="w-3.5 h-3.5" />
                <span>2025 AIAA Mars Rover Competition</span>
              </div>

              <h3 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                Mars Integrated Reconnaissance for Exploration (MIRE)
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg">
                Lead Designer responsible for the complete SolidWorks mechanical architecture of the rover. 
                Executed top-to-bottom parametric design, chassis packaging, and kinematic linkages while 
                coordinating across multidisciplinary subsystems.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveTab('report')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-base font-medium border bg-gray-100/90 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/50 transition-all duration-300"
                >
                  <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <span>Design Report</span>
                  <ExternalLink className="w-4 h-4 opacity-70" />
                </a>

                <button
                  type="button"
                  onMouseEnter={() => setActiveTab('gallery')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-base font-medium border bg-gray-100/90 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
                >
                  <span>CAD Renders & Work</span>
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Area */}
          <div
            className={`grid transition-all duration-300 ease-out ${
              activeTab !== 'none'
                ? 'grid-rows-[1fr] opacity-100 mt-8'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden">
              {activeTab === 'report' && (
                <div className="p-6 bg-blue-500/[0.05] rounded-2xl border border-blue-500/20">
                  <p className="text-base text-gray-700 dark:text-gray-300">
                    Click the <span className="font-semibold text-blue-600 dark:text-blue-400">Design Report</span> button above to open the full technical PDF directly in a new tab.
                  </p>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-6">
                  <div className="bg-blue-50/60 dark:bg-blue-900/15 border border-blue-500/25 rounded-2xl p-6">
                    <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">
                      Role & Contribution: Lead SolidWorks Designer
                    </p>
                    <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                      Every CAD geometry, chassis weldment, and subsystem assembly shown below was engineered and parametric-modeled by me from scratch.
                    </p>
                  </div>

                  {/* Thumbnail Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roverImages.map((img) => (
                      <div
                        key={img.id}
                        className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-200/70 dark:border-white/10 bg-gray-100/50 dark:bg-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-blue-500/50 hover:shadow-xl cursor-pointer"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md text-white text-xs font-semibold tracking-wide">
                          {img.viewName}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
