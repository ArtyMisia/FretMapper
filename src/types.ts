import { Language } from './utils/i18n';

export type InstrumentId = 'ukulele' | 'bass' | 'guitar' | 'piano';

export interface StringInfo {
  name: string; // e.g., 'G4', 'E2'
  note: string; // note letter without octave e.g. 'G'
  octave: number;
  frequency: number; // Hz of open string
}

export interface InstrumentConfig {
  id: InstrumentId;
  name: string;
  strings: StringInfo[]; // From lowest pitched string (top on guitar/bass) to highest pitched string (bottom) OR custom order. Usually physical top-to-bottom or standard layout.
  defaultMaxFret: number;
  description: string;
}

export type PracticeMode = 'random' | 'single_string' | 'progressive';

export interface AppSettings {
  instrumentId: InstrumentId;
  fretRange: number; // max fret e.g. 3, 5, 6, 12
  activeStrings: number[]; // indices of strings included in training
  revealDelay: number; // seconds (0, 0.1, 0.25, 0.5, 1, 1.5, 2, 3)
  answerDisplayTime: number; // seconds e.g. 1.0
  questionInterval: number; // seconds e.g. 1.5
  direction: 'normal' | 'mirror'; // normal (head left), mirror (head right)
  autoPlay: boolean;
  showNoteNames: boolean; // whether to show note names like 'C4' on the fret
  singleStringTarget: number; // string index when in single string mode
  practiceMode: PracticeMode;
  progressiveLevel: number; // 1 to 4+
  language: Language;
}

export interface QuestionState {
  stringIndex: number;
  fret: number;
  frequency: number;
  noteName: string;
}

export type TrainingPhase = 'idle' | 'playing_sound' | 'waiting_reveal' | 'revealed' | 'paused';

export interface SessionStats {
  totalPracticed: number;
  correctStreak: number;
  maxStreak: number;
  history: {
    instrumentId: InstrumentId;
    stringIndex: number;
    fret: number;
    noteName: string;
    timestamp: number;
  }[];
}
