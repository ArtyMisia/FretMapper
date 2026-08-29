import { InstrumentConfig } from '../types';

// Helper to calculate frequency given open string frequency and fret number
export function getFrequency(openFreq: number, fret: number): number {
  return openFreq * Math.pow(2, fret / 12);
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Helper to get note name and octave from open string note and fret
export function getNoteAtFret(openNote: string, openOctave: number, fret: number): { note: string; octave: number; fullName: string } {
  const noteIndex = NOTE_NAMES.indexOf(openNote.toUpperCase());
  if (noteIndex === -1) return { note: openNote, octave: openOctave, fullName: `${openNote}${openOctave}` };

  const totalSemitones = noteIndex + fret;
  const noteOffset = totalSemitones % 12;
  const octaveOffset = Math.floor(totalSemitones / 12);

  const note = NOTE_NAMES[noteOffset];
  const octave = openOctave + octaveOffset;
  return {
    note,
    octave,
    fullName: `${note}${octave}`
  };
}

export const INSTRUMENTS: Record<string, InstrumentConfig> = {
  ukulele: {
    id: 'ukulele',
    name: 'Ukulele',
    description: 'Standard Re-entrant Tuning (G4 - C4 - E4 - A4)',
    defaultMaxFret: 12,
    strings: [
      { name: 'G4', note: 'G', octave: 4, frequency: 392.00 }, // 4th string (top)
      { name: 'C4', note: 'C', octave: 4, frequency: 261.63 }, // 3rd string
      { name: 'E4', note: 'E', octave: 4, frequency: 329.63 }, // 2nd string
      { name: 'A4', note: 'A', octave: 4, frequency: 440.00 }, // 1st string (bottom)
    ]
  },
  bass: {
    id: 'bass',
    name: 'Bass (4-String)',
    description: 'Standard Tuning (E1 - A1 - D2 - G2)',
    defaultMaxFret: 12,
    strings: [
      { name: 'E1', note: 'E', octave: 1, frequency: 41.20 },  // 4th string (thickest / top)
      { name: 'A1', note: 'A', octave: 1, frequency: 55.00 },  // 3rd string
      { name: 'D2', note: 'D', octave: 2, frequency: 73.42 },  // 2nd string
      { name: 'G2', note: 'G', octave: 2, frequency: 98.00 },  // 1st string (thinnest / bottom)
    ]
  },
  guitar: {
    id: 'guitar',
    name: 'Guitar (6-String)',
    description: 'Standard Tuning (E2 - A2 - D3 - G3 - B3 - E4)',
    defaultMaxFret: 12,
    strings: [
      { name: 'E2', note: 'E', octave: 2, frequency: 82.41 },  // 6th string (Low E - top)
      { name: 'A2', note: 'A', octave: 2, frequency: 110.00 }, // 5th string
      { name: 'D3', note: 'D', octave: 3, frequency: 146.83 }, // 4th string
      { name: 'G3', note: 'G', octave: 3, frequency: 196.00 }, // 3rd string
      { name: 'B3', note: 'B', octave: 3, frequency: 246.94 }, // 2nd string
      { name: 'E4', note: 'E', octave: 4, frequency: 329.63 }, // 1st string (High E - bottom)
    ]
  },
  piano: {
    id: 'piano',
    name: 'Piano (Keyboard)',
    description: '2-Octave Piano Keyboard (C3 - C5)',
    defaultMaxFret: 0,
    strings: (() => {
      const pianoNotes = [];
      for (let octave = 3; octave <= 5; octave++) {
        const maxIdx = (octave === 5) ? 0 : 11;
        for (let i = 0; i <= maxIdx; i++) {
          const note = NOTE_NAMES[i];
          const semitonesFromC4 = (octave - 4) * 12 + i;
          const frequency = 261.63 * Math.pow(2, semitonesFromC4 / 12);
          pianoNotes.push({
            name: `${note}${octave}`,
            note,
            octave,
            frequency: parseFloat(frequency.toFixed(2))
          });
        }
      }
      return pianoNotes;
    })()
  }
};
