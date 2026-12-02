import { useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  TESTIMONIAL_VIDEOS,
  TESTIMONIAL_VIDEOS_LABEL_EN,
  TESTIMONIAL_VIDEOS_LABEL_HB,
} from "@/data/testimonial-videos";

export const TestimonialVideos = () => {
  const { language } = useLanguage();
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);

  if (TESTIMONIAL_VIDEOS.length === 0) return null;

  const pauseOthers = (exceptId: string) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== exceptId && el && !el.paused) {
        el.pause();
      }
    });
  };

  return (
    <div className="testimonial-videos">
      <p className="testimonial-videos__label">
        {language === "hb" ? TESTIMONIAL_VIDEOS_LABEL_HB : TESTIMONIAL_VIDEOS_LABEL_EN}
      </p>
      <div
        className="testimonial-videos__row"
        role="list"
        aria-label={language === "hb" ? TESTIMONIAL_VIDEOS_LABEL_HB : TESTIMONIAL_VIDEOS_LABEL_EN}
      >
        {TESTIMONIAL_VIDEOS.map((video) => {
          const name = language === "hb" ? video.nameHb : video.nameEn;
          const company = language === "hb" ? video.companyHb : video.companyEn;
          return (
            <figure
              key={video.id}
              className={
                playingId === video.id
                  ? "testimonial-videos__card is-playing"
                  : "testimonial-videos__card"
              }
              role="listitem"
            >
              <div className="testimonial-videos__media">
                <video
                  ref={(el) => {
                    videoRefs.current[video.id] = el;
                  }}
                  src={video.src}
                  poster={video.poster}
                  playsInline
                  preload="metadata"
                  controls
                  controlsList="nodownload noplaybackrate"
                  onPlay={() => {
                    pauseOthers(video.id);
                    setPlayingId(video.id);
                  }}
                  onPause={() => {
                    setPlayingId((current) => (current === video.id ? null : current));
                  }}
                >
                  {name}
                </video>
              </div>
              <figcaption className="testimonial-videos__meta">
                <p className="testimonial-videos__name">{name}</p>
                {company ? <p className="testimonial-videos__company">{company}</p> : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
};
