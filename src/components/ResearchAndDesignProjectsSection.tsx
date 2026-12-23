import React, { useEffect, useRef, useState } from 'react';
import { FileText, Award, Images, ExternalLink, Maximize2, X, Plane } from 'lucide-react';

// MIRE (AIAA Space Competition) assets
import aaImg from '../assets/aiaa space competition/aa.jpg';
import aasImg from '../assets/aiaa space competition/aas.jpg';
import bbsImg from '../assets/aiaa space competition/bbs.jpg';
import dddImg from '../assets/aiaa space competition/ddd.jpg';
import fffImg from '../assets/aiaa space competition/fff.jpg';
import gggImg from '../assets/aiaa space competition/ggg.jpg';
import designReportPdf from '../assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf';

// UAV Class Project (2024) assets
import uavImg from '../assets/uav class project/uav.jpg';
import uav2Img from '../assets/uav class project/uav 2.png';
import uav3Img from '../assets/uav class project/uav 3.png';
import uav4Jpg from '../assets/uav class project/uav 4.jpg';
import uav4Png from '../assets/uav class project/uav 4.png';

interface ProjectMediaItem {
  id: string;
  src: string;
  alt: string;
  viewName?: string;
}

const roverImages: ProjectMediaItem[] = [
  { id: '1', src: aaImg, alt: 'Rover Isometric View', viewName: 'Isometric View' },
  { id: '2', src: aasImg, alt: 'Rover Front View', viewName: 'Front View' },
  { id: '3', src: bbsImg, alt: 'Rover Left View', viewName: 'Left View' },
  { id: '4', src: dddImg, alt: 'Rover Top View', viewName: 'Top View' },
  { id: '5', src: fffImg, alt: 'Rover Side View', viewName: 'Isometric View' },
  { id: '6', src: gggImg, alt: 'Rover Chassis View', viewName: 'Chassis Underside View' },
];

const uavImages: ProjectMediaItem[] = [
  { id: 'u1', src: uavImg, alt: 'UAV CAD and flight model' },
  { id: 'u2', src: uav2Img, alt: 'UAV SolidWorks model render' },
  { id: 'u3', src: uav3Img, alt: 'UAV structural assembly' },
  { id: 'u4', src: uav4Jpg, alt: 'UAV practical aircraft photo' },
  { id: 'u5', src: uav4Png, alt: 'UAV airframe detail' },
];

export const ResearchAndDesignProjectsSection: React.FC = () => {
  // MIRE states
  const [activeTab, setActiveTab] = useState<'none' | 'report' | 'gallery'>('none');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // UAV sub-section states
  const [uavOpen, setUavOpen] = useState(false);
  const [uavHoveredId, setUavHoveredId] = useState<string | null>(null);

  // Shared Lightbox
  const [lightboxImage, setLightboxImage] = useState<ProjectMediaItem | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const uavLeaveTimerRef = useRef<number | null>(null);

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const clearUavLeaveTimer = () => {
    if (uavLeaveTimerRef.current !== null) {
      window.clearTimeout(uavLeaveTimerRef.current);
      uavLeaveTimerRef.current = null;
    }
  };

  const handleCardEnter = () => {
    clearLeaveTimer();
  };

  const handleCardLeave = () => {
    clearLeaveTimer();
    leaveTimerRef.current = window.setTimeout(() => {
      if (lightboxImage) return;

      const wasExpanded = activeTab !== 'none';
      setActiveTab('none');
      setHoveredId(null);

      if (wasExpanded && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < -40) {
          sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 180);
  };

  const handleUavEnter = () => {
    clearUavLeaveTimer();
  };

  const handleUavLeave = () => {
    clearUavLeaveTimer();
    uavLeaveTimerRef.current = window.setTimeout(() => {
      if (lightboxImage) return;
      setUavOpen(false);
      setUavHoveredId(null);
    }, 180);
  };

  useEffect(() => {
    return () => {
      clearLeaveTimer();
      clearUavLeaveTimer();
    };
  }, []);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  return (
    <section
      ref={sectionRef}
      id="research-design-projects"
      className="scroll-mt-20 py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-200/50 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-3">
            Research &amp; Design Projects
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Engineering analysis, CAD modeling, and competitive design work.
          </p>
        </div>

        {/* Main Project Card: MIRE */}
        <div
          onMouseEnter={handleCardEnter}
          onMouseLeave={handleCardLeave}
          className="group relative rounded-2xl p-6 sm:p-8 bg-white/75 dark:bg-white/[0.04] backdrop-blur-md border border-gray-200/80 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all duration-300"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-semibold">
              <Award className="w-4 h-4" />
              <span>2025 AIAA Mars Rover Competition</span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Mars Integrated Reconnaissance for Exploration (MIRE)
            </h3>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              Lead Designer responsible for the complete SolidWorks mechanical architecture of the rover.
              I personally designed the entire rover CAD assembly from scratch—chassis packaging,
              weldments, and kinematic linkages—while coordinating across subsystems.
            </p>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={designReportPdf}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => {
                  clearLeaveTimer();
                  setActiveTab('report');
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-300 ${
                  activeTab === 'report'
                    ? 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-500/60 text-blue-700 dark:text-blue-300 -translate-y-0.5'
                    : 'bg-white/70 dark:bg-white/5 border-gray-300/70 dark:border-white/15 text-gray-800 dark:text-gray-200 hover:border-blue-500/50 hover:-translate-y-0.5'
                }`}
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Design Report</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <button
                type="button"
                onMouseEnter={() => {
                  clearLeaveTimer();
                  setActiveTab('gallery');
                }}
                onClick={() => {
                  clearLeaveTimer();
                  setActiveTab((prev) => (prev === 'gallery' ? 'none' : 'gallery'));
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-300 cursor-pointer ${
                  activeTab === 'gallery'
                    ? 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-500/60 text-blue-700 dark:text-blue-300 -translate-y-0.5'
                    : 'bg-white/70 dark:bg-white/5 border-gray-300/70 dark:border-white/15 text-gray-800 dark:text-gray-200 hover:border-blue-500/50 hover:-translate-y-0.5'
                }`}
              >
                <Images className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>CAD Renders &amp; Work</span>
              </button>
            </div>
          </div>

          {/* Expandable Content */}
          <div
            className={`grid transition-all duration-300 ease-out ${
              activeTab !== 'none'
                ? 'grid-rows-[1fr] opacity-100 mt-8 pt-6 border-t border-gray-200/70 dark:border-white/10'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden">
              {activeTab === 'report' && (
                <div className="rounded-xl p-4 bg-white/60 dark:bg-white/[0.03] border border-gray-200/70 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Click <span className="font-semibold text-blue-600 dark:text-blue-400">Design Report</span> to open the full AIAA technical PDF directly in a new tab.
                  </p>
                  <a
                    href={designReportPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline shrink-0"
                  >
                    Open PDF <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div className="space-y-5">
                  <div className="rounded-xl p-4 bg-blue-500/[0.06] dark:bg-blue-400/[0.08] border border-blue-500/20">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      Lead SolidWorks Mechanical Designer — sole architect responsible for end-to-end parametric modeling, kinematic linkages, and structural balance of the entire rover.
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      Every CAD view below was engineered and modeled by me in SolidWorks.
                    </p>
                  </div>

                  {/* Thumbnails Only (No extra large preview box) */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
                    {roverImages.map((img) => {
                      const isActive = hoveredId === img.id;
                      return (
                        <div
                          key={img.id}
                          onMouseEnter={() => setHoveredId(img.id)}
                          onMouseLeave={() => setHoveredId((prev) => (prev === img.id ? null : prev))}
                          onClick={() => setLightboxImage(img)}
                          className={`group relative aspect-[4/3] rounded-xl overflow-hidden border bg-white/60 dark:bg-white/[0.03] cursor-pointer transition-all duration-300 ${
                            isActive
                              ? 'border-blue-500 -translate-y-1.5 scale-[1.03] shadow-lg z-10'
                              : 'border-gray-200/80 dark:border-white/10 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-blue-400/60 hover:shadow-md'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-sm text-white text-xs font-medium">
                            {img.viewName}
                          </div>
                          <div className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sub-section Card: 2024 UAV Design & Development */}
        <div
          onMouseEnter={handleUavEnter}
          onMouseLeave={handleUavLeave}
          className="group relative rounded-2xl p-6 sm:p-8 bg-white/75 dark:bg-white/[0.04] backdrop-blur-md border border-gray-200/80 dark:border-white/10 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-blue-500/40 dark:hover:border-blue-400/40 transition-all duration-300"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 font-semibold">
              <Plane className="w-4 h-4" />
              <span>2024 &bull; Undergraduate UAV Design &amp; Development</span>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Fixed-Wing UAV CAD &amp; Flight Model
            </h3>

            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              Solo SolidWorks CAD designer for the entire aircraft model—built and prepared the full
              3D geometry from scratch. The practical UAV that flew was fabricated and tested
              together with two teammates.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onMouseEnter={() => {
                  clearUavLeaveTimer();
                  setUavOpen(true);
                }}
                onClick={() => {
                  clearUavLeaveTimer();
                  setUavOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-300 cursor-pointer ${
                  uavOpen
                    ? 'bg-blue-600/15 dark:bg-blue-500/20 border-blue-500/60 text-blue-700 dark:text-blue-300 -translate-y-0.5'
                    : 'bg-white/70 dark:bg-white/5 border-gray-300/70 dark:border-white/15 text-gray-800 dark:text-gray-200 hover:border-blue-500/50 hover:-translate-y-0.5'
                }`}
              >
                <Images className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>CAD Models &amp; Practical Model</span>
              </button>
            </div>
          </div>

          <div
            className={`grid transition-all duration-300 ease-out ${
              uavOpen
                ? 'grid-rows-[1fr] opacity-100 mt-8 pt-6 border-t border-gray-200/70 dark:border-white/10'
                : 'grid-rows-[0fr] opacity-0 pointer-events-none'
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-5">
                <div className="rounded-xl p-4 bg-blue-500/[0.06] dark:bg-blue-400/[0.08] border border-blue-500/20">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    SolidWorks CAD &amp; Practical Model
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                    Complete aircraft CAD engineered by me in SolidWorks, paired with our team&apos;s
                    practical flight-tested UAV photos.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
                  {uavImages.map((img) => {
                    const isActive = uavHoveredId === img.id;
                    return (
                      <div
                        key={img.id}
                        onMouseEnter={() => setUavHoveredId(img.id)}
                        onMouseLeave={() => setUavHoveredId((prev) => (prev === img.id ? null : prev))}
                        onClick={() => setLightboxImage(img)}
                        className={`group relative aspect-[4/3] rounded-xl overflow-hidden border bg-white/60 dark:bg-white/[0.03] cursor-pointer transition-all duration-300 ${
                          isActive
                            ? 'border-blue-500 -translate-y-1.5 scale-[1.03] shadow-lg z-10'
                            : 'border-gray-200/80 dark:border-white/10 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-blue-400/60 hover:shadow-md'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full View Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-white/10">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                {lightboxImage.viewName ?? lightboxImage.alt}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-white/10 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-950/60">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-h-[75vh] w-auto mx-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
