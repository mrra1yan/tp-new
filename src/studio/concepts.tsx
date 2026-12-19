import React from "react";
import type { ConceptId } from "../data/screens";

export const CONCEPT_META: Record<
  ConceptId,
  { name: string; tag: string; blurb: string; accent: string }
> = {
  A: {
    name: "Site Sheet",
    tag: "Paper & ink",
    blurb: "Light and minimal. A split layout with one small live preview card.",
    accent: "#fdba74",
  },
  B: {
    name: "Clean Slate",
    tag: "White & focused",
    blurb: "Clean and linear. One decision per screen, with a simple bottom bar.",
    accent: "#fb923c",
  },
};

/** Tiny visual swatch that hints at each concept's look. */
export function ConceptSwatch({ concept, size = 16 }: { concept: ConceptId; size?: number }) {
  if (concept === "A") {
    return (
      <span
        className="relative inline-block shrink-0 rounded-[5px] border-2 border-[#1c1917] bg-[#f6f1e6] shadow-[0_0_0_1px_rgba(246,241,230,0.35)]"
        style={{ width: size, height: size }}
      >
        <span className="absolute left-0 right-0 top-0 h-[35%] bg-[#1c1917]" />
        <span className="absolute right-[2px] bottom-[2px] h-[30%] w-[30%] rounded-[2px] bg-[#ea580c]" />
      </span>
    );
  }
  return (
    <span
      className="relative inline-block shrink-0 rounded-full bg-white border border-[rgba(28,25,23,0.35)]"
      style={{ width: size, height: size }}
    >
      <span className="absolute inset-[28%] rounded-full bg-[#ea580c]" />
    </span>
  );
}
