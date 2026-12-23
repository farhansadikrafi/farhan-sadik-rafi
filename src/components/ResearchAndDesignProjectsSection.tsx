import React, { useState } from 'react';
import { FileText, Award, Images, ExternalLink, Maximize2 } from 'lucide-react';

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
    src: encodeURI('/assets/aiaa space competition/aa.jpg'),
    alt: 'Rover Top View',
    viewName: 'Top View',
    description: 'Full chassis layout and drivetrain geometry engineered in SolidWorks.'
  },
  {
    id: '2',
    src: encodeURI('/assets/aiaa space competition/aas.jpg'),
    alt: 'Rover Isometric Render',
    viewName: 'Isometric Render',
    description: 'Isometric CAD assembly highlighting structural integrity and component placement.'
  },
  {
    id: '3',
    src: encodeURI('/assets/aiaa space competition/bbs.jpg'),
    alt: 'Rover Front View',
    viewName: 'Front View',
    description: 'Front suspension and sensor turret packaging for obstacle navigation.'
  },
  {
    id: '4',
    src: encodeURI('/assets/aiaa space competition/ddd.jpg'),
    alt: 'Rover Subsystem Detail',
    viewName: 'Subsystem Detail',
    description: 'Close-up of the articulated rocker-bogie mechanism and actuator linkages.'
  },
  {
    id: '5',
    src: encodeURI('/assets/aiaa space competition/fff.jpg'),
    alt: 'Rover Side View',
    viewName: 'Side View',
    description: 'Side profile detailing wheel clearance, mass distribution and center of gravity.'
  },
  {
    id: '6',
    src: encodeURI('/assets/aiaa space competition/ggg.jpg'),
    alt: 'Rover Chassis Render',
    viewName: 'Chassis Render',
    description: 'Bare frame parametric model showcasing weldments and bracketry.'
  },
];

const pdfUrl = encodeURI(
  '/assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf'
);

export const ResearchAndDesignProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'none' | 'report' | 'gallery'>('none');
  const [hoveredImage, setHoveredImage] = useState<RoverImage | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<RoverImage | null>(null);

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
          className="group relative rounded-2xl p-6 sm:p-8 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md border border-gray-200/70 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all duration-300"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-semibold">
                <Award className="w-4 h-4" />
                <span>2025 AIAA Mars Rover Competition</span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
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
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border backdrop-blur-sm transition-all duration-300 ${
                    activeTab === 'report'
                      ? 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-500/50 text-blue-700 dark:text-blue-300'
                      : 'bg-gray-100/80 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/40'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Design Report</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>

                <button
                  type="button"
                  onMouseEnter={() => setActiveTab('gallery')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                    activeTab === 'gallery'
                      ? 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-500/50 text-blue-700 dark:text-blue-300'
                      : 'bg-gray-100/80 dark:bg-white/5 border-gray-300/60 dark:border-white/10 text-gray-800 dark:text-gray-200 hover:border-blue-500/40'
                  }`}
                >
                  <Images className="w-4 h-4" />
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
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Design Report Preview (Click &ldquo;Design Report&rdquo; above to open full PDF)
                    </h4>
                  </div>
                  <div className="relative w-full h-[450px] rounded-xl overflow-hidden border border-gray-200/70 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-md">
                    <iframe
                      src={`${pdfUrl}#view=FitH`}
                      className="w-full h-full opacity-95"
                      title="AIAA Design Report"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        SolidWorks CAD Renders & Assembly Views
                      </h4>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        Hover over any render to inspect design specifics. Click to expand full view.
                      </p>
                    </div>
                    {hoveredImage && (
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                        Active View: {hoveredImage.viewName}
                      </span>
                    )}
                  </div>

                  {/* Active hover showcase */}
                  {hoveredImage && (
                    <div
                      onClick={() => setFullscreenImage(hoveredImage)}
                      className="group/main w-full rounded-xl overflow-hidden border border-gray-200/70 dark:border-white/10 bg-gray-100/60 dark:bg-white/5 p-3 transition-all duration-300 cursor-pointer relative"
                    >
                      <img
                        src={hoveredImage.src}
                        alt={hoveredImage.alt}
                        className="w-full max-h-[420px] object-contain rounded-lg mx-auto transition-transform duration-500 group-hover/main:scale-[1.02]"
                      />
                      <div className="mt-3 pt-2 border-t border-gray-200/50 dark:border-white/10 flex items-center justify-between">
                        <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                          <strong className="text-blue-500 dark:text-blue-400">{hoveredImage.viewName}:</strong> {hoveredImage.description}
                        </p>
                        <span className="text-xs text-blue-500 dark:text-blue-400 inline-flex items-center gap-1 font-medium group-hover/main:translate-x-0.5 transition-transform">
                          Click to expand <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Image Thumbnails */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {roverImages.map((img) => (
                      <div
                        key={img.id}
                        onMouseEnter={() => setHoveredImage(img)}
                        onClick={() => setFullscreenImage(img)}
                        className={`group/img relative aspect-[4/3] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer bg-gray-100/50 dark:bg-white/5 ${
                          hoveredImage?.id === img.id
                            ? 'border-blue-500/70 ring-2 ring-blue-500/20 scale-[1.02]'
                            : 'border-gray-200/70 dark:border-white/10 hover:border-blue-400/50'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                          <Maximize2 className="w-5 h-5 text-white/90" />
                        </div>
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

      {/* Lightbox Modal for CAD images */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setFullscreenImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImage.src}
              alt={fullscreenImage.alt}
              className="max-h-[80vh] w-auto mx-auto object-contain"
            />
            <div className="p-4 bg-gray-950/90 text-white flex items-center justify-between border-t border-white/10">
              <div>
                <h4 className="font-semibold text-sm text-white">{fullscreenImage.viewName}</h4>
                <p className="text-xs text-gray-400 mt-0.5">{fullscreenImage.description}</p>
              </div>
              <button
                onClick={() => setFullscreenImage(null)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-xs font-medium transition-colors text-white"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
