"use client";

import React, { useState, useEffect } from "react";
import HoverLink from "../../components/HoverLink";
import { Icon } from "@iconify/react/dist/iconify.js";
import { projects } from "../../constants";

function CaseStudySection({ eyebrow, title, children, borderTop = false }) {
  return (
    <section
      className={`grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-12 items-start ${
        borderTop
          ? "pt-12 md:pt-16 border-t border-neutral-200/80 dark:border-neutral-800"
          : ""
      }`}
    >
      <div className="lg:col-span-4 lg:sticky lg:top-24">
        <div className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium mb-2">
          {eyebrow}
        </div>
        {title && (
          <h2 className="font-serif font-normal text-2xl sm:text-3xl leading-[1.2] tracking-[-0.015em] text-neutral-900 dark:text-white">
            {title}
          </h2>
        )}
      </div>
      <div className="lg:col-span-8 space-y-6">{children}</div>
    </section>
  );
}

export default function CaseStudyClient({ project }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!project) {
    return (
      <main className="bg-[#f8f9fb] dark:bg-black text-neutral-900 dark:text-white flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="font-serif font-normal text-4xl mb-4">
            Project Not Found
          </h1>
          <HoverLink
            href="/"
            preset="work"
            className="no-underline hover:underline text-sm uppercase tracking-[0.08em] text-blue-600 dark:text-blue-400"
          >
            ← Back to Work
          </HoverLink>
        </div>
      </main>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const projectTitle = project.name.split(" - ")[0];
  const projectSubtitle = project.name.includes(" - ")
    ? project.name.split(" - ").slice(1).join(" - ")
    : null;

  return (
    <main className="bg-[#f8f9fb] dark:bg-black text-neutral-900 dark:text-white flex-1">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pt-10 pb-20 md:pt-14 md:pb-28">
        {/* Back Link */}
        <div className="mb-8 md:mb-10">
          <HoverLink
            href="/"
            preset="work"
            className="no-underline hover:no-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.08em] font-medium text-neutral-500 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400 transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Work</span>
          </HoverLink>
        </div>

        {/* Reference-Style Two-Column Case Study Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-start pb-10 md:pb-12 border-b border-neutral-200/80 dark:border-neutral-800">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.08em] text-blue-600 dark:text-blue-400 font-medium mb-3">
              Case Study{projectSubtitle ? ` · ${projectSubtitle}` : ""}
            </div>
            <h1 className="font-serif font-normal text-4xl sm:text-[44px] md:text-[52px] leading-[1.12] tracking-[-0.02em] text-neutral-900 dark:text-white">
              {projectTitle}
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
              {project.description}
            </p>
          </div>

          {/* Right Column: Structured Metadata Table */}
          <div className="lg:col-span-4 lg:col-start-9 space-y-3 pt-1">
            {project.caseStudy?.role && (
              <div className="grid grid-cols-3 gap-3 text-[13px] leading-snug">
                <span className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium pt-0.5">
                  Role
                </span>
                <span className="col-span-2 text-neutral-900 dark:text-neutral-100">
                  {project.caseStudy.role}
                </span>
              </div>
            )}
            {project.caseStudy?.team && (
              <div className="grid grid-cols-3 gap-3 text-[13px] leading-snug">
                <span className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium pt-0.5">
                  Team
                </span>
                <span className="col-span-2 text-neutral-600 dark:text-neutral-300">
                  {project.caseStudy.team}
                </span>
              </div>
            )}
            {project.caseStudy?.techStack && (
              <div className="grid grid-cols-3 gap-3 text-[13px] leading-snug">
                <span className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium pt-0.5">
                  Stack
                </span>
                <span className="col-span-2 text-neutral-600 dark:text-neutral-300">
                  {project.caseStudy.techStack}
                </span>
              </div>
            )}
            {project.visitUrl && (
              <div className="grid grid-cols-3 gap-3 text-[13px] leading-snug pt-1">
                <span className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 font-medium pt-0.5">
                  Live
                </span>
                <div className="col-span-2">
                  <HoverLink
                    href={project.visitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    preset="writer"
                    className="no-underline hover:underline text-blue-600 dark:text-blue-400 font-medium inline-flex items-center gap-1"
                  >
                    <span>Visit Project</span>
                    <span aria-hidden="true">↗</span>
                  </HoverLink>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Hero Showcase Image */}
        {project.image && (
          <div
            className="my-10 md:my-14 bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
            onClick={() => setSelectedImage(project.image)}
          >
            <img
              src={project.image}
              alt={project.name}
              loading="eager"
              decoding="async"
              className="w-full h-auto block"
            />
          </div>
        )}

        {/* Editorial Body Sections */}
        <div className="space-y-16 md:space-y-20 mt-12 md:mt-16">
          {/* Overview */}
          {project.caseStudy?.overview && (
            <CaseStudySection eyebrow="01 / Overview" title="Context">
              <p className="text-[17px] leading-relaxed text-neutral-700 dark:text-neutral-200 max-w-2xl">
                {project.caseStudy.overview}
              </p>
            </CaseStudySection>
          )}

          {/* Problem */}
          {project.caseStudy?.problemTitle && (
            <CaseStudySection
              eyebrow="02 / The Challenge"
              title={project.caseStudy.problemTitle}
              borderTop
            >
              <p className="text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                {project.caseStudy.problemContent}
              </p>
              {project.caseStudy?.problemImages?.length > 0 && (
                <div
                  className={`grid gap-6 pt-2 ${
                    project.caseStudy.problemImages.length > 1
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {project.caseStudy.problemImages.map((img, i) => (
                    <div
                      key={i}
                      className="bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
                      onClick={() => setSelectedImage(img)}
                    >
                      <img
                        src={img}
                        alt={`Challenge illustration ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CaseStudySection>
          )}

          {/* Research & Discovery */}
          {project.caseStudy?.researchPhases?.length > 0 && (
            <CaseStudySection
              eyebrow="03 / Discovery"
              title={
                project.caseStudy.researchTitle ||
                "Workflow Analysis & Constraints"
              }
              borderTop
            >
              <div className="space-y-12">
                {project.caseStudy.researchPhases.map((phase, i) => (
                  <div key={i} className="space-y-4">
                    <h3 className="text-[17px] font-medium text-neutral-900 dark:text-white">
                      {phase.title}
                    </h3>
                    <p className="text-[15.5px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                      {phase.content}
                    </p>
                    {phase.image && (
                      <div
                        className="bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
                        onClick={() => setSelectedImage(phase.image)}
                      >
                        <img
                          src={phase.image}
                          alt={phase.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-auto block"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CaseStudySection>
          )}

          {/* Solution */}
          {project.caseStudy?.solutionTitle && (
            <CaseStudySection
              eyebrow="04 / The Solution"
              title={project.caseStudy.solutionTitle}
              borderTop
            >
              <p className="text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                {project.caseStudy.solutionContent}
              </p>

              {project.caseStudy?.features?.length > 0 && (
                <ul className="space-y-2.5 pl-4 max-w-2xl pt-1">
                  {project.caseStudy.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="list-disc text-[15.5px] leading-relaxed text-neutral-700 dark:text-neutral-200"
                    >
                      {feat}
                    </li>
                  ))}
                </ul>
              )}

              {project.caseStudy?.solutionImages?.length > 0 && (
                <div
                  className={`grid gap-6 pt-2 ${
                    project.caseStudy.solutionImages.length > 1
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {project.caseStudy.solutionImages.map((img, i) => (
                    <div
                      key={i}
                      className="bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
                      onClick={() => setSelectedImage(img)}
                    >
                      <img
                        src={img}
                        alt={`Solution illustration ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </div>
                  ))}
                </div>
              )}

              {project.caseStudy?.improvementSections?.length > 0 && (
                <div className="space-y-12 pt-6">
                  {project.caseStudy.improvementSections.map((sec, i) => (
                    <div key={i} className="space-y-4">
                      <h3 className="text-[17px] font-medium text-neutral-900 dark:text-white">
                        {sec.title}
                      </h3>
                      <p className="text-[15.5px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                        {sec.content}
                      </p>
                      {sec.image && (
                        <div
                          className="bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
                          onClick={() => setSelectedImage(sec.image)}
                        >
                          <img
                            src={sec.image}
                            alt={sec.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto block"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CaseStudySection>
          )}

          {/* Results */}
          {project.caseStudy?.resultsTitle && (
            <CaseStudySection
              eyebrow="05 / Impact & Results"
              title={project.caseStudy.resultsTitle}
              borderTop
            >
              {project.caseStudy?.resultsMetric && (
                <div className="font-serif font-normal text-5xl sm:text-6xl text-blue-600 dark:text-blue-400 tracking-tight">
                  {project.caseStudy.resultsMetric}
                </div>
              )}
              <p className="text-[16px] leading-relaxed text-neutral-600 dark:text-neutral-300 max-w-2xl">
                {project.caseStudy.resultsContent}
              </p>
              {project.caseStudy?.resultsImages?.length > 0 && (
                <div
                  className={`grid gap-6 pt-2 ${
                    project.caseStudy.resultsImages.length > 1
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {project.caseStudy.resultsImages.map((img, i) => (
                    <div
                      key={i}
                      className="bg-neutral-100 dark:bg-neutral-900 ring-1 ring-black/6 dark:ring-white/10 overflow-hidden cursor-zoom-in"
                      onClick={() => setSelectedImage(img)}
                    >
                      <img
                        src={img}
                        alt={`Result image ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </div>
                  ))}
                </div>
              )}
            </CaseStudySection>
          )}
        </div>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project navigation"
          className="border-t border-neutral-200/80 dark:border-neutral-800 pt-10 mt-16 md:mt-20 flex flex-col sm:flex-row justify-between gap-6"
        >
          <div>
            {prevProject ? (
              <HoverLink
                href={prevProject.href}
                preset="work"
                className="no-underline hover:no-underline group text-left block"
              >
                <div className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 mb-1">
                  Previous Project
                </div>
                <div className="text-[15.5px] font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  ← {prevProject.name.split(" - ")[0]}
                </div>
              </HoverLink>
            ) : (
              <HoverLink
                href="/"
                preset="work"
                className="no-underline hover:no-underline text-[13px] font-medium text-neutral-500 hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-400 transition-colors"
              >
                ← Back to All Work
              </HoverLink>
            )}
          </div>

          <div className="sm:text-right">
            {nextProject && (
              <HoverLink
                href={nextProject.href}
                preset="work"
                className="no-underline hover:no-underline group block"
              >
                <div className="text-[11px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 mb-1">
                  Next Project
                </div>
                <div className="text-[15.5px] font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {nextProject.name.split(" - ")[0]} →
                </div>
              </HoverLink>
            )}
          </div>
        </nav>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            className="absolute top-6 right-6 z-10 p-2 text-white/70 hover:text-white transition-colors cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            <Icon icon="lucide:x" className="size-6" />
          </button>
          <img
            src={selectedImage}
            alt="Expanded view"
            className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
