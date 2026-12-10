"use client";

import React from "react";
import Link from "next/link";

export default function HoverLink({
  href,
  preset: _preset = "default",
  tint: _tint,
  distortion: _distortion,
  swirl: _swirl,
  speed: _speed,
  grainMixer: _grainMixer,
  grainOverlay: _grainOverlay,
  className = "",
  children,
  target,
  rel,
  onClick,
  ...props
}) {
  const isExternal =
    target === "_blank" ||
    (typeof href === "string" &&
      (href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:")));

  if (isExternal) {
    return (
      <a
        {...props}
        href={href}
        target={target || "_blank"}
        rel={rel || "noopener noreferrer"}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link {...props} href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
