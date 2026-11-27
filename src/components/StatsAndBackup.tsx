import { Download, Printer, Trash2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { formatDuration, type GridSize } from '../engine/kenken';
import type { KenKenCueStore } from '../engine/storage';
import type { TranslationBundle } from '../i18n';

interface StatsAndBackupProps {
  store: KenKenCueStore;
  onExportJson: () => void;
  onImportJson: (raw: string) => boolean;
  onResetStats: () => void;
  onPrint: () => void;
  t: TranslationBundle;
}

export function StatsAndBackup({
  store,
  onExportJson,
  onImportJson,
  onResetStats,
  onPrint,
  t,
}: StatsAndBackupProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const wins = store.duelHistory.filter((d) => d.outcome === 'win').length;
  const losses = store.duelHistory.filter((d) => d.outcome === 'loss').length;
  const ties = store.duelHistory.filter((d) => d.outcome === 'tie').length;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportJson(text);
      setImportStatus(ok ? 'ok' : 'err');
    } catch {
      setImportStatus('err');
    } finally {
      e.target.value = '';
      window.setTimeout(() => setImportStatus('idle'), 3500);
    }
  };

  return (
    <section
      id="stats"
      className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-xl font-bold text-[#0F172A]">
          {t.stats.title}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4 text-[#475569]" aria-hidden="true" />
            <span>{t.controls.print}</span>
          </button>

          <button
            type="button"
            onClick={onExportJson}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.stats.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
          >
            <Upload className="h-4 w-4 text-[#475569]" aria-hidden="true" />
            <span>{t.stats.importJson}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={(e) => void handleFileChange(e)}
            className="hidden"
          />

          {confirmingReset ? (
            <button
              type="button"
              onClick={() => {
                onResetStats();
                setConfirmingReset(false);
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{t.stats.clearConfirmBtn}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setConfirmingReset(true);
                window.setTimeout(() => setConfirmingReset(false), 4000);
              }}
              aria-label={t.stats.clearConfirmBtn}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold text-[#64748B] hover:border-[#DC2626] hover:text-[#DC2626] whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {importStatus !== 'idle' && (
        <div
          role="status"
          className={`rounded-lg border px-3 py-2 text-xs font-medium ${
            importStatus === 'ok'
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#059669]'
              : 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]'
          }`}
        >
          {importStatus === 'ok' ? t.stats.importSuccess : t.stats.importError}
        </div>
      )}

      {/* 4 KPI Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-[#E2E8F0] py-4">
        <div>
          <div className="text-xs text-[#64748B]">{t.stats.totalSolved}</div>
          <div className="font-display text-2xl font-bold text-[#0F172A] tabular-nums mt-0.5">
            {store.totalSolved}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#64748B]">{t.stats.currentStreak}</div>
          <div className="font-display text-2xl font-bold text-[#1E40AF] tabular-nums mt-0.5">
            {store.currentStreak}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#64748B]">{t.stats.bestStreak}</div>
          <div className="font-display text-2xl font-bold text-[#0F172A] tabular-nums mt-0.5">
            {store.bestStreak}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#64748B]">{t.stats.duelRecord}</div>
          <div className="font-display text-2xl font-bold text-[#059669] tabular-nums mt-0.5">
            {wins}-{losses}-{ties}
          </div>
        </div>
      </div>

      {/* Best Marks by Size & Recent Duels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
            {t.stats.bestMarksTitle}
          </h3>
          <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
            {([4, 5, 6] as GridSize[]).map((sz) => {
              const mark = store.bestBySize[sz];
              return (
                <div
                  key={sz}
                  className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-sm"
                >
                  <span className="font-semibold text-[#0F172A]">
                    {t.controls.sizeShort[sz]}
                  </span>
                  {mark ? (
                    <span className="text-xs text-[#334155] tabular-nums">
                      {t.stats.bestTime}: <strong>{formatDuration(mark.bestTimeSec)}</strong> ·{' '}
                      {t.stats.bestScore}: <strong className="text-[#059669]">{mark.bestScore}</strong>
                    </span>
                  ) : (
                    <span className="text-xs text-[#94A3B8]">{t.stats.noRecordYet}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
            {t.stats.recentDuelsTitle}
          </h3>
          {store.duelHistory.length === 0 ? (
            <p className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs text-[#64748B]">
              {t.stats.noDuelsYet}
            </p>
          ) : (
            <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg max-h-48 overflow-y-auto">
              {store.duelHistory.slice(0, 6).map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs tabular-nums"
                >
                  <div className="min-w-0 truncate">
                    <span
                      className={`font-bold ${
                        d.outcome === 'win'
                          ? 'text-[#059669]'
                          : d.outcome === 'loss'
                            ? 'text-[#D97706]'
                            : 'text-[#1E40AF]'
                      }`}
                    >
                      {d.outcome.toUpperCase()}
                    </span>{' '}
                    <span className="text-[#0F172A] font-medium">
                      {d.size}×{d.size} · {d.seed}
                    </span>{' '}
                    <span className="text-[#64748B]">vs {d.challengerName}</span>
                  </div>
                  <div className="shrink-0 text-[#334155]">
                    {d.myTime}s ({d.myScore}) vs {d.challengerTime ?? '-'}s ({d.challengerScore ?? '-'})
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
