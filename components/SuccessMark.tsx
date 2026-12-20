"use client";

import React from "react";

/**
 * Success mark: the ring draws first, then the tick — 470ms total.
 * Sequential strokes, not simultaneous (design-reels spec, reel 01).
 */
export default function SuccessMark({
  className = "h-16 w-16",
  label = "Success",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 52 52"
      role="img"
      aria-label={label}
      className={`success-mark ${className}`}
      fill="none"
    >
      <circle
        className="ring"
        cx="26"
        cy="26"
        r="24"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        transform="rotate(-90 26 26)"
      />
      <path
        className="tick"
        d="M15 27l7.5 7.5L37 19"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
