import React from 'react';
import { InstrumentId } from '../types';
import { INSTRUMENTS } from '../data/instruments';
import { Music, Settings, Award, Flame, RefreshCw, Play, Pause, Repeat } from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface NavbarProps {
  currentInstrument: InstrumentId;
  onSelectInstrument: (id: InstrumentId) => void;
  streak: number;
  totalPracticed: number;
  onOpenSettings: () => void;
  isAutoPlay: boolean;
  onToggleAutoPlay: () => void;
  onStartTraining: () => void;
  onStopTraining: () => void;
  onTriggerNext: () => void;
  trainingPhase: string;
  language: Language;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentInstrument,
  onSelectInstrument,
  streak,
  totalPracticed,
  onOpenSettings,
  isAutoPlay,
  onToggleAutoPlay,
  onStartTraining,
  onStopTraining,
  onTriggerNext,
  trainingPhase,
  language,
}) => {
  const t = translations[language];

  return (
    <header className="border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur-md sticky top-0 z-30 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-4">
        {/* Logo & Instrument Tabs */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:block">
            <h1 className="text-[9px] uppercase tracking-[0.2em] text-white/40 mb-1">{t.trainingProtocol}</h1>
          </div>
          <div className="flex gap-4 sm:gap-6">
            {(Object.keys(INSTRUMENTS) as InstrumentId[]).map((id) => {
              const inst = INSTRUMENTS[id];
              const isActive = currentInstrument === id;
              return (
                <button
                  key={id}
                  onClick={() => onSelectInstrument(id)}
                  className={`text-xl sm:text-2xl font-light pb-1 transition-all ${
                    isActive
                      ? 'text-white border-b-2 border-orange-500'
                      : 'text-white/30 hover:text-white/60'
                  }`}
                >
                  {inst.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stats & Controls */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Streak & Total */}
          <div className="hidden md:flex gap-4">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-white/40">{t.streak}</span>
              <span className="text-orange-500 font-mono font-bold flex items-center gap-1 text-xs">
                <Flame className="w-3 h-3 fill-orange-500/20" /> {streak}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-white/40">{t.total}</span>
              <span className="text-white/60 font-mono font-bold text-xs">{totalPracticed}</span>
            </div>
          </div>

          {/* Play, Stop & Auto Play Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onStartTraining}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] uppercase tracking-widest font-bold bg-orange-500 hover:bg-orange-600 text-black shadow-md shadow-orange-500/20 transition-all"
            >
              <Play className="w-3 h-3 fill-current" />
              <span className="hidden sm:inline">{t.start}</span>
            </button>

            <button
              onClick={onStopTraining}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] uppercase tracking-widest font-bold bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
            >
              <Pause className="w-3 h-3 fill-current" />
              <span className="hidden sm:inline">{t.stop}</span>
            </button>

            <button
              onClick={onToggleAutoPlay}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] uppercase tracking-widest font-bold transition-all ${
                isAutoPlay
                  ? 'bg-orange-500/20 border border-orange-500/50 text-orange-400 shadow-md shadow-orange-500/10'
                  : 'bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10'
              }`}
              title="Auto Play"
            >
              <Repeat className="w-3 h-3" />
              <span className="hidden sm:inline">{t.autoPlay}</span>
            </button>

            {!isAutoPlay && (
              <button
                onClick={onTriggerNext}
                className="px-2.5 py-1.5 rounded-lg text-[10px] uppercase tracking-widest font-bold bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors"
              >
                {t.next}
              </button>
            )}

            <button
              onClick={onOpenSettings}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              title={t.settings}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
