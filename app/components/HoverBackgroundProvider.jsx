"use client";

import React, { createContext, useContext, useEffect } from "react";

export const HOVER_PRESETS = {
  default: {
    tint: "#cc785c",
    distortion: 0.8,
    swirl: 0.2,
    speed: 0.25,
    grainMixer: 0.15,
    grainOverlay: 0.08,
  },
  hero: {
    tint: "#b8860b",
    distortion: 0.95,
    swirl: 0.32,
    speed: 0.3,
    grainMixer: 0.18,
    grainOverlay: 0.09,
  },
  ai: {
    tint: "#8175ec",
    distortion: 0.95,
    swirl: 0.35,
    speed: 0.35,
    grainMixer: 0.18,
    grainOverlay: 0.09,
  },
  biotech: {
    tint: "#2a9d8a",
    distortion: 0.75,
    swirl: 0.2,
    speed: 0.22,
    grainMixer: 0.12,
    grainOverlay: 0.07,
  },
  spatial: {
    tint: "#4a69bd",
    distortion: 1.1,
    swirl: 0.45,
    speed: 0.3,
    grainMixer: 0.2,
    grainOverlay: 0.08,
  },
  writer: {
    tint: "#d9a441",
    distortion: 0.7,
    swirl: 0.18,
    speed: 0.2,
    grainMixer: 0.22,
    grainOverlay: 0.12,
  },
  tennis: {
    tint: "#52d966",
    distortion: 1.2,
    swirl: 0.5,
    speed: 0.42,
    grainMixer: 0.15,
    grainOverlay: 0.07,
  },
  office: {
    tint: "#e09575",
    distortion: 0.75,
    swirl: 0.18,
    speed: 0.2,
    grainMixer: 0.25,
    grainOverlay: 0.1,
  },
  redesign: {
    tint: "#4e779f",
    distortion: 0.85,
    swirl: 0.25,
    speed: 0.25,
    grainMixer: 0.12,
    grainOverlay: 0.08,
  },
  interaction: {
    tint: "#f75092",
    distortion: 1.3,
    swirl: 0.6,
    speed: 0.45,
    grainMixer: 0.2,
    grainOverlay: 0.1,
  },
  work: {
    tint: "#cc785c",
    distortion: 0.8,
    swirl: 0.2,
    speed: 0.25,
    grainMixer: 0.15,
    grainOverlay: 0.08,
  },
  about: {
    tint: "#867162",
    distortion: 0.7,
    swirl: 0.15,
    speed: 0.2,
    grainMixer: 0.16,
    grainOverlay: 0.08,
  },
  notes: {
    tint: "#ddbdb4",
    distortion: 0.65,
    swirl: 0.15,
    speed: 0.18,
    grainMixer: 0.14,
    grainOverlay: 0.08,
  },
  interactions_nav: {
    tint: "#9f50d3",
    distortion: 1.25,
    swirl: 0.55,
    speed: 0.4,
    grainMixer: 0.18,
    grainOverlay: 0.09,
  },
  dev: {
    tint: "#10b981",
    distortion: 1.25,
    swirl: 0.5,
    speed: 0.4,
    grainMixer: 0.2,
    grainOverlay: 0.1,
  },
  terminal: {
    tint: "#10b981",
    distortion: 1.35,
    swirl: 0.6,
    speed: 0.45,
    grainMixer: 0.22,
    grainOverlay: 0.12,
  },
  linkedin: {
    tint: "#0a66c2",
    distortion: 0.85,
    swirl: 0.25,
    speed: 0.26,
    grainMixer: 0.12,
    grainOverlay: 0.07,
  },
  github: {
    tint: "#6e5494",
    distortion: 0.9,
    swirl: 0.3,
    speed: 0.28,
    grainMixer: 0.16,
    grainOverlay: 0.08,
  },
  instagram: {
    tint: "#e1306c",
    distortion: 1.15,
    swirl: 0.45,
    speed: 0.38,
    grainMixer: 0.18,
    grainOverlay: 0.09,
  },
  blog: {
    tint: "#d97757",
    distortion: 0.8,
    swirl: 0.2,
    speed: 0.22,
    grainMixer: 0.15,
    grainOverlay: 0.08,
  },
};

const defaultContextValue = {
  isHovered: false,
  setIsHovered: () => {},
  triggerHover: () => {},
  clearHover: () => {},
  style: HOVER_PRESETS.default,
};

const HoverBackgroundContext = createContext(defaultContextValue);

export function HoverBackgroundProvider({ children }) {
  // Sync dark/light theme based on system preferences
  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const syncTheme = (matches) => {
      if (matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };
    syncTheme(media.matches);
    const handler = (e) => syncTheme(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  return (
    <HoverBackgroundContext.Provider value={defaultContextValue}>
      <div className="relative z-[1] w-full min-h-full">{children}</div>
    </HoverBackgroundContext.Provider>
  );
}

export function useHoverBackground() {
  return useContext(HoverBackgroundContext);
}
