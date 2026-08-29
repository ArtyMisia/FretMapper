import React from 'react';
import { InstrumentConfig, QuestionState, TrainingPhase } from '../types';
import { getNoteAtFret } from '../data/instruments';
import { getNoteColor } from '../utils/color';

interface FretboardProps {
  instrument: InstrumentConfig;
  fretRange: number; // max fret (e.g., 3, 5, 6, 12)
  direction: 'normal' | 'mirror'; // normal = head left, mirror = head right
  question: QuestionState | null;
  trainingPhase: TrainingPhase;
  showNoteNames: boolean;
  activeStrings: number[];
}

export const Fretboard: React.FC<FretboardProps> = ({
  instrument,
  fretRange,
  direction,
  question,
  trainingPhase,
  showNoteNames,
  activeStrings,
}) => {
  // Generate array of frets from 0 (nut) to fretRange
  const frets = Array.from({ length: fretRange + 1 }, (_, i) => i);

  // If direction is mirror, reverse the fret order visually (headstock on right)
  const displayedFrets = direction === 'mirror' ? [...frets].reverse() : frets;

  // Fret marker positions (dots)
  const markerFrets = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];

  // Helper to check if a fret has a single dot or double dot (fret 12)
  const getFretMarkerType = (fretNum: number) => {
    if (fretNum === 12 || fretNum === 24) return 'double';
    if (markerFrets.includes(fretNum)) return 'single';
    return null;
  };

  const isRevealed = trainingPhase === 'revealed';

  // Roman numerals for standard fret markers
  const romanMap: Record<number, string> = {
    1: 'I',
    2: 'II',
    3: 'III',
    4: 'IV',
    5: 'V',
    6: 'VI',
    7: 'VII',
    9: 'IX',
    12: 'XII'
  };

  const noteColor = question ? getNoteColor(question.noteName) : '#FF0000';

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
      {/* Current Pitch Header Banner if active */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 block mb-1">Active Instrument</span>
          <span className="text-xl font-light text-white tracking-wide">{instrument.name} ({instrument.description})</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Current Pitch</span>
          <span
            className="text-3xl font-mono font-bold transition-colors duration-300"
            style={{ color: noteColor }}
          >
            {question ? question.noteName : '---'}
          </span>
        </div>
      </div>

      {/* Fretboard Box */}
      <div className="relative w-full h-[340px] bg-[#121214] border border-white/5 rounded-2xl flex items-center shadow-2xl overflow-x-auto p-4">

        {/* Headstock / Nut Indicator Bar on Left/Right */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#1A1A1E] border-r border-white/10 z-10 flex items-center justify-center">
          <div className="w-1 h-[80%] bg-white/10 rounded-full"></div>
        </div>

        <div
          className="flex-grow h-full grid relative pl-12 min-w-[700px]"
          style={{
            gridTemplateColumns: displayedFrets.map((f) => (f === 0 ? '0.5fr' : '1fr')).join(' ')
          }}
        >

          {/* Fret wire lines background */}
          <div className="absolute top-0 bottom-0 left-12 right-0 flex flex-col justify-between py-12 px-2 pointer-events-none">
            {instrument.strings.map((_, sIdx) => {
              const thickness = sIdx === 0 ? 'h-[4px]' : sIdx === 1 ? 'h-[3px]' : sIdx === 2 ? 'h-[2px]' : 'h-[1px]';
              return (
                <div key={`string-line-${sIdx}`} className={`w-full bg-white/20 ${thickness} shadow-[0_1px_2px_rgba(255,255,255,0.05)]`} />
              );
            })}
          </div>

          {/* Fret Columns & Labels */}
          {displayedFrets.map((fret) => {
            const isNut = fret === 0;
            const marker = getFretMarkerType(fret);
            const roman = romanMap[fret];

            return (
              <div
                key={`fret-col-${fret}`}
                className={`border-r border-white/10 h-full flex flex-col justify-between items-center relative ${
                  isNut ? 'bg-white/[0.02]' : ''
                }`}
              >
                {/* Fret Dot Inlay */}
                {marker && !isNut && (
                  <div className="absolute top-1/2 -translate-y-1/2 flex flex-col gap-12 pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                    {marker === 'double' && <div className="w-2 h-2 rounded-full bg-white/20" />}
                  </div>
                )}

                {/* Top spacer */}
                <div className="pt-2"></div>

                {/* Fret bottom label */}
                <div className={`pb-4 text-[10px] ${roman || isNut ? 'text-white/60 font-bold' : 'text-white/20'} uppercase tracking-tighter`}>
                  {isNut ? 'Open' : (roman || fret)}
                </div>
              </div>
            );
          })}

          {/* Target Indicator Overlay */}
          {question && isRevealed && (() => {
            const totalUnits = displayedFrets.reduce((acc, f) => acc + (f === 0 ? 0.5 : 1), 0);
            let currentUnits = 0;
            let targetCenterPercent = 50;

            for (let i = 0; i < displayedFrets.length; i++) {
              const f = displayedFrets[i];
              const unit = f === 0 ? 0.5 : 1;
              if (f === question.fret) {
                targetCenterPercent = ((currentUnits + unit / 2) / totalUnits) * 100;
                break;
              }
              currentUnits += unit;
            }

            return (
              <div
                className="absolute z-30 transition-all duration-300"
                style={{
                  top: `${(question.stringIndex / (instrument.strings.length - 1 || 1)) * 80 + 10}%`,
                  left: `${targetCenterPercent}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
              <div
                className="w-12 h-12 rounded-full animate-pulse flex items-center justify-center border-4 border-white/20 transition-all duration-300 shadow-[0_0_40px_currentColor]"
                style={{
                  backgroundColor: noteColor,
                  color: noteColor,
                  boxShadow: `0 0 50px ${noteColor}, 0 0 20px ${noteColor}`
                }}
              >
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div
                className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black/90 px-2.5 py-1 border border-white/20 text-[10px] uppercase tracking-widest whitespace-nowrap font-mono font-bold shadow-xl"
                style={{ color: noteColor }}
              >
                {question.noteName} ({question.fret === 0 ? 'Open' : `Fret ${question.fret}`})
              </div>
            </div>
            );
          })()}

        </div>
      </div>
    </div>
  );
};
