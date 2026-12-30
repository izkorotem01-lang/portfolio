import { fixHebrewLatinGlue } from "@/data/rizz-hebrew-copy-overrides";

/**
 * Dec 30, 2026: Hebrew translations and spelling corrections (Pelle).
 * Applied at display time so both baked CMS content and live Sanity refreshes
 * get the same corrections. Live Sanity is not written to.
 */
import type { ContentLocale } from "@/i18n/locale";

type Pair = readonly [before: string, after: string];

const HEBREW_QUOTES = new Map<string, string>([
  [
    "Absolute king. Insane work. This is why we built RIZZ around this.",
    "מלך אמיתי. עבודה מטורפת. בגלל זה בנינו את RIZZ סביב זה.",
  ],
  [
    "60K without the edit. 1M+ with it. The edit IS the strategy.",
    "60K בלי העריכה. 1M+ איתה. העריכה היא האסטרטגיה.",
  ],
  [
    "Comments flooded in asking one thing: who the hell edited this?",
    "הגיע מבול של תגובות עם שאלה אחת: מי לעזאזל ערך את זה?",
  ],
  [
    "My channel was dead for a year. One edit. 50K views in 10 hours. Who does that?!",
    "הערוץ שלי היה מת במשך שנה. עריכה אחת. 50K צפיות ב-10 שעות. מי עושה דבר כזה?!",
  ],
  ["marketing agency", "סוכנות שיווק"],
]);

const HEBREW_FIXES: Pair[] = [
  ["יאללה ביא נמשיך", "יאללה בוא נמשיך"],
  ["חסכתי לנו חצי מהתקציב שיווק", "חסכת לנו חצי מתקציב השיווק"],
  ["סטוריטelling", "סטוריטלינג"],
  ["איך לעלות מוצר באטסי?", "איך להעלות מוצר באטסי?"],
  ["ולא משנה בן כמה אתם", "ולא משנה בני כמה אתם"],
  ["מרחוק ?", "מרחוק?"],
  ["כסף מאטסי ?", "כסף מאטסי?"],
  // English words left inside Hebrew sentences.
  ["מערכות וידאו בעלות impact", "מערכות וידאו בעלות השפעה"],
  ["מאורגני + paid.", "מאורגני + ממומן."],
  ["הקהל חזר לאנגג׳ מיד.", "הקהל חזר מיד להיות פעיל."],
  ["Runway - After Revesion", "Runway - After Revision"],
];

const ENGLISH_FIXES: Pair[] = [
  ["Runway - After Revesion", "Runway - After Revision"],
  [
    "and Half the cost per lead. almost 15k",
    "and half the cost per lead. Almost 15k",
  ],
  // The English portfolio also shows original Hebrew video titles.
  ["איך לעלות מוצר באטסי?", "איך להעלות מוצר באטסי?"],
  ["ולא משנה בן כמה אתם", "ולא משנה בני כמה אתם"],
  ["מרחוק ?", "מרחוק?"],
  ["כסף מאטסי ?", "כסף מאטסי?"],
];

const HEBREW_NAMES = new Map<string, string>([
  ["Noam Firuz", "נועם פירוז"],
  ["Nitai Nakel", "ניתאי נקל"],
  ["Shaked Siroa", "שקד סירואה"],
  ["Yishai Gabian", "ישי גביאן"],
]);

const HEBREW_REVIEW_ROLES = new Map<string, string>([
  ["Content Creator", "יוצר תוכן"],
  ["Entrepreneur & Mentor", "יזם ומנטור"],
  ["Client", "לקוח"],
]);

export const applyCopyFixes = (text: string, language: ContentLocale): string => {
  if (!text) return text;
  if (language === "hb") {
    const translated = HEBREW_QUOTES.get(text.trim());
    if (translated) return translated;
  }
  const fixes = language === "hb" ? HEBREW_FIXES : ENGLISH_FIXES;
  const corrected = fixes.reduce((value, [before, after]) => value.split(before).join(after), text);
  // Hebrew video titles are also displayed on the English page.
  return language === "en" ? fixHebrewLatinGlue(corrected) : corrected;

};

export const localizePersonName = (name: string, language: ContentLocale): string =>
  language === "hb" ? HEBREW_NAMES.get(name) ?? name : name;

export const localizeReviewRole = (
  role: string | undefined,
  language: ContentLocale,
): string | undefined =>
  language === "hb" && role ? HEBREW_REVIEW_ROLES.get(role) ?? role : role;

export const localizedPortfolioTitle = (
  video: { title: string; titleHe: string },
  language: ContentLocale,
  untitledLabel = "",
): string => {
  const raw =
    language === "hb"
      ? video.titleHe?.trim() || video.title || untitledLabel
      : video.title || video.titleHe || untitledLabel;
  return applyCopyFixes(raw, language);
};
