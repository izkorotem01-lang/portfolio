/**
 * Temporary code-side overrides for Rotem's Nov 2026 site notes.
 * Live Sanity writes are approved but need a write token; a full
 * dataset backup is already on the box. Keep these until the matching
 * Sanity documents are patched.
 */

import type { ProofCard } from "@/lib/sanitySite";
// New partner portraits supplied by Pelle on 23 Dec 2026 (replace the studio crops).
import rotemStudio from "@/assets/founders/rotem-portrait.webp";
import shakedStudio from "@/assets/founders/shaked-portrait.webp";
import pelleStudio from "@/assets/founders/pelle-portrait.webp";

/** proofCard 5e296c36-0e9f-4229-8ab8-4b6a8fb16dd7 — Shaked Siroa */
export const SHAKED_PROOF_CARD_ID = "5e296c36-0e9f-4229-8ab8-4b6a8fb16dd7";

/** Statistic to hide: "1M+ Top reel views" (Sanity key 749e9505eec0). */
export const SHAKED_HIDDEN_STAT_IDS = new Set(["749e9505eec0"]);

const SHAKED_HIDDEN_STAT_VALUE = "1M+";
const SHAKED_HIDDEN_STAT_LABEL = /top reel views/i;

/** review e9eaa381-4327-4daa-b43a-963b17ef0569 — Shaked's quote */
export const SHAKED_REVIEW_ID = "e9eaa381-4327-4daa-b43a-963b17ef0569";

export const applyProofCardOverrides = (card: ProofCard): ProofCard => {
  if (card.id !== SHAKED_PROOF_CARD_ID) return card;
  return {
    ...card,
    statistics: card.statistics.filter((stat) => {
      if (SHAKED_HIDDEN_STAT_IDS.has(stat.id)) return false;
      const enLabel = stat.label?.en ?? "";
      if (SHAKED_HIDDEN_STAT_LABEL.test(enLabel) && stat.value.trim() === SHAKED_HIDDEN_STAT_VALUE) {
        return false;
      }
      return true;
    }),
  };
};

export const applyReviewTextOverride = (reviewId: string, text: string): string => {
  if (!text) return text;
  if (reviewId === SHAKED_REVIEW_ID || /\bItzko\b/.test(text)) {
    return text.replace(/\bItzko\b/g, "izko");
  }
  return text;
};

/** Hide YouTube-comment reviews; keep quotes clients actually wrote or said. */
export const isYoutubeCommentReview = (name: string, company?: string): boolean => {
  if (/^@/.test(name.trim())) return true;
  return /youtube/i.test(company ?? "");
};

/** Hide Pelle Bino's "AI Agents — Coming Soon" / "סוכני AI — בקרוב" badge. */
export const shouldHideFounderBadge = (badge: string | undefined): boolean => {
  if (!badge) return true;
  return /coming soon|בקרוב/i.test(badge);
};

/** Partner portraits shown on the founder cards (Hebrew and English). */
export const founderPhotoOverride = (name: string): string | undefined => {
  const n = name.toLowerCase();
  if (n.includes("rotem") || n.includes("רותם")) return rotemStudio;
  if (n.includes("shaked") || n.includes("שקד")) return shakedStudio;
  if (n.includes("pelle") || n.includes("פלא")) return pelleStudio;
  return undefined;
};
