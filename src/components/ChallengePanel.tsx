import { Check, Copy, ExternalLink, RotateCw, Swords, Trophy } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { LangCode } from '../config/seo';
import {
  buildChallengeShareUrl,
  buildWhatsAppHref,
  type ChallengePayload,
} from '../engine/challenge';
import type { GridSize } from '../engine/kenken';
import { interpolate, type TranslationBundle } from '../i18n';

interface ChallengePanelProps {
  size: GridSize;
  seed: string;
  lang: LangCode;
  playerName: string;
  onChangePlayerName: (name: string) => void;
  elapsedSec: number;
  errors: number;
  hints: number;
  finalScore: number;
  isSolved: boolean;
  incomingChallenge: ChallengePayload | null;
  rematchSeed: string;
  onPlayRematchSeed: (nextSeed: string) => void;
  t: TranslationBundle;
}

export function ChallengePanel({
  size,
  seed,
  lang,
  playerName,
  onChangePlayerName,
  elapsedSec,
  errors,
  hints,
  finalScore,
  isSolved,
  incomingChallenge,
  rematchSeed,
  onPlayRematchSeed,
  t,
}: ChallengePanelProps) {
  const [copiedKey, setCopiedKey] = useState<'challenge' | 'rematch' | null>(null);

  const shareUrl = useMemo(() => {
    return buildChallengeShareUrl({
      v: 1,
      sz: size,
      sd: seed,
      lg: lang,
      nm: playerName || undefined,
      t: isSolved ? elapsedSec : null,
      e: isSolved ? errors : 0,
      h: isSolved ? hints : 0,
      p: isSolved ? finalScore : null,
    });
  }, [size, seed, lang, playerName, isSolved, elapsedSec, errors, hints, finalScore]);

  const whatsappHref = useMemo(() => {
    const template = isSolved ? t.challenge.whatsappShareSolved : t.challenge.whatsappShareOpen;
    const msg = interpolate(template, {
      size,
      seed,
      time: elapsedSec,
      errors,
      hints,
      score: finalScore,
      url: shareUrl,
    });
    return buildWhatsAppHref(msg);
  }, [isSolved, t, size, seed, elapsedSec, errors, hints, finalScore, shareUrl]);

  const rematchUrl = useMemo(() => {
    return buildChallengeShareUrl({
      v: 1,
      sz: size,
      sd: rematchSeed,
      lg: lang,
      nm: playerName || undefined,
      t: null,
      e: 0,
      h: 0,
      p: null,
    });
  }, [size, rematchSeed, lang, playerName]);

  const rematchWhatsappHref = useMemo(() => {
    const msg = interpolate(t.challenge.whatsappRematch, {
      size,
      seed: rematchSeed,
      time: elapsedSec,
      score: finalScore,
      url: rematchUrl,
    });
    return buildWhatsAppHref(msg);
  }, [t, size, rematchSeed, elapsedSec, finalScore, rematchUrl]);

  const handleCopy = async (url: string, key: 'challenge' | 'rematch') => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Fallback via temporary textarea if clipboard API is restricted
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2200);
    }
  };

  let duelOutcome: 'win' | 'loss' | 'tie' | null = null;
  if (
    isSolved &&
    incomingChallenge &&
    incomingChallenge.p !== null &&
    incomingChallenge.t !== null
  ) {
    if (finalScore > incomingChallenge.p) duelOutcome = 'win';
    else if (finalScore < incomingChallenge.p) duelOutcome = 'loss';
    else if (elapsedSec < incomingChallenge.t) duelOutcome = 'win';
    else if (elapsedSec > incomingChallenge.t) duelOutcome = 'loss';
    else duelOutcome = 'tie';
  }

  return (
    <section
      aria-label={t.challenge.sectionTitle}
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4 text-[#D97706] shrink-0" aria-hidden="true" />
          <h3 className="font-display text-sm font-semibold text-[#0F172A]">
            {t.challenge.sectionTitle}
          </h3>
        </div>
        <span className="text-xs text-[#64748B] tabular-nums">{size}×{size} · {seed}</span>
      </div>

      {/* Duel Result Card when an incoming benchmark challenge is solved */}
      {isSolved && incomingChallenge && incomingChallenge.t !== null && incomingChallenge.p !== null && (
        <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-3">
          <div className="flex items-center gap-2">
            <Trophy
              className={`h-4 w-4 shrink-0 ${
                duelOutcome === 'win'
                  ? 'text-[#059669]'
                  : duelOutcome === 'loss'
                    ? 'text-[#D97706]'
                    : 'text-[#1E40AF]'
              }`}
              aria-hidden="true"
            />
            <span
              className={`text-xs font-bold ${
                duelOutcome === 'win'
                  ? 'text-[#059669]'
                  : duelOutcome === 'loss'
                    ? 'text-[#B45309]'
                    : 'text-[#1E40AF]'
              }`}
            >
              {duelOutcome === 'win'
                ? t.challenge.winLabel
                : duelOutcome === 'loss'
                  ? t.challenge.lossLabel
                  : t.challenge.tieLabel}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-start border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#64748B]">
                  <th className="py-1.5 font-medium text-start">{t.challenge.metricCol}</th>
                  <th className="py-1.5 font-semibold text-[#1E40AF] text-end">{t.challenge.youCol}</th>
                  <th className="py-1.5 font-semibold text-[#B45309] text-end">
                    {incomingChallenge.nm || t.challenge.challengerCol}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] tabular-nums">
                <tr>
                  <td className="py-1.5 text-[#334155]">{t.metrics.time}</td>
                  <td className="py-1.5 text-end font-semibold text-[#0F172A]">{elapsedSec}s</td>
                  <td className="py-1.5 text-end text-[#475569]">{incomingChallenge.t}s</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-[#334155]">{t.metrics.errors}</td>
                  <td className="py-1.5 text-end font-semibold text-[#0F172A]">{errors}</td>
                  <td className="py-1.5 text-end text-[#475569]">{incomingChallenge.e}</td>
                </tr>
                <tr>
                  <td className="py-1.5 text-[#334155]">{t.metrics.hints}</td>
                  <td className="py-1.5 text-end font-semibold text-[#0F172A]">{hints}</td>
                  <td className="py-1.5 text-end text-[#475569]">{incomingChallenge.h}</td>
                </tr>
                <tr>
                  <td className="py-1.5 font-semibold text-[#0F172A]">{t.metrics.score}</td>
                  <td className="py-1.5 text-end font-bold text-[#059669]">
                    {finalScore} {t.metrics.pointsUnit}
                  </td>
                  <td className="py-1.5 text-end font-semibold text-[#475569]">
                    {incomingChallenge.p} {t.metrics.pointsUnit}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Rematch Actions */}
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={rematchWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlayRematchSeed(rematchSeed)}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#059669] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#047857] whitespace-nowrap"
            >
              <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.challenge.rematchWhatsappBtn}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                void handleCopy(rematchUrl, 'rematch');
                onPlayRematchSeed(rematchSeed);
              }}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] whitespace-nowrap"
            >
              {copiedKey === 'rematch' ? (
                <Check className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
              )}
              <span>{copiedKey === 'rematch' ? t.challenge.copied : t.challenge.rematchCopyBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Player Name Input */}
      <div>
        <label
          htmlFor="kenkencue-player-name"
          className="block text-xs font-medium text-[#475569] mb-1"
        >
          {t.challenge.playerNameLabel}
        </label>
        <input
          id="kenkencue-player-name"
          type="text"
          maxLength={24}
          value={playerName}
          onChange={(e) => onChangePlayerName(e.target.value)}
          placeholder={t.challenge.playerNamePlaceholder}
          className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        />
      </div>

      {/* Benchmark Status Line */}
      <p className="text-xs leading-relaxed text-[#475569] tabular-nums">
        {isSolved
          ? interpolate(t.challenge.benchmarkAttached, {
              time: elapsedSec,
              errors,
              hints,
              score: finalScore,
            })
          : t.challenge.solveFirstNote}
      </p>

      {/* Primary Challenge CTA Buttons */}
      <div className="flex flex-wrap gap-2">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap"
        >
          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.challenge.whatsappBtn}</span>
        </a>

        <button
          type="button"
          onClick={() => void handleCopy(shareUrl, 'challenge')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          {copiedKey === 'challenge' ? (
            <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-[#475569]" aria-hidden="true" />
          )}
          <span>{copiedKey === 'challenge' ? t.challenge.copied : t.challenge.copyLinkBtn}</span>
        </button>
      </div>
    </section>
  );
}
