/**
 * Client-field filters for the portfolio ("נדל״ן / חברות גדולות / יזמים").
 * Sanity today only has format/audience categories (Reels, Courses, Podcasts,
 * Business Owners, Entrepreneurs) — not these verticals. This map is the
 * fill-in list until those fields exist in Sanity.
 *
 * IDs are Sanity portfolioVideo _id values. Add or move IDs here as Rotem
 * confirms classifications.
 */

export type PortfolioFieldId = "all" | "real-estate" | "big-companies" | "entrepreneurs";

export type PortfolioField = {
  id: PortfolioFieldId;
  labelEn: string;
  labelHb: string;
};

export const PORTFOLIO_FIELDS: PortfolioField[] = [
  { id: "all", labelEn: "All", labelHb: "הכל" },
  { id: "real-estate", labelEn: "Real Estate", labelHb: "נדל״ן" },
  { id: "big-companies", labelEn: "Big Companies", labelHb: "חברות גדולות" },
  { id: "entrepreneurs", labelEn: "Entrepreneurs", labelHb: "יזמים" },
];

/**
 * Videos classified from titles + existing Sanity category (entrepreneurs).
 * Conservative: only IDs we could reasonably place. See UNCLASSIFIED below.
 */
export const PORTFOLIO_FIELD_VIDEO_IDS: Record<Exclude<PortfolioFieldId, "all">, string[]> = {
  "real-estate": [
    "54c3dd15-838c-4c40-9a36-ab40c51b3dfb", // Build your dreams in the place that fits you
    "7a1981b7-bbec-47dc-8215-226e19dd286f", // Relocating to the East
    "portfolioVideo-1m4BU98JBq8", // 4 places to live like a king on ₪5,000 a month
    "portfolioVideo-quXIwG_VH9o", // Metro Stay
  ],
  "big-companies": [
    "portfolioVideo-IwHQlF5KT50", // Naval Squadron 3 Brand Film
    "portfolioVideo-7Id33m13EKg", // marketing agency
    "c7b0cc8f-248b-47b7-a0a3-53593bf3858e", // KOR-E: World Cup 2026
  ],
  entrepreneurs: [
    // Sanity category portfolioCategory-entrepreneurs
    "portfolioVideo-cEE67rZIL68",
    "portfolioVideo-xk2PA5gnirk",
    "portfolioVideo-N8RBKt3oQmA",
    "portfolioVideo-_sdU28dBae4",
    "portfolioVideo-1m4BU98JBq8",
    "portfolioVideo-n5C8RpElSHg",
    "portfolioVideo-lPB_KyjWZko",
    // Also clearly about starting a company
    "portfolioVideo-79Eu_GYCbJk", // How I started a registered company at 15
  ],
};

/** Sanity category id that already means "Entrepreneurs". */
export const ENTREPRENEURS_SANITY_CATEGORY_ID = "portfolioCategory-entrepreneurs";

/**
 * Videos we could not confidently place in Real Estate or Big Companies
 * from the title alone (Etsy/course/personal-brand/reels, small local
 * businesses, etc.). They still appear under All, and under Entrepreneurs
 * when they already have that Sanity category. Fill the map above to classify them.
 */
export const UNCLASSIFIED_PORTFOLIO_VIDEO_IDS = [
  "4ea22066-2e28-4720-bd75-8be8729342eb", // Runway - After Revision
  "7893bdce-5b7f-4b96-ac15-b4dfd20d7674", // I didn't know my life was about to change
  "97ebfd79-a3d5-4297-9e20-72ca5ddb1003", // Brand video — tattoo artist at MAMA INK STUDIO
  "portfolioVideo-3-UPhJkGjNk", // The psychology of sales
  "portfolioVideo-mCHEQRTjPRg", // Fleur / Paler Jewelry
  "portfolioVideo-mMJaGeWnmA4", // Etsy course ep. 1
  "portfolioVideo-vtOLc82Ltjw", // Trading gold
  "portfolioVideo-Cr7QEGPneio", // POV: maximize your looks
  "portfolioVideo-p76a4hGFqwY", // Etsy course ep. 2
  "portfolioVideo-E9Iehv6UbMk", // Year-end clinic sale
  "portfolioVideo-HbS5oHbRYcM", // Etsy course ep. 3
  "portfolioVideo-LO1WPiGfa2M", // Rules when hiring a salesperson
  "portfolioVideo-DR0deXOlWJQ", // Etsy store vs Shopify store
  "portfolioVideo-Wfn1LQt3kEY", // Etsy course ep. 4
  "portfolioVideo-iiGOUscqEAM", // 2 kinds of life you can offer your kids
  "portfolioVideo-VYj4zadarzg", // How Etsy stores can get you to financial freedom
  "portfolioVideo-aNAmkDFn3Nc", // Etsy course ep. 5
  "portfolioVideo-9qvfKi0Sdt0", // I flew to Thailand with ₪0
  "portfolioVideo-rHdp3ZPU-HM", // Etsy course ep. 6
] as const;

export const PORTFOLIO_FIELD_INTRO_EN = "Find work in your field";
export const PORTFOLIO_FIELD_INTRO_HB = "מצאו עבודות בתחום שלכם";

export const videoBelongsToField = (
  videoId: string,
  categoryId: string | undefined,
  field: PortfolioFieldId,
): boolean => {
  if (field === "all") return true;
  if (field === "entrepreneurs" && categoryId === ENTREPRENEURS_SANITY_CATEGORY_ID) {
    return true;
  }
  return PORTFOLIO_FIELD_VIDEO_IDS[field].includes(videoId);
};
