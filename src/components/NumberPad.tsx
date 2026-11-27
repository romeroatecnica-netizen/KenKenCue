import { CheckCircle2, Eraser, Lightbulb, PencilLine, RotateCcw, Undo2 } from 'lucide-react';
import type { GridSize } from '../engine/kenken';
import type { TranslationBundle } from '../i18n';

interface NumberPadProps {
  size: GridSize;
  notesMode: boolean;
  canUndo: boolean;
  isSolved: boolean;
  onDigit: (digit: number) => void;
  onErase: () => void;
  onToggleNotes: () => void;
  onUndo: () => void;
  onCheck: () => void;
  onHint: () => void;
  onReset: () => void;
  t: TranslationBundle;
}

export function NumberPad({
  size,
  notesMode,
  canUndo,
  isSolved,
  onDigit,
  onErase,
  onToggleNotes,
  onUndo,
  onCheck,
  onHint,
  onReset,
  t,
}: NumberPadProps) {
  const digits = Array.from({ length: size }, (_, i) => i + 1);

  return (
    <div className="no-print space-y-3">
      {/* Digit Buttons 1..N + Erase */}
      <div
        className="grid gap-2"
        style={{
          gridTemplateColumns: `repeat(${size + 1}, minmax(0, 1fr))`,
        }}
      >
        {digits.map((d) => (
          <button
            key={d}
            type="button"
            disabled={isSolved}
            onClick={() => onDigit(d)}
            className="min-h-[48px] rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] font-display text-lg font-bold text-[#0F172A] tabular-nums shadow-2xs transition-colors hover:border-[#1E40AF] hover:bg-[#EFF6FF] hover:text-[#1E40AF] active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
          >
            {d}
          </button>
        ))}

        <button
          type="button"
          disabled={isSolved}
          onClick={onErase}
          aria-label={t.controls.erase}
          title={t.controls.erase}
          className="min-h-[48px] flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] transition-colors hover:border-[#DC2626] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-45 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          <Eraser className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={isSolved}
          onClick={onToggleNotes}
          aria-pressed={notesMode}
          className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] disabled:opacity-45 ${
            notesMode
              ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
              : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notesMode ? t.controls.notesOn : t.controls.notesOff}</span>
        </button>

        <button
          type="button"
          disabled={!canUndo || isSolved}
          onClick={onUndo}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F8FAFC] disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          <Undo2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.controls.undo}</span>
        </button>

        <button
          type="button"
          disabled={isSolved}
          onClick={onCheck}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#059669] transition-colors hover:border-[#059669] hover:bg-[#ECFDF5] disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.controls.check}</span>
        </button>

        <button
          type="button"
          disabled={isSolved}
          onClick={onHint}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#FCD34D] bg-[#FFFBEB] px-3 py-2 text-xs font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7] disabled:opacity-45 disabled:pointer-events-none whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
        >
          <Lightbulb className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
          <span>{t.controls.hint}</span>
          <span className="tabular-nums opacity-85">({t.controls.hintCost})</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#F8FAFC] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF]"
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.controls.reset}</span>
        </button>
      </div>
    </div>
  );
}
