"use client";
import React, { useState, useEffect } from "react";
import { interactionDesigns } from "../constants";
import HoverLink from "../components/HoverLink";
import { Icon } from "@iconify/react/dist/iconify.js";

const uniqueCategories = [...new Set(interactionDesigns.map((item) => item.category))];

export default function InteractionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const filteredItems =
    selectedCategory === "All"
      ? interactionDesigns
      : interactionDesigns.filter((item) => item.category === selectedCategory);

  return (
    <main className="bg-[#f8f9fb] dark:bg-black text-neutral-900 dark:text-white flex-1">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 md:px-10 lg:px-12 pt-12 pb-20 md:pt-16 md:pb-28 leading-relaxed">
        {/* Header */}
        <header className="relative mb-10 md:mb-12">
          <span
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-1 w-2 h-2 rounded-full bg-blue-500/70 dark:bg-blue-400/70"
          />
          <div className="text-[11px] uppercase tracking-[0.08em] text-blue-600 dark:text-blue-400 font-medium mb-3">
            Explorations &amp; Motion
          </div>
          <h1 className="font-serif font-normal text-4xl sm:text-[42px] md:text-[48px] tracking-[-0.02em] leading-[1.14] text-neutral-900 dark:text-white mb-4">
            Interaction{" "}
            <span className="italic underline decoration-blue-600 dark:decoration-blue-400 decoration-2 underline-offset-[5px]">
              Archive
            </span>
            .
          </h1>
          <p className="text-[15.5px] text-neutral-500 dark:text-neutral-400 max-w-2xl leading-relaxed">
            A curated collection of micro-animations, gesture mechanics for VisionOS and iPadOS, tactile feedback patterns, and fluid UI interactions.
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 text-[11px] uppercase tracking-[0.08em] border-b border-neutral-200/80 dark:border-neutral-800 pb-4">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`cursor-pointer transition-colors font-medium ${
              selectedCategory === "All"
                ? "text-blue-600 dark:text-blue-400"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            All ({interactionDesigns.length})
          </button>
          {uniqueCategories.map((cat) => {
            const count = interactionDesigns.filter((item) => item.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer transition-colors font-medium ${
                  selectedCategory === cat
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Interactions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-zoom-in"
              onClick={() => setSelectedImage(item.image)}
            >
              <div className="relative aspect-[4/3] bg-neutral-100 dark:bg-neutral-900 overflow-hidden ring-1 ring-black/6 dark:ring-white/10">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
              </div>
              <div className="mt-3">
                <h3 className="text-[15.5px] font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.06em] text-neutral-400 dark:text-neutral-500 font-medium">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>



      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/80 dark:bg-black/90 backdrop-blur-md cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button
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
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-none shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
