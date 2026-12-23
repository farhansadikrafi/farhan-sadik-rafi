import React, { useState } from 'react';
import { Eye, FileText, Award } from 'lucide-react';

interface RoverImage {
  id: string;
  src: string;
  alt: string;
  viewName: string;
}

const roverImages: RoverImage[] = [
  { id: '1', src: '/assets/aiaa space competition/aa.jpg', alt: 'Rover Top View', viewName: 'Top View' },
  { id: '2', src: '/assets/aiaa space competition/aas.jpg', alt: 'Rover Isometric Render', viewName: 'Isometric' },
  { id: '3', src: '/assets/aiaa space competition/bbs.jpg', alt: 'Rover Front View', viewName: 'Front View' },
  { id: '4', src: '/assets/aiaa space competition/ddd.jpg', alt: 'Rover Subsystem Detail', viewName: 'Subsystem Detail' },
  { id: '5', src: '/assets/aiaa space competition/fff.jpg', alt: 'Rover Side View', viewName: 'Side View' },
  { id: '6', src: '/assets/aiaa space competition/ggg.jpg', alt: 'Rover Chassis Render', viewName: 'Chassis' },
];

export const ResearchAndDesignProjectsSection: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<RoverImage | null>(null);
  const [showReport, setShowReport] = useState(false);

  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-200/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Research & Design Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-12">
          Engineering analysis, CAD modeling, and competitive design work.
        </p>

        {/* Project Card with smooth hover lift */}
        <div className="group relative bg-white dark:bg-[#111111] rounded-2xl p-6 sm:p-8 border border-gray-200/50 dark:border-white/10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-500/50">
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 text-sm text-blue-500 font-semibold">
                <Award className="w-4 h-4" />
                <span>2025 AIAA Mars Rover Competition</span>
              </div>
              
              <h3 className="text-2xl font-bold group-hover:text-blue-500 transition-colors">
                Mars Integrated Reconnaissance for Exploration (MIRE)
              </h3>

              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm sm:text-base">
                Lead Designer responsible for the complete SolidWorks mechanical architecture of the rover. 
                Executed top-to-bottom parametric design, chassis packaging, and kinematic linkages while 
                coordinating across multidisciplinary subsystems.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  onClick={() => setShowReport(!showReport)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  {showReport ? 'Hide Design Report' : 'View Design Report'}
                </button>
              </div>
            </div>
          </div>

          {/* PDF Report Viewer inline expansion */}
          {showReport && (
            <div className="mt-8 pt-8 border-t border-gray-200/30 dark:border-white/10 animate-fadeIn">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                  Full Technical Design Report (PDF)
                </h4>
                <a
                  href="/assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  Open in New Tab <Eye className="w-3 h-3" />
                </a>
              </div>
              <div className="w-full h-[600px] rounded-lg overflow-hidden border border-gray-200 dark:border-white/10">
                <iframe
                
                  src="/assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf#view=FitH"
                  className="w-full h-full"
                  title="AIAA Design Report"
                />
              </div>
            </div>
          )}

          {/* CAD Renders Gallery */}
          <div className="mt-8 pt-8 border-t border-gray-200/30 dark:border-white/10">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
              SolidWorks CAD Renders & Assembly Views
            </h4>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {roverImages.map((img) => (
                <div
                  key={img.id}
                  onClick={() => setSelectedImage(img)}
                  className="group/img relative aspect-4/3 rounded-lg overflow-hidden bg-gray-100 dark:bg-black border border-gray-200 dark:border-white/10 cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <span className="text-white text-xs font-medium text-center">
                      {img.viewName}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for CAD images */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-gray-900 rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[80vh] w-auto mx-auto object-contain"
            />
            <div className="p-4 bg-black/50 text-white flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-sm">{selectedImage.viewName}</h4>
                <p className="text-xs text-gray-400">{selectedImage.alt}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-xs font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
