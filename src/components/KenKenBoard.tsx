import { AlertTriangle } from 'lucide-react';
import { cellKey, type BoardEvaluation, type CellCoord, type PuzzleData } from '../engine/kenken';

interface KenKenBoardProps {
  puzzle: PuzzleData;
  board: number[][];
  notes: number[][][];
  selectedCell: CellCoord | null;
  hintedCells: Set<string>;
  checkedMistakes: Set<string>;
  evaluation: BoardEvaluation;
  isSolved: boolean;
  onSelectCell: (coord: CellCoord) => void;
}

export function KenKenBoard({
  puzzle,
  board,
  notes,
  selectedCell,
  hintedCells,
  checkedMistakes,
  evaluation,
  isSolved,
  onSelectCell,
}: KenKenBoardProps) {
  const { size, cages, cellToCage } = puzzle;
  const selectedCageId =
    selectedCell !== null ? cellToCage[selectedCell.r][selectedCell.c] : -1;
  const selectedValue =
    selectedCell !== null ? board[selectedCell.r]?.[selectedCell.c] || 0 : 0;

  const anchorMap = new Map<string, (typeof cages)[number]>();
  for (const cage of cages) {
    anchorMap.set(cellKey(cage.anchor.r, cage.anchor.c), cage);
  }

  return (
    <div className="w-full max-w-[460px] mx-auto select-none">
      <div
        dir="ltr"
        role="grid"
        aria-label={`${size}x${size} KenKen Calcudoku grid`}
        className="grid bg-[#FFFFFF] border-[3px] border-[#0F172A] rounded-lg overflow-hidden shadow-xs"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          aspectRatio: '1 / 1',
        }}
      >
        {Array.from({ length: size }, (_, r) =>
          Array.from({ length: size }, (_, c) => {
            const key = cellKey(r, c);
            const cageId = cellToCage[r][c];
            const cage = cages[cageId];
            const anchorCage = anchorMap.get(key);
            const val = board[r]?.[c] || 0;
            const cellNotes = notes[r]?.[c] || [];

            const sameTop = r > 0 && cellToCage[r - 1][c] === cageId;
            const sameRight = c < size - 1 && cellToCage[r][c + 1] === cageId;
            const sameBottom = r < size - 1 && cellToCage[r + 1][c] === cageId;
            const sameLeft = c > 0 && cellToCage[r][c - 1] === cageId;

            const isSelected = selectedCell?.r === r && selectedCell?.c === c;
            const isSameRowOrCol =
              selectedCell !== null &&
              !isSelected &&
              (selectedCell.r === r || selectedCell.c === c);
            const isSameCage = selectedCageId === cageId && !isSelected;
            const isSameValue = selectedValue > 0 && val === selectedValue && !isSelected;

            const hasRowColConflict = evaluation.rowColConflicts.has(key);
            const hasCageConflict = evaluation.cageConflicts.has(cageId);
            const isCheckedMistake = checkedMistakes.has(key);
            const isHinted = hintedCells.has(key);
            const hasConflict = hasRowColConflict || hasCageConflict || isCheckedMistake;

            let bgClass = 'bg-[#FFFFFF]';
            if (isSolved) {
              bgClass = 'bg-[#ECFDF5]';
            } else if (isSelected) {
              bgClass = 'bg-[#DBEAFE]';
            } else if (hasConflict) {
              bgClass = 'bg-[#FEF2F2]';
            } else if (isSameValue) {
              bgClass = 'bg-[#E0E7FF]';
            } else if (isSameCage) {
              bgClass = 'bg-[#FFFBEB]';
            } else if (isSameRowOrCol) {
              bgClass = 'bg-[#F8FAFC]';
            }

            let textClass = 'text-[#0F172A]';
            if (isSolved) {
              textClass = 'text-[#059669]';
            } else if (hasConflict) {
              textClass = 'text-[#DC2626]';
            } else if (isHinted) {
              textClass = 'text-[#D97706]';
            } else if (isSelected) {
              textClass = 'text-[#1E40AF]';
            }

            const cageLabel = anchorCage
              ? `${anchorCage.target}${anchorCage.op}`
              : '';

            const noteCols = size === 4 ? 2 : 3;

            return (
              <button
                key={key}
                type="button"
                role="gridcell"
                aria-selected={isSelected}
                aria-label={`Row ${r + 1} Column ${c + 1}${cage ? `, Cage ${cage.target}${cage.op}` : ''}${val ? `, Value ${val}` : ', Empty'}${hasConflict ? ', Conflict' : ''}`}
                onClick={() => onSelectCell({ r, c })}
                className={`relative flex items-center justify-center p-1 transition-colors duration-100 focus:outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E40AF] ${bgClass}`}
                style={{
                  borderTop: r === 0 ? 'none' : sameTop ? '1px solid #CBD5E1' : '2.5px solid #0F172A',
                  borderLeft: c === 0 ? 'none' : sameLeft ? '1px solid #CBD5E1' : '2.5px solid #0F172A',
                  borderRight: c === size - 1 ? 'none' : sameRight ? '0px' : '0px',
                  borderBottom: r === size - 1 ? 'none' : sameBottom ? '0px' : '0px',
                }}
              >
                {anchorCage && (
                  <span
                    dir="ltr"
                    className={`absolute top-0.5 left-1 font-display font-bold leading-none tabular-nums pointer-events-none ${
                      size === 6 ? 'text-[11px] sm:text-xs' : 'text-xs sm:text-[13px]'
                    } ${hasCageConflict ? 'text-[#DC2626]' : 'text-[#0F172A]'}`}
                  >
                    {cageLabel}
                  </span>
                )}

                {hasConflict && !isSolved && (
                  <AlertTriangle
                    className="absolute top-0.5 right-0.5 h-3 w-3 text-[#DC2626] pointer-events-none no-print"
                    aria-hidden="true"
                  />
                )}

                {val > 0 ? (
                  <span
                    className={`font-display font-bold tabular-nums leading-none ${
                      size === 4
                        ? 'text-3xl sm:text-4xl'
                        : size === 5
                          ? 'text-2xl sm:text-3xl'
                          : 'text-xl sm:text-2xl'
                    } ${textClass}`}
                  >
                    {val}
                  </span>
                ) : cellNotes.length > 0 ? (
                  <div
                    className="grid w-full h-full pt-3.5 px-1 pb-0.5 place-items-center"
                    style={{
                      gridTemplateColumns: `repeat(${noteCols}, minmax(0, 1fr))`,
                    }}
                  >
                    {Array.from({ length: size }, (_, i) => i + 1).map((d) => (
                      <span
                        key={d}
                        className={`text-[10px] sm:text-[11px] font-medium tabular-nums leading-none ${
                          cellNotes.includes(d) ? 'text-[#475569]' : 'text-transparent'
                        }`}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                ) : null}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}
