/**
 * Real talking-head client testimonials from the Drive folder
 * "המלצות" (18pUZetWxUPSPArUirMhf3zXc-swlgWS_).
 *
 * Compressed for the web into public/testimonials/.
 */

export type TestimonialVideo = {
  id: string;
  src: string;
  poster: string;
  nameEn: string;
  nameHb: string;
  companyEn?: string;
  companyHb?: string;
  /** Matching Sanity review _id, when one exists. */
  reviewId?: string;
};

export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [
  {
    id: "yishai-gabian",
    src: "/testimonials/yishai-gabian.mp4",
    poster: "/testimonials/yishai-gabian.jpg",
    nameEn: "Yishai Gabian",
    nameHb: "ישי גביאן",
    companyEn: "Etsy Hunters Academy",
    companyHb: "אטסי האנטרס אקדמי",
    reviewId: "deaf4f4e-3b4a-4b6e-a2d7-ec171e8d321a",
  },
  {
    id: "noam-firuz",
    src: "/testimonials/noam-firuz.mp4",
    poster: "/testimonials/noam-firuz.jpg",
    nameEn: "Noam Firuz",
    nameHb: "נועם פירוז",
    companyEn: "Content Creator",
    companyHb: "יוצר תוכן",
    reviewId: "088f2644-2d37-4012-992d-0e7c6cd392b2",
  },
  {
    id: "nitai-nakel",
    src: "/testimonials/nitai-nakel.mp4",
    poster: "/testimonials/nitai-nakel.jpg",
    nameEn: "Nitai Nakel",
    nameHb: "ניתאי נקל",
    companyEn: "Bold Academy",
    companyHb: "Bold Academy",
    reviewId: "df814855-aeab-42f0-b4e9-cab5763d6fa7",
  },
  {
    id: "shirley-surmom",
    src: "/testimonials/shirley-surmom.mp4",
    poster: "/testimonials/shirley-surmom.jpg",
    nameEn: "Shirley SurMom",
    nameHb: "שירלי SurMom",
    companyEn: "SurMom",
    companyHb: "SurMom",
  },
  {
    id: "maalomi",
    src: "/testimonials/maalomi.mp4",
    poster: "/testimonials/maalomi.jpg",
    nameEn: "Ofir Ma'alomi",
    nameHb: "אופיר מעלומי",
    // No Latin spelling of this company exists in the project, so keep the Hebrew name.
    companyEn: "קרטלוקיישן",
    companyHb: "קרטלוקיישן",
    reviewId: "115cc0da-1963-4367-94d5-dac51df2747e",
  },
  {
    id: "amor",
    src: "/testimonials/amor.mp4",
    poster: "/testimonials/amor.jpg",
    nameEn: "Ofek Amor",
    nameHb: "אופק אמור",
    companyEn: "Client",
    companyHb: "לקוח",
    reviewId: "a25fd373-9f6c-4bd6-aa85-29eb7c8a2e3e",
  },
];

export const TESTIMONIAL_VIDEOS_LABEL_EN = "From the clients themselves";
export const TESTIMONIAL_VIDEOS_LABEL_HB = "מהלקוחות עצמם";
