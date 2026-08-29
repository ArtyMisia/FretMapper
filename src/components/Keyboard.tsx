import React from 'react';
import { InstrumentConfig, QuestionState } from '../types';
import { getNoteColor } from '../utils/color';

interface KeyboardProps {
  instrument: InstrumentConfig;
  question: QuestionState | null;
  showNoteNames: boolean;
}

export const Keyboard: React.FC<KeyboardProps> = ({
  instrument,
  question,
  showNoteNames,
}) => {
  const notes = instrument.strings; // C3 to C5 chromatic

  const isBlackKey = (noteName: string) => noteName.includes('#') || noteName.includes('b');

  const noteColor = question ? getNoteColor(question.noteName) : '#FF0000';

  const whiteKeys = notes.filter((n) => !isBlackKey(n.name));

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
      {/* Current Pitch Header Banner */}
      <div className="bg-[#121216] border border-white/10 rounded-2xl p-5 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse"></div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white/90">Piano Keyboard Training</h2>
            <p className="text-xs text-white/50">{instrument.description}</p>
          </div>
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

      {/* Keyboard Stage */}
      <div className="relative bg-[#18181C] border border-white/10 rounded-3xl p-8 shadow-2xl flex flex-col items-center overflow-x-auto">
        <div className="relative flex justify-center py-4 select-none min-w-[750px]">
          {/* White keys container */}
          <div className="flex relative">
            {whiteKeys.map((wKey) => {
              const globalIndex = notes.findIndex((n) => n.name === wKey.name);
              const isTarget = question && question.stringIndex === globalIndex;

              return (
                <div
                  key={wKey.name}
                  className={`relative w-12 h-52 bg-white border border-black/20 rounded-b-xl flex flex-col justify-end items-center pb-4 transition-all duration-200 cursor-pointer shadow-md ${
                    isTarget ? 'brightness-110' : 'hover:bg-zinc-100'
                  }`}
                  style={{
                    backgroundColor: isTarget ? noteColor : '#FFFFFF',
                    color: isTarget ? '#FFFFFF' : '#333333',
                    boxShadow: isTarget ? `0 0 40px ${noteColor}, inset 0 0 15px rgba(255,255,255,0.5)` : undefined
                  }}
                >
                  {(showNoteNames || isTarget) && (
                    <span className={`text-[11px] font-mono font-bold ${isTarget ? 'bg-black/80 px-1.5 py-0.5 rounded text-white' : 'opacity-70'}`}>
                      {wKey.name}
                    </span>
                  )}
                </div>
              );
            })}

            {/* Black keys positioned over white keys */}
            {notes.map((keyInfo, idx) => {
              if (!isBlackKey(keyInfo.name)) return null;
              const isTarget = question && question.stringIndex === idx;

              const baseNoteName = keyInfo.name.charAt(0) + (keyInfo.name.includes('#') ? '#' : 'b');
              const octave = keyInfo.octave;
              const whiteKeyBeforeName = `${baseNoteName === 'C#' || baseNoteName === 'Db' ? 'C' :
                baseNoteName === 'D#' || baseNoteName === 'Eb' ? 'D' :
                baseNoteName === 'F#' || baseNoteName === 'Gb' ? 'F' :
                baseNoteName === 'G#' || baseNoteName === 'Ab' ? 'G' : 'A'}${octave}`;

              const whiteKeyIndex = whiteKeys.findIndex((wk) => wk.name === whiteKeyBeforeName);
              if (whiteKeyIndex === -1) return null;

              const leftPosition = (whiteKeyIndex + 1) * 48 - 14;

              return (
                <div
                  key={keyInfo.name}
                  className={`absolute top-0 w-7 h-32 bg-[#1E1E24] border border-black/80 rounded-b-lg z-20 flex flex-col justify-end items-center pb-2 transition-all duration-200 cursor-pointer shadow-lg ${
                    isTarget ? 'brightness-125' : 'hover:bg-zinc-800'
                  }`}
                  style={{
                    left: `${leftPosition}px`,
                    backgroundColor: isTarget ? noteColor : '#1E1E24',
                    color: '#FFFFFF',
                    boxShadow: isTarget ? `0 0 40px ${noteColor}` : '0 4px 6px rgba(0,0,0,0.6)'
                  }}
                >
                  {(showNoteNames || isTarget) && (
                    <span className={`text-[9px] font-mono font-bold ${isTarget ? 'bg-black/90 px-1 rounded text-white' : 'text-white/80'}`}>
                      {keyInfo.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-xs text-white/40 mt-4 flex items-center gap-2">
          <span>2-Octave Piano Keyboard (C3 to C5)</span>
          <span>•</span>
          <span>Active Note Lighting Active</span>
        </div>
      </div>
    </div>
  );
};
