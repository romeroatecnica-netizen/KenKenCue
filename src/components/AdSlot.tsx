import type { TranslationBundle } from '../i18n';

interface AdSlotProps {
  placement: 'mid' | 'bottom';
  t: TranslationBundle;
}

export function AdSlot({ placement, t }: AdSlotProps) {
  const isMid = placement === 'mid';
  const slotId = isMid ? 'medianet-slot-mid-728x90' : 'medianet-slot-bottom-728x90';
  const minHeightClass = isMid ? 'min-h-[108px]' : 'min-h-[120px]';

  return (
    <aside
      aria-label={t.ads.sponsoredLabel}
      className={`no-print rounded-xl border border-dashed border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 flex flex-col items-center justify-center text-center ${minHeightClass}`}
    >
      {/* Media.net Ad Slot: Replace inner container with your Media.net contextual ad unit script */}
      <span className="text-[11px] font-medium text-[#94A3B8] mb-1">
        {t.ads.sponsoredLabel}
      </span>
      <div
        id={slotId}
        data-ad-network="media.net"
        data-ad-placement={placement}
        className="text-xs text-[#64748B]"
      >
        {isMid ? t.ads.slotMidTitle : t.ads.slotBottomTitle}
      </div>
    </aside>
  );
}
