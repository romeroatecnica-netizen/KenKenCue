import { ExternalLink } from 'lucide-react';
import { buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from '../i18n';

interface AffiliateGearProps {
  t: TranslationBundle;
}

export function AffiliateGear({ t }: AffiliateGearProps) {
  return (
    <section
      aria-label={t.affiliate.title}
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            {t.affiliate.title}
          </h2>
          <p className="text-sm text-[#475569] mt-0.5">{t.affiliate.subtitle}</p>
        </div>
        <span className="text-xs font-medium text-[#64748B]">
          {t.affiliate.disclosure}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.affiliate.items.map((item) => {
          const safeHref = buildAmazonEsAffiliateUrl(item.href);
          return (
            <a
              key={item.title}
              href={safeHref}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#1E40AF] hover:bg-[#FFFFFF]"
            >
              <div>
                <div className="text-xs font-medium text-[#64748B] mb-1">
                  {item.category}
                </div>
                <h3 className="font-display text-sm font-semibold text-[#0F172A] group-hover:text-[#1E40AF]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#475569] mt-1.5">
                  {item.description}
                </p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                <span>{item.ctaLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </div>
            </a>
          );
        })}
      </div>

      <p className="border-t border-[#E2E8F0] pt-3 text-xs leading-relaxed text-[#64748B]">
        {t.affiliate.legalDisclosure}
      </p>
    </section>
  );
}
