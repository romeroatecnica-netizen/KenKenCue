import { ChevronDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { AMAZON_ES_SEARCH_PATHS, buildAmazonEsAffiliateUrl } from '../config/affiliate';
import type { TranslationBundle } from '../i18n';

interface SeoEditorialProps {
  t: TranslationBundle;
}

export function SeoEditorial({ t }: SeoEditorialProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const contextualBooksUrl = buildAmazonEsAffiliateUrl(AMAZON_ES_SEARCH_PATHS.books);

  return (
    <article className="no-print space-y-8">
      {/* How to Play */}
      <section
        id="how-to-play"
        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-2 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] text-balance">
            {t.editorial.howToTitle}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
            {t.editorial.howToIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {t.editorial.rules.map((rule) => (
            <div
              key={rule.title}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1.5"
            >
              <h3 className="font-display text-sm font-bold text-[#0F172A]">
                {rule.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">{rule.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Practical Strategies */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          {t.editorial.strategiesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.editorial.strategies.map((strat) => (
            <div key={strat.title} className="space-y-1.5 border-t border-[#E2E8F0] pt-4">
              <h3 className="font-display text-sm font-bold text-[#1E40AF]">
                {strat.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#475569]">{strat.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Value & WhatsApp Duel Mechanics */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            {t.editorial.educationTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            {t.editorial.educationBody}
          </p>
          <p className="border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
            <span>{t.affiliate.contextualNote} </span>
            <a
              href={contextualBooksUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
            >
              <span>{t.affiliate.contextualCta}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
            <span className="text-[#64748B]"> · {t.affiliate.disclosure}</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-[#0F172A]">
            {t.editorial.whatsappGuideTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569]">
            {t.editorial.whatsappGuideBody}
          </p>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section
        id="faq"
        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8 space-y-4"
      >
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          {t.editorial.faqTitle}
        </h2>
        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {t.editorial.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 py-3.5 text-start font-display text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm leading-relaxed text-[#475569]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Transparent Client-Side Notice */}
        <p className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
          {t.editorial.transparentNotice}
        </p>
      </section>
    </article>
  );
}
