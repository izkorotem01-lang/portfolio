/**
 * Code-side Hebrew copy fixes (Pelle, 23 Dec 2026).
 *
 * The site loads content from live Sanity in the browser, so editing the baked
 * public/cms JSON would be overwritten. These overrides are applied in the
 * components instead, and only for the Hebrew locale. Live Sanity is not touched.
 */

type FounderHebrewCopy = {
  role: string;
  keywords: string;
  bio: string;
};

const matchesAny = (name: string, needles: string[]) => {
  const n = name.toLowerCase();
  return needles.some((needle) => n.includes(needle));
};

/** Hebrew partner cards: role, keywords and bio, keyed by the founder's name. */
export const hebrewFounderCopyOverride = (
  name: string,
): FounderHebrewCopy | undefined => {
  if (matchesAny(name, ["רותם", "איצקו", "rotem", "izko", "itzko"])) {
    return {
      role: "שותף מייסד",
      keywords: "אסטרטגיה · עריכת וידאו",
      // Kept as written by Pelle; the sentence ending looks unfinished.
      bio: "אחראי על אסטרטגיית התוכן, עריכת וידאו מותאמת ללקוח, והפיכת מטרות הלקוח וקידום מטרות העסק",
    };
  }
  if (matchesAny(name, ["שקד", "shaked"])) {
    return {
      role: "שותף מייסד שיווקי",
      keywords: "קריאייטיב · תסריטים · ניהול קמפיינים",
      bio: "פיתוח קונספטים וכתיבת תסריטים שממקסמים ומתאימים את התוכן אל קהל היעד",
    };
  }
  if (matchesAny(name, ["פלא", "pelle"])) {
    return {
      role: "שותף מייסד טכנולוגי",
      keywords: "אתרים · פיתוח מערכות · אוטומציות ו-AI",
      bio: "אחראי על פיתוח המערכות והפתרונות הנדרשים עבור סקייל לעסקים",
    };
  }
  return undefined;
};

/**
 * Separate a Hebrew prefix letter glued to a Latin word, e.g.
 * "בEtsy" -> "ב-Etsy", "ב(MAMA" -> "ב-(MAMA". Only touches Hebrew text.
 */
export const fixHebrewLatinGlue = (text: string): string => {
  if (!text) return text;
  return text.replace(
    /([\u05D0-\u05EA])(?=\(?[A-Za-z])/g,
    "$1-",
  );
};
