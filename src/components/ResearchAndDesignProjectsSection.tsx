import React, { useEffect, useRef, useState } from 'react';
import { FileText, Award, Images, ExternalLink, Maximize2, X } from 'lucide-react';

// src/assets/aiaa space competition/ থেকে সরাসরি import (404 fix)
import aaImg from '../assets/aiaa space competition/aa.jpg';
import aasImg from '../assets/aiaa space competition/aas.jpg';
import bbsImg from '../assets/aiaa space competition/bbs.jpg';
import dddImg from '../assets/aiaa space competition/ddd.jpg';
import fffImg from '../assets/aiaa space competition/fff.jpg';
import gggImg from '../assets/aiaa space competition/ggg.jpg';
import designReportPdf from '../assets/aiaa space competition/2025_[Military Institute of Science and Technology]_Design_Report-1 (2).pdf';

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
    src: aaImg,
    alt: 'Rover Top View',
    viewName: 'Top View',
    description: 'Full chassis layout and drivetrain geometry engineered by me in SolidWorks.',
  },
  {
    id: '2',
    src: aasImg,
    alt: 'Rover Isometric Render',
    viewName: 'Isometric Render',
    description: 'Complete isometric CAD assembly highlighting structural packaging and clearances.',
  },
  {
    id: '3',
    src: bbsImg,
    alt: 'Rover Front View',
    viewName: 'Front View',
    description: 'Front suspension geometry and sensor mount architecture for terrain navigation.',
  },
  {
    id: '4',
    src: dddImg,
    alt: 'Rover Subsystem Detail',
    viewName: 'Subsystem Detail',
    description: 'Detailed rocker-bogie linkage and actuator bracketry modeled from scratch.',
  },
  {
    id: '5',
    src: fffImg,
    alt: 'Rover Side View',
    viewName: 'Side View',
    description: 'Side profile showing wheel travel, ground clearance, and mass distribution.',
  },
  {
    id: '6',
    src: gggImg,
    alt: 'Rover Chassis Render',
    viewName: 'Chassis Render',
    description: 'Parametric chassis frame and weldment structure built for manufacturability.',
  },
];

export const ResearchAndDesignProjectsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'none' | 'report' | 'gallery'>('none');
  const [hoveredImage, setHoveredImage] = useState<RoverImage | null>(null);
  const [lightboxImage, setLightboxImage] = useState<RoverImage | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const leaveTimerRef = useRef<number | null>(null);

  const clearLeaveTimer = () => {
    if (leaveTimerRef.current !== null) {
      window.clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleCardEnter = () => {
    clearLeaveTimer();
  };

  const handleCardLeave = () => {
    clearLeaveTimer();
    leaveTimerRef.current = window.setTimeout(() => {
      const wasExpanded = activeTab !== 'none';
      setActiveTab('none');
      setHoveredImage(null);

      // সেকশন ছোট হওয়ার সময় নিচের সেকশনে র‍্যান্ডম জাম্প না করে এই সেকশনের মাথায় ফেরানো
      if (wasExpanded && sectionRef.current && !lightboxImage) {
        const rect = sectionRef.current.getBoundingClientRect();
        if (rect.top < -40) {
          sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 180);
  };

  useEffect(() => {
    return () => clearLeaveTimer();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="research-design-projects"
      className="scroll-mt-20 py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-200/50 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-3">
          Research &amp; Design Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10">
          Engineering analysis, CAD modeling, and competitive design work.
        </p>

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
                  if (!hoveredImage) setHoveredImage(roverImages[0]);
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

          {/* Expandable Content (No popup jump) */}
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
                      SolidWorks Lead Designer — Full Rover CAD Ownership
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">
                      Every view below is from my own SolidWorks rover assembly—parametric chassis, suspension linkages, and subsystem renders built by me.
                    </p>
                  </div>

                  {/* Hover Showcase */}
                  {hoveredImage && (
                    <div className="rounded-xl p-4 bg-white/70 dark:bg-white/[0.04] border border-blue-500/30 transition-all duration-300">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                            {hoveredImage.viewName}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {hoveredImage.description}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setLightboxImage(hoveredImage)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-500/30 transition-colors cursor-pointer shrink-0"
                          title="Open full view"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Full View</span>
                        </button>
                      </div>
                      <img
                        src={hoveredImage.src}
                        alt={hoveredImage.alt}
                        className="w-full max-h-[420px] object-contain rounded-lg mx-auto bg-gray-100/70 dark:bg-white/[0.02] p-2"
                      />
                    </div>
                  )}

                  {/* Thumbnails */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
                    {roverImages.map((img) => {
                      const isActive = hoveredImage?.id === img.id;
                      return (
                        <div
                          key={img.id}
                          onMouseEnter={() => setHoveredImage(img)}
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
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLightboxImage(img);
                            }}
                            aria-label={`Expand ${img.viewName}`}
                            className="absolute top-2.5 right-2.5 p-2 rounded-lg bg-white/85 dark:bg-gray-900/80 text-gray-900 dark:text-white border border-black/10 dark:border-white/15 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 py-2">
                            <span className="text-white text-xs font-medium block truncate">
                              {img.viewName}
                            </span>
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
      </div>

      {/* Full View Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 dark:border-white/10">
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {lightboxImage.viewName}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {lightboxImage.description}
                </p>
              </div>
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
