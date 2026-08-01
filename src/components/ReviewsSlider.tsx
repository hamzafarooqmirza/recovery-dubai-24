"use client";

import { useState } from "react";

const reviews = [
  {
    name: "A. Al Mansouri",
    quote:
      "Broke down on Sheikh Zayed Road late at night and Recovery Dubai 24 arrived in under 30 minutes. Excellent, professional service.",
  },
  {
    name: "R. Sharma",
    quote:
      "Clear pricing from the start, no surprises. The driver handled my car carefully and kept me updated the whole way to the workshop.",
  },
  {
    name: "K. Patel",
    quote:
      "Called about a flat battery in Dubai Marina — they were with me quickly and sorted everything on the spot without a fuss.",
  },
  {
    name: "F. Al Hashimi",
    quote:
      "Needed accident recovery and they handled everything professionally, even helped explain the insurance process step by step.",
  },
  {
    name: "M. Johnson",
    quote:
      "Friendly team, turned up on time and got my SUV recovered without any issues. Would definitely use Recovery Dubai 24 again.",
  },
  {
    name: "S. Ibrahim",
    quote:
      "Got stuck in the desert on a weekend trip — they came out, winched us free and got us safely back to Dubai. Lifesavers.",
  },
];

const doubled = [...reviews, ...reviews];

export function ReviewsSlider() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      <div
        className="reviews-track flex gap-5"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {doubled.map((r, i) => (
          <div
            key={i}
            className="testimonial-card flex w-72 flex-shrink-0 flex-col sm:w-80"
          >
            <div className="mb-3 text-base leading-none text-yellow-400">★★★★★</div>
            <p className="flex-1 text-sm leading-7 text-navy/70 italic">&ldquo;{r.quote}&rdquo;</p>
            <div className="mt-4 border-t border-navy/10 pt-3">
              <strong className="block truncate text-sm text-navy">{r.name}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
