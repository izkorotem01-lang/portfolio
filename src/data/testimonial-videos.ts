/**
 * Real talking-head client testimonials from the Drive folder
 * "המלצות" (18pUZetWxUPSPArUirMhf3zXc-swlgWS_).
 *
 * Compressed for the web into public/testimonials/.
 * Nitai Nakel and Shirley SurMom source files were over the 100 MB
 * download cap, so they are listed here but omitted from the site
 * until those files can be fetched.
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
    companyEn: "Entrepreneur & Mentor",
    companyHb: "יזם ומנטור",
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
    id: "maalomi",
    src: "/testimonials/maalomi.mp4",
    poster: "/testimonials/maalomi.jpg",
    nameEn: "Ma'alomi",
    nameHb: "מעלומי",
    companyEn: "Client",
    companyHb: "לקוח",
    reviewId: "115cc0da-1963-4367-94d5-dac51df2747e",
  },
  {
    id: "amor",
    src: "/testimonials/amor.mp4",
    poster: "/testimonials/amor.jpg",
    nameEn: "Amor",
    nameHb: "אמור",
    companyEn: "Client",
    companyHb: "לקוח",
    reviewId: "a25fd373-9f6c-4bd6-aa85-29eb7c8a2e3e",
  },
];

/** Drive originals that could not be downloaded (over 100 MB). */
export const PENDING_TESTIMONIAL_VIDEOS = [
  {
    id: "nitai-nakel",
    driveFileId: "1v44DRJr6jjed85PFAh8ChTkYuT0jtitS",
    driveName: "המלצה - ניתאי נקל.mp4",
    sizeBytes: 199278750,
    nameEn: "Nitai Nakel",
    nameHb: "ניתאי נקל",
    reviewId: "df814855-aeab-42f0-b4e9-cab5763d6fa7",
  },
  {
    id: "shirley-surmom",
    driveFileId: "1UkHWEYSqq13HKkNXVdcnBvqaYhFZmVJz",
    driveName: "המלצה - שירלי SurMom - 59s v2.mp4",
    sizeBytes: 164288878,
    nameEn: "Shirley SurMom",
    nameHb: "שירלי SurMom",
  },
] as const;

export const TESTIMONIAL_VIDEOS_LABEL_EN = "From the clients themselves";
export const TESTIMONIAL_VIDEOS_LABEL_HB = "מהלקוחות עצמם";
