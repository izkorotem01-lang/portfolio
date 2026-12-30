import type { ProofCard } from "@/lib/sanitySite";
import { ProofCardBottomMedia } from "@/components/rizz/ui/ProofCardBottomMedia";
import { ProofCardMediaBlock } from "@/components/rizz/ui/ProofCardMediaBlock";
import { useSiteContent } from "@/contexts/SiteContentContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizePersonName } from "@/data/rizz-copy-fixes";

export const ProofCardItem = ({ card }: { card: ProofCard }) => {
  const { requirePick, pick } = useSiteContent();
  const { language } = useLanguage();
  const clientName = card.clientName ? localizePersonName(card.clientName, language) : card.clientName;
  const hasTitle = card.titleSegments.length > 0;
  const hasStats = card.statistics.length > 0;
  const hasBottomMedia = card.bottomMedia.length > 0;
  const hasHeaderMedia = Boolean(
    card.headerMedia && (card.headerMedia.imageUrl || card.headerMedia.videoUrl)
  );
  const showNameOnHeader =
    hasHeaderMedia && Boolean(card.clientName || card.clientRole);

  return (
    <article className="rizz-card flex h-full w-full flex-col overflow-hidden">
      {hasHeaderMedia && card.headerMedia && (
        <div className="relative shrink-0 overflow-hidden border-b border-[#1D2B3E]">
          <ProofCardMediaBlock
            media={card.headerMedia}
            className="rounded-none"
            overlay={
              showNameOnHeader
                ? {
                    clientName,
                    clientRole: pick(card.clientRole) || undefined,
                  }
                : undefined
            }
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-4 p-6">
        {!showNameOnHeader && (card.clientName || card.clientRole) && (
          <div>
            {card.clientName && (
              <div className="text-lg font-semibold uppercase leading-tight tracking-tight text-[#F5F7FA]">
                {clientName}
              </div>
            )}
            {card.clientRole && (
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#187BFF]">
                {requirePick(card.clientRole, `proofCards[${card.id}].clientRole`)}
              </div>
            )}
          </div>
        )}

        {/* Stat leads the card (Copy Overhaul Plan): bigger and above the quote. */}
        {hasStats && (
          <div className="proof-card-stats-bar proof-card-stats-bar--lead">
            {card.statistics.map((stat) => (
              <div key={stat.id} className="proof-card-stat-item">
                <div className="proof-card-stat-value">{stat.value}</div>
                <div className="proof-card-stat-label">
                  {requirePick(stat.label, `proofCards[${card.id}].statistics[${stat.id}].label`)}
                </div>
              </div>
            ))}
          </div>
        )}

        {hasTitle && (
          <h3 className="text-xl font-bold leading-snug text-[#F5F7FA] md:text-[1.35rem]">
            {card.titleSegments.map((segment, index) => (
              <span
                key={segment.id}
                className={segment.accent ? "rizz-title-accent" : undefined}
              >
                {index > 0 ? " " : ""}
                {requirePick(
                  segment.text,
                  `proofCards[${card.id}].titleSegments[${segment.id}].text`,
                )}
              </span>
            ))}
          </h3>
        )}

        {card.checkpoints.length > 0 && (
          <ul className="flex flex-col gap-2">
            {card.checkpoints.map((point, index) => (
              <li
                key={`${card.id}-cp-${index}`}
                className="flex items-start gap-2 text-sm leading-snug text-[#A7B0C0]"
              >
                <span className="mt-0.5 shrink-0 text-[#187BFF]">✓</span>
                {requirePick(point, `proofCards[${card.id}].checkpoints[${index}]`)}
              </li>
            ))}
          </ul>
        )}


        {hasBottomMedia && <ProofCardBottomMedia items={card.bottomMedia} />}
      </div>
    </article>
  );
};
