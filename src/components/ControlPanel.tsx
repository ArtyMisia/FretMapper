import React from 'react';
import { AppSettings, InstrumentConfig, TrainingPhase } from '../types';
import { Volume2, Play, Pause, Repeat, SkipForward, Sliders, Eye, EyeOff, Clock } from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface ControlPanelProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  instrument: InstrumentConfig;
  trainingPhase: TrainingPhase;
  onReplaySound: () => void;
  onNextQuestion: () => void;
  language: Language;
  onToggleAutoPlay: () => void;
  onStartTraining: () => void;
  onStopTraining: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  onUpdateSettings,
  instrument,
  trainingPhase,
  onReplaySound,
  onNextQuestion,
  language,
  onToggleAutoPlay,
  onStartTraining,
  onStopTraining,
}) => {
  const t = translations[language];
  const revealDelayOptions = [0, 0.1, 0.25, 0.5, 1, 1.5, 2, 3];
  const intervalOptions = [0.5, 1.0, 1.5, 2.0, 3.0, 5.0];

  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* Reveal Delay Card */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col justify-between">
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2">{t.revealDelay}</label>
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-2xl font-mono text-white">
              {settings.revealDelay.toFixed(2)}
              <span className="text-sm ml-1 text-white/40">sec</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-1">
          {revealDelayOptions.slice(0, 4).map((delay) => (
            <button
              key={`delay-${delay}`}
              onClick={() => onUpdateSettings({ revealDelay: delay })}
              className={`py-1 text-[10px] font-mono border transition-all ${
                settings.revealDelay === delay
                  ? 'border-orange-500 text-orange-500 bg-orange-500/10 font-bold'
                  : 'border-white/10 text-white/40 hover:text-white'
              }`}
            >
              {delay}s
            </button>
          ))}
        </div>
      </div>

      {/* Question Interval Card (Time from light display to next note) */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col justify-between">
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-2" title="Time from light display to next question">
            {language === 'ja' ? '次の音までの間隔' : 'Next Note Interval'}
          </label>
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-2xl font-mono text-white">
              {settings.questionInterval.toFixed(1)}
              <span className="text-sm ml-1 text-white/40">sec</span>
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {intervalOptions.slice(0, 3).map((sec) => (
            <button
              key={`interval-${sec}`}
              onClick={() => onUpdateSettings({ questionInterval: sec })}
              className={`py-1 text-[10px] font-mono border transition-all ${
                settings.questionInterval === sec
                  ? 'border-orange-500 text-orange-500 bg-orange-500/10 font-bold'
                  : 'border-white/10 text-white/40 hover:text-white'
              }`}
            >
              {sec}s
            </button>
          ))}
        </div>
      </div>

      {/* Fret Range & Orientation Card */}
      <div className="bg-white/5 p-6 rounded-xl border border-white/5 flex flex-col justify-between">
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-white/40 mb-3">{t.fretRange}</label>
          <div className="flex gap-1.5 mb-3">
            {[3, 5, 6, 12].map((fret) => (
              <button
                key={`fret-range-${fret}`}
                onClick={() => onUpdateSettings({ fretRange: fret })}
                className={`flex-grow py-1.5 text-[10px] uppercase border font-bold transition-all ${
                  settings.fretRange === fret
                    ? 'border-orange-500 text-orange-500 bg-orange-500/10'
                    : 'border-white/10 text-white/40 hover:text-white'
                }`}
              >
                0-{fret}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] text-white/40 uppercase tracking-widest pt-2 border-t border-white/5">
          <span>{t.noteNames}:</span>
          <button
            onClick={() => onUpdateSettings({ showNoteNames: !settings.showNoteNames })}
            className="text-orange-400 font-bold hover:underline"
          >
            {settings.showNoteNames ? t.on : t.off}
          </button>
        </div>
      </div>

      {/* Action / Replay Button Card */}
      <div className="flex flex-col gap-2.5">
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={onStartTraining}
            className="py-2.5 px-1 rounded-xl text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1 bg-orange-500 hover:bg-orange-600 text-black shadow-md shadow-orange-500/20 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{t.start}</span>
          </button>
          <button
            onClick={onStopTraining}
            className="py-2.5 px-1 rounded-xl text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1 bg-white/5 border border-white/10 text-white/70 hover:text-white transition-all"
          >
            <Pause className="w-3.5 h-3.5 fill-current" />
            <span>{t.stop}</span>
          </button>
          <button
            onClick={onToggleAutoPlay}
            className={`py-2.5 px-1 rounded-xl text-[10px] uppercase font-bold tracking-widest flex items-center justify-center gap-1 transition-all ${
              settings.autoPlay
                ? 'bg-orange-500/20 border border-orange-500/50 text-orange-400 shadow-md shadow-orange-500/10'
                : 'bg-white/5 border border-white/10 text-white/50 hover:text-white'
            }`}
            title="Auto Play"
          >
            <Repeat className="w-3.5 h-3.5" />
            <span>{t.autoPlay}</span>
          </button>
        </div>

        <button
          onClick={onReplaySound}
          className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-black font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 text-xs shadow-md shadow-orange-500/10"
        >
          <Volume2 className="w-4 h-4" />
          <span>{t.replayNote}</span>
        </button>
      </div>

    </div>
  );
};
