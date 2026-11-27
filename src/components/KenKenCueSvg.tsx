import type { BoardEvaluation, PuzzleData } from '../engine/kenken';
import type { ChallengePayload } from '../engine/challenge';
import type { TranslationBundle } from '../i18n';

interface KenKenCueSvgProps {
  puzzle: PuzzleData;
  evaluation: BoardEvaluation;
  elapsedSec: number;
  errors: number;
  hints: number;
  liveScore: number;
  incomingChallenge: ChallengePayload | null;
  t: TranslationBundle;
}

export function KenKenCueSvg({
  puzzle,
  evaluation,
  elapsedSec,
  errors,
  hints,
  liveScore,
  incomingChallenge,
  t,
}: KenKenCueSvgProps) {
  const { size, cages, cellToCage, opCounts } = puzzle;
  const gridPx = 120;
  const cellPx = gridPx / size;
  const ox = 16;
  const oy = 32;

  const statusColor = (cageId: number) => {
    const st = evaluation.cageStatuses[cageId] || 'empty';
    if (st === 'valid') return '#059669';
    if (st === 'conflict') return '#DC2626';
    if (st === 'partial') return '#1E40AF';
    return '#F1F5F9';
  };

  const hasDuel = incomingChallenge !== null && incomingChallenge.t !== null && incomingChallenge.p !== null;
  const challTime = incomingChallenge?.t ?? 0;
  const challScore = incomingChallenge?.p ?? 0;
  const maxTime = Math.max(elapsedSec, challTime, 30);
  const maxScore = Math.max(liveScore, challScore, 1000);

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 print-break-avoid">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-display text-sm font-semibold text-[#0F172A]">
          {t.svg.diagramTitle}
        </h3>
        <span className="text-xs text-[#64748B] tabular-nums">
          {cages.length} {t.svg.cageMapTitle.split(' ')[0]}
        </span>
      </div>

      <div dir="ltr">
        <svg
          viewBox="0 0 420 182"
          className="w-full h-auto block"
          role="img"
          aria-label={t.svg.diagramTitle}
        >
        {/* Left Zone: Mini Cage Status Map */}
        <text x="16" y="18" fontSize="11" fontWeight="600" fill="#334155">
          {t.svg.cageMapTitle}
        </text>

        <rect
          x={ox}
          y={oy}
          width={gridPx}
          height={gridPx}
          rx="4"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="2"
        />

        {Array.from({ length: size }, (_, r) =>
          Array.from({ length: size }, (_, c) => {
            const cid = cellToCage[r][c];
            return (
              <rect
                key={`${r}-${c}`}
                x={ox + c * cellPx}
                y={oy + r * cellPx}
                width={cellPx}
                height={cellPx}
                fill={statusColor(cid)}
                fillOpacity={evaluation.cageStatuses[cid] === 'empty' ? 1 : 0.22}
                stroke="#CBD5E1"
                strokeWidth="0.6"
              />
            );
          }),
        )}

        {/* Cage boundaries inside SVG */}
        {Array.from({ length: size }, (_, r) =>
          Array.from({ length: size }, (_, c) => {
            const cid = cellToCage[r][c];
            const x = ox + c * cellPx;
            const y = oy + r * cellPx;
            const lines = [];
            if (r > 0 && cellToCage[r - 1][c] !== cid) {
              lines.push(
                <line
                  key={`t-${r}-${c}`}
                  x1={x}
                  y1={y}
                  x2={x + cellPx}
                  y2={y}
                  stroke="#0F172A"
                  strokeWidth="1.6"
                />,
              );
            }
            if (c > 0 && cellToCage[r][c - 1] !== cid) {
              lines.push(
                <line
                  key={`l-${r}-${c}`}
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={y + cellPx}
                  stroke="#0F172A"
                  strokeWidth="1.6"
                />,
              );
            }
            return lines;
          }),
        )}

        {/* Legend under Mini Map */}
        <g transform="translate(16, 165)" fontSize="9.5" fill="#475569">
          <rect x="0" y="-7" width="8" height="8" rx="1.5" fill="#059669" fillOpacity="0.4" stroke="#059669" />
          <text x="11" y="0">{t.svg.valid}</text>
          <rect x="54" y="-7" width="8" height="8" rx="1.5" fill="#1E40AF" fillOpacity="0.35" stroke="#1E40AF" />
          <text x="65" y="0">{t.svg.partial}</text>
          <rect x="122" y="-7" width="8" height="8" rx="1.5" fill="#DC2626" fillOpacity="0.35" stroke="#DC2626" />
          <text x="133" y="0">{t.svg.conflict}</text>
        </g>

        {/* Divider */}
        <line x1="156" y1="14" x2="156" y2="168" stroke="#E2E8F0" strokeWidth="1" />

        {/* Right Zone: Operation Breakdown + Duel Bars */}
        <text x="172" y="18" fontSize="11" fontWeight="600" fill="#334155">
          {hasDuel ? t.svg.duelTitle : t.svg.opsLabel}
        </text>

        {/* 4 Basic Operators Row (+, -, ×, ÷) */}
        {(['+', '-', '×', '÷'] as const).map((op, idx) => {
          const bx = 172 + idx * 58;
          const by = 30;
          return (
            <g key={op} transform={`translate(${bx}, ${by})`}>
              <rect
                x="0"
                y="0"
                width="52"
                height="34"
                rx="6"
                fill="#F8FAFC"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text x="13" y="22" fontSize="14" fontWeight="700" fill="#D97706">
                {op}
              </text>
              <text
                x="42"
                y="21"
                fontSize="12"
                fontWeight="700"
                textAnchor="end"
                fill="#0F172A"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {opCounts[op]}
              </text>
            </g>
          );
        })}

        {hasDuel ? (
          <g transform="translate(172, 82)">
            {/* Time Bar */}
            <text x="0" y="10" fontSize="10" fontWeight="600" fill="#475569">
              {t.metrics.time}: {elapsedSec}s vs {challTime}s
            </text>
            <rect x="0" y="16" width="230" height="7" rx="3.5" fill="#F1F5F9" />
            <rect
              x="0"
              y="16"
              width={Math.max(8, Math.round((elapsedSec / maxTime) * 230))}
              height="7"
              rx="3.5"
              fill="#1E40AF"
            />
            <rect x="0" y="26" width="230" height="7" rx="3.5" fill="#F1F5F9" />
            <rect
              x="0"
              y="26"
              width={Math.max(8, Math.round((challTime / maxTime) * 230))}
              height="7"
              rx="3.5"
              fill="#D97706"
            />

            {/* Score Bar */}
            <text x="0" y="50" fontSize="10" fontWeight="600" fill="#475569">
              {t.metrics.score}: {liveScore} vs {challScore}
            </text>
            <rect x="0" y="56" width="230" height="7" rx="3.5" fill="#F1F5F9" />
            <rect
              x="0"
              y="56"
              width={Math.max(8, Math.round((liveScore / maxScore) * 230))}
              height="7"
              rx="3.5"
              fill="#059669"
            />
            <rect x="0" y="66" width="230" height="7" rx="3.5" fill="#F1F5F9" />
            <rect
              x="0"
              y="66"
              width={Math.max(8, Math.round((challScore / maxScore) * 230))}
              height="7"
              rx="3.5"
              fill="#D97706"
            />

            <text x="0" y="88" fontSize="9.5" fill="#475569" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {t.svg.you}: {errors} err · {hints} hint | {t.svg.challenger}: {incomingChallenge?.e ?? 0} err · {incomingChallenge?.h ?? 0} hint
            </text>
          </g>
        ) : (
          <g transform="translate(172, 82)">
            <text x="0" y="10" fontSize="10" fontWeight="600" fill="#475569">
              {t.metrics.cells}: {evaluation.filledCount}/{evaluation.totalCells}
            </text>
            <rect x="0" y="18" width="230" height="10" rx="5" fill="#F1F5F9" />
            <rect
              x="0"
              y="18"
              width={Math.round((evaluation.filledCount / evaluation.totalCells) * 230)}
              height="10"
              rx="5"
              fill={evaluation.isSolved ? '#059669' : '#1E40AF'}
            />

            <text x="0" y="50" fontSize="10" fontWeight="600" fill="#475569">
              {t.metrics.score}: {liveScore} {t.metrics.pointsUnit}
            </text>
            <rect x="0" y="58" width="230" height="10" rx="5" fill="#F1F5F9" />
            <rect
              x="0"
              y="58"
              width={Math.min(230, Math.max(8, Math.round((liveScore / maxScore) * 230)))}
              height="10"
              rx="5"
              fill="#D97706"
            />

            <text x="0" y="86" fontSize="9.5" fill="#64748B" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {t.metrics.time}: {elapsedSec}s · {t.metrics.errors}: {errors} · {t.metrics.hints}: {hints}
            </text>
          </g>
        )}
        </svg>
      </div>
    </div>
  );
}
