import React, { useState } from 'react';
import { FileText, Award, Images, Maximize2 } from 'lucide-react';

interface RoverImage {
  id: string;
  src: string;
  alt: string;
  viewName: string;
  description: string;
}

const roverImages: RoverImage[] = [
  {
    id: '1',
    src: '/assets/aiaa space competition/aa.jpg',
    alt: 'Rover Top View',
    viewName: 'Top View',
    description: 'Full chassis layout and drivetrain geometry engineered in SolidWorks.'
  },
  {
    id: '2',
    src: '/assets/aiaa space competition/aas.jpg',
    alt: 'Rover Isometric Render',
    viewName: 'Isometric Render',
    description: 'Isometric CAD assembly highlighting structural integrity and component placement.'
  },
  {
    id: '3',
    src: '/assets/aiaa space competition/bbs.jpg',
    alt: 'Rover Front View',
    viewName: 'Front View',
    description: 'Front suspension and sensor turret packaging for obstacle navigation.'
  },
  {
    id: '4',
    src: '/assets/aiaa space competition/ddd.jpg',
    alt: 'Rover Subsystem Detail',
    viewName: 'Subsystem Detail',
    description: 'Close-up of the articulated rocker-bogie mechanism and actuator linkages.'
  },
  {
    id: '5',
    src: '/assets/aiaa space competition/fff.jpg',
    alt: 'Rover Side View',
    viewName: 'Side View',
    description: 'Side profile detailing wheel clearance, mass distribution and center of gravity.'
  },
  {
    id: '6',
    src: '/assets/aiaa space competition/ggg.jpg',
    alt: 'Rover Chassis Render',
    viewName: 'Chassis Render',
    description: 'Bare frame parametric model showcasing weldments and bracketry.'
  },
];

const pdfUrl = '/assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf';

export const ResearchAndDesignProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'none' | 'report' | 'gallery'>('none');
  const [hoveredImage, setHoveredImage] = useState<RoverImage | null>(null);

  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-200/40 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
          Research & Design Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-12">
          Engineering analysis, CAD modeling, and competitive design work.
        </p>

        {/* Main Project Card */}
        <div
          onMouseLeave={() => {
            setActiveTab('none');
            setHoveredImage(null);
          }}
          className="group relative rounded-2xl p-6 sm:p-8 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md border border-gray-200/70 dark:border-white/10 shadow-sm transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-semibold">
                <Award className="w-4 h-4" />
                <span>2025 AIAA Mars Rover Competition</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Mars Integrated Reconnaissance for Exploration (MIRE)
              </h3>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                Lead Designer responsible for the complete SolidWorks mechanical architecture of the rover. 
                Executed top-to-bottom parametric design, chassis packaging, and kinematic linkages while 
                coordinating across multidisciplinary subsystems.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveTab('report')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border bg-gray-100/80 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/40 transition-all duration-300"
                >
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Design Report</span>
                </a>

                <button
                  type="button"
                  onMouseEnter={() => setActiveTab('gallery')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border bg-gray-100/80 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/40 transition-all duration-300 cursor-pointer"
                >
                  <Images className="w-4 h-4 text-blue-600" />
                  <span>CAD Renders & Work</span>
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Area */}
          <div
            className={`grid transition-all duration-500 ease-in-out ${
              activeTab !== 'none'
                ? 'grid-rows-[1fr] opacity-100 mt-8 pt-6 border-t border-gray-200/60 dark:border-white/10'
                : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              {activeTab === 'report' && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Direct PDF Access: Click the &ldquo;Design Report&rdquo; button above to open the full technical report.
                  </p>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-500/20 rounded-xl p-4">
                    <p className="text-xs font-semibold text-blue-800 dark:text-blue-300 mb-1">
                      Role & Contribution: Lead SolidWorks Designer
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      Every CAD geometry, chassis weldment, and subsystem assembly shown below was engineered and parametric-modeled by me from scratch.
                    </p>
                  </div>

                  {/* Active hover showcase with lift effect */}
                  {hoveredImage && (
                    <div
                      className="w-full rounded-xl overflow-hidden border border-blue-500/30 bg-gray-900 p-3 transition-all duration-300 -translate-y-2 shadow-lg"
                    >
                      <img
                        src={hoveredImage.src}
                        alt={hoveredImage.alt}
                        className="w-full max-h-[420px] object-contain rounded-lg mx-auto"
                      />
                      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-white">
                        <p className="text-xs font-medium">
                          <strong className="text-blue-400">{hoveredImage.viewName}:</strong> {hoveredImage.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Image Thumbnails */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {roverImages.map((img) => (
                      <div
                        key={img.id}
                        onMouseEnter={() => setHoveredImage(img)}
                        className={`group relative aspect-[4/3] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer bg-gray-100/50 dark:bg-white/5 ${
                          hoveredImage?.id === img.id
                            ? 'border-blue-500 shadow-md scale-105 z-10'
                            : 'border-gray-200/50 dark:border-white/10 hover:-translate-y-1'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2.5">
                          <span className="text-white text-xs font-medium block truncate">
                            {img.viewName}
                          </span>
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
