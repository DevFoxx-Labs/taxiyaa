"use client";

import { ShieldCheck, Star } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/**
 * Rating badge, rendered only when a real, owner-confirmed rating exists.
 *
 * The previous hardcoded "4.9/5" claims were not backed by a verified source
 * and sat alongside self-serving AggregateRating markup (SEO-01). Until
 * siteConfig.reviews.rating is filled in from the live Google Business Profile,
 * this falls back to a factual, non-numeric badge.
 */
export default function RatingBadge({ className = "" }: { className?: string }) {
  const { rating, count, sources } = siteConfig.reviews;

  const shell =
    "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#13151b]/90 border border-[#1e222d] shadow-lg backdrop-blur-md";

  if (rating === null) {
    return (
      <div className={`${shell} ${className}`}>
        <ShieldCheck className="w-3.5 h-3.5 text-[#FAB304]" />
        <span className="text-xs font-bold text-slate-200">
          24/7 Cab &amp; Outstation Service in Mumbai
        </span>
      </div>
    );
  }

  const sourceLabel = sources.length > 0 ? ` on ${sources.join(" & ")}` : "";

  return (
    <div className={`${shell} ${className}`}>
      <div className="flex text-amber-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
        ))}
      </div>
      <span className="text-xs font-bold text-slate-200">
        {rating.toFixed(1)}/5
        {count !== null ? ` from ${count.toLocaleString("en-IN")} reviews` : ""}
        {sourceLabel}
      </span>
    </div>
  );
}
