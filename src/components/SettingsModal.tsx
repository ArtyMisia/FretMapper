import React from 'react';
import { AppSettings, InstrumentConfig } from '../types';
import { X, Sliders, Check, Volume2, Clock, Globe } from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  instrument: InstrumentConfig;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  instrument,
}) => {
  if (!isOpen) return null;

  const currentLang = settings.language || 'en';
  const t = translations[currentLang];

  const toggleStringActive = (stringIndex: number) => {
    const current = [...settings.activeStrings];
    const index = current.indexOf(stringIndex);
    if (index > -1) {
      if (current.length > 1) {
        current.splice(index, 1);
      }
    } else {
      current.push(stringIndex);
      current.sort((a, b) => a - b);
    }
    onUpdateSettings({ activeStrings: current });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#121214] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-8 text-white">

        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Sliders className="w-5 h-5 text-orange-500" />
            <h2 className="text-xl font-light tracking-wide">{t.settingsTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-8 py-6">

          {/* Language Selection */}
          <div className="bg-white/[0.02] p-5 rounded-xl border border-white/5">
            <label className="text-xs font-semibold uppercase tracking-widest text-white/60 block mb-3 flex items-center gap-2">
              <Globe className="w-4 h-4 text-orange-500" />
              {t.language}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => onUpdateSettings({ language: 'en' })}
                className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  currentLang === 'en'
                    ? 'bg-orange-500/10 border-orange-500 text-orange-500 shadow-md'
                    : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
                }`}
              >
                English (EN)
              </button>
              <button
                onClick={() => onUpdateSettings({ language: 'ja' })}
                className={`py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  currentLang === 'ja'
                    ? 'bg-orange-500/10 border-orange-500 text-orange-500 shadow-md'
                    : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
                }`}
              >
                日本語 (JA)
              </button>
            </div>
          </div>

          {/* Fret Range */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-white/60 block mb-3">
              {t.fretRange} (0 — {settings.fretRange})
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {[3, 5, 6, 9, 12, 15, 18, 24].map((fret) => (
                <button
                  key={`modal-fret-${fret}`}
                  onClick={() => onUpdateSettings({ fretRange: fret })}
                  className={`py-2 rounded-xl text-xs font-mono font-medium transition-all border ${
                    settings.fretRange === fret
                      ? 'bg-orange-500/10 border-orange-500 text-orange-500 font-bold'
                      : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
                  }`}
                >
                  0–{fret}
                </button>
              ))}
            </div>
          </div>

          {/* Active Strings */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-white/60 block mb-3">
              {t.activeStrings} ({settings.activeStrings.length}/{instrument.strings.length})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {instrument.strings.map((str, sIdx) => {
                const isActive = settings.activeStrings.includes(sIdx);
                return (
                  <button
                    key={`modal-str-${sIdx}`}
                    onClick={() => toggleStringActive(sIdx)}
                    className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-orange-500/10 border-orange-500/30 text-white'
                        : 'bg-white/5 border-white/10 text-white/40'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-white">{str.name}</div>
                      <div className="text-[10px] text-white/40">String {sIdx + 1}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      isActive ? 'bg-orange-500 border-orange-500 text-black font-bold' : 'border-white/20 bg-white/5'
                    }`}>
                      {isActive && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timing Parameters: Reveal Delay, Answer Display Time, Question Interval */}
          <div className="space-y-4 pt-2 border-t border-white/10">
            <h3 className="text-xs uppercase tracking-widest text-orange-400 font-bold">Timing & Intervals</h3>

            {/* Reveal Delay */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs text-white/80 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                  {t.revealDelay}
                </label>
                <span className="text-xs font-mono text-orange-400 font-bold">{settings.revealDelay}s</span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {[0, 0.1, 0.25, 0.5, 1, 1.5, 2, 3].map((delay) => (
                  <button
                    key={`modal-delay-${delay}`}
                    onClick={() => onUpdateSettings({ revealDelay: delay })}
                    className={`py-2 rounded-xl text-xs font-mono font-medium transition-all border ${
                      settings.revealDelay === delay
                        ? 'bg-orange-500/10 border-orange-500 text-orange-500 font-bold'
                        : 'bg-white/5 border-white/10 text-white/40 hover:text-white'
                    }`}
                  >
                    {delay}s
                  </button>
                ))}
              </div>
            </div>

            {/* Answer Display Time & Question Interval */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="text-xs text-white/80 block mb-1.5">
                  {t.answerDisplayTime}
                </label>
                <select
                  value={settings.answerDisplayTime}
                  onChange={(e) => onUpdateSettings({ answerDisplayTime: parseFloat(e.target.value) })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                >
                  <option value={0.5} className="bg-zinc-900">0.5 seconds</option>
                  <option value={1.0} className="bg-zinc-900">1.0 second</option>
                  <option value={1.5} className="bg-zinc-900">1.5 seconds</option>
                  <option value={2.0} className="bg-zinc-900">2.0 seconds</option>
                  <option value={3.0} className="bg-zinc-900">3.0 seconds</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-white/80 block mb-1.5" title="Time before moving to the next note">
                  {t.questionInterval}
                </label>
                <select
                  value={settings.questionInterval}
                  onChange={(e) => onUpdateSettings({ questionInterval: parseFloat(e.target.value) })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                >
                  <option value={0.5} className="bg-zinc-900">0.5 seconds</option>
                  <option value={1.0} className="bg-zinc-900">1.0 second</option>
                  <option value={1.5} className="bg-zinc-900">1.5 seconds</option>
                  <option value={2.0} className="bg-zinc-900">2.0 seconds</option>
                  <option value={3.0} className="bg-zinc-900">3.0 seconds</option>
                  <option value={5.0} className="bg-zinc-900">5.0 seconds</option>
                </select>
              </div>
            </div>
          </div>

          {/* Direction & Note Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <label className="text-xs uppercase tracking-widest text-white/60 block mb-2">
                {t.orientation}
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => onUpdateSettings({ direction: 'normal' })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    settings.direction === 'normal'
                      ? 'bg-orange-500/10 border-orange-500 text-orange-500'
                      : 'bg-white/5 border-white/10 text-white/40'
                  }`}
                >
                  {t.normal}
                </button>
                <button
                  onClick={() => onUpdateSettings({ direction: 'mirror' })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                    settings.direction === 'mirror'
                      ? 'bg-orange-500/10 border-orange-500 text-orange-500'
                      : 'bg-white/5 border-white/10 text-white/40'
                  }`}
                >
                  {t.mirror}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-widest text-white/60 block mb-2">
                {t.noteNames}
              </label>
              <button
                onClick={() => onUpdateSettings({ showNoteNames: !settings.showNoteNames })}
                className={`w-full py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all border ${
                  settings.showNoteNames
                    ? 'bg-orange-500/10 border-orange-500 text-orange-500'
                    : 'bg-white/5 border-white/10 text-white/40'
                }`}
              >
                {settings.showNoteNames ? `${t.noteNames}: ${t.on}` : `${t.noteNames}: ${t.off}`}
              </button>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end pt-6 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-8 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-black text-xs font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-orange-500/20"
          >
            {t.applyAndClose}
          </button>
        </div>

      </div>
    </div>
  );
};
