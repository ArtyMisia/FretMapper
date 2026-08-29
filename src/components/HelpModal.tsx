import React from 'react';
import { X, HelpCircle, Volume2, Target, Zap } from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, language }) => {
  if (!isOpen) return null;
  const t = translations[language];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#121214] border border-white/10 rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl p-8 text-white">

        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-orange-500" />
            <h2 className="text-xl font-light tracking-wide">{t.howToUse}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 py-6 text-sm text-white/80">

          <div className="bg-white/5 p-5 rounded-xl border border-white/5">
            <h3 className="font-bold text-orange-400 mb-2 flex items-center gap-2 text-xs uppercase tracking-widest">
              <Target className="w-4 h-4" />
              {t.corePhilosophy}
            </h3>
            <p className="text-xs text-white/60 leading-relaxed">
              {language === 'ja'
                ? '楽器演奏において、頭の中で音名を考えることと、指が瞬時に正しいフレット位置へ動くことは別物です。FretMapperは、「音 → 指板位置 → 身体の指の動き」を直接結びつけ、反射的なフレットナビゲーションを鍛えます。'
                : "When playing guitar, bass, or ukulele, knowing a note name in your head often doesn't instantly translate to your fingers moving to the right fretboard position. FretMapper bridges this gap by connecting Sound → Fretboard Position → Physical Finger Movement directly."}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest">{t.stepByStep}</h4>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/30 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">1</div>
              <div className="text-xs text-white/70">
                <strong className="text-white">Device Placement:</strong> Place your smartphone or tablet right in front of your physical instrument.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/30 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">2</div>
              <div className="text-xs text-white/70">
                <strong className="text-white">Reveal Delay:</strong> Set delay to 0s for simultaneous sound and light (place learning), or higher (e.g. 1s) for recall training.
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/30 flex items-center justify-center shrink-0 font-bold text-xs mt-0.5">3</div>
              <div className="text-xs text-white/70">
                <strong className="text-white">Timing Control:</strong> Use settings to adjust answer display duration and interval pause before the next note.
              </div>
            </div>
          </div>

          <div className="bg-orange-500/10 border border-orange-500/30 p-5 rounded-xl text-xs text-orange-300 flex items-center gap-3">
            <Zap className="w-6 h-6 text-orange-400 shrink-0" />
            <span>
              {language === 'ja'
                ? '毎日5分間のFretMapperの練習で、指板上の反射神経と筋肉記憶を強力に鍛えましょう！'
                : "Consistent daily practice with FretMapper builds permanent reflex muscle memory across your instrument's fretboard!"}
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end pt-6 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-8 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-black text-xs font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-orange-500/20"
          >
            {t.gotIt}
          </button>
        </div>

      </div>
    </div>
  );
};
