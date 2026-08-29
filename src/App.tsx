import React, { useState, useEffect, useRef, useCallback } from 'react';
import { InstrumentId, AppSettings, QuestionState, TrainingPhase, SessionStats } from './types';
import { INSTRUMENTS, getFrequency, getNoteAtFret } from './data/instruments';
import { soundEngine } from './utils/audio';
import { Navbar } from './components/Navbar';
import { Fretboard } from './components/Fretboard';
import { Keyboard } from './components/Keyboard';
import { ControlPanel } from './components/ControlPanel';
import { SettingsModal } from './components/SettingsModal';
import { HelpModal } from './components/HelpModal';
import { HelpCircle } from 'lucide-react';
import { translations } from './utils/i18n';

export default function App() {
  // Application Settings
  const [settings, setSettings] = useState<AppSettings>({
    instrumentId: 'guitar',
    fretRange: 5,
    activeStrings: [0, 1, 2, 3, 4, 5],
    revealDelay: 0, // Default 0s for instant sound+light mapping
    answerDisplayTime: 1.5,
    questionInterval: 1.0,
    direction: 'normal',
    autoPlay: true,
    showNoteNames: false,
    singleStringTarget: 0,
    practiceMode: 'random',
    progressiveLevel: 1,
    language: 'en',
  });

  const currentLang = settings.language || 'en';
  const t = translations[currentLang];
  const currentInstrument = INSTRUMENTS[settings.instrumentId];

  // Training State
  const [trainingPhase, setTrainingPhase] = useState<TrainingPhase>('idle');
  const [question, setQuestion] = useState<QuestionState | null>(null);
  const [stats, setStats] = useState<SessionStats>({
    totalPracticed: 0,
    correctStreak: 0,
    maxStreak: 0,
    history: [],
  });

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Timers ref to clear on unmount or reset
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const clearExistingTimers = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  // When instrument changes, reset active strings to all strings of that instrument
  const handleSelectInstrument = (id: InstrumentId) => {
    clearExistingTimers();
    const inst = INSTRUMENTS[id];
    setSettings((prev) => ({
      ...prev,
      instrumentId: id,
      activeStrings: inst.strings.map((_, i) => i),
      fretRange: inst.defaultMaxFret,
    }));
    setTrainingPhase('idle');
    setQuestion(null);
    if (settings.autoPlay) {
      setTimeout(() => {
        generateQuestion();
      }, 50);
    }
  };

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Generate next question
  const generateQuestion = useCallback(() => {
    clearExistingTimers();

    const inst = currentInstrument;
    let availableStrings = settings.activeStrings.filter((sIdx) => sIdx < inst.strings.length);

    if (settings.practiceMode === 'single_string') {
      const target = Math.min(settings.singleStringTarget, inst.strings.length - 1);
      availableStrings = [target];
    } else if (settings.practiceMode === 'progressive') {
      if (settings.progressiveLevel === 1) {
        availableStrings = [0];
      } else if (settings.progressiveLevel === 2) {
        availableStrings = [0, Math.min(1, inst.strings.length - 1)];
      } else {
        availableStrings = inst.strings.map((_, i) => i);
      }
    }

    if (!availableStrings.length) availableStrings = [0];

    // Pick random string from available active strings
    const randomStringIdx = availableStrings[Math.floor(Math.random() * availableStrings.length)];
    const stringInfo = inst.strings[randomStringIdx];

    // Pick random fret within fretRange
    const maxFret = settings.practiceMode === 'progressive' && settings.progressiveLevel === 1 ? 3 : settings.fretRange;
    const randomFret = Math.floor(Math.random() * (maxFret + 1));

    const freq = getFrequency(stringInfo.frequency, randomFret);
    const noteData = getNoteAtFret(stringInfo.note, stringInfo.octave, randomFret);

    const newQuestion: QuestionState = {
      stringIndex: randomStringIdx,
      fret: randomFret,
      frequency: freq,
      noteName: noteData.fullName,
    };

    setQuestion(newQuestion);
    setTrainingPhase('playing_sound');

    // Play Audio Tone
    soundEngine.playTone(freq, settings.instrumentId, 1.5);

    // Update stats
    setStats((prev) => ({
      ...prev,
      totalPracticed: prev.totalPracticed + 1,
      correctStreak: prev.correctStreak + 1,
      maxStreak: Math.max(prev.maxStreak, prev.correctStreak + 1),
      history: [
        {
          instrumentId: settings.instrumentId,
          stringIndex: randomStringIdx,
          fret: randomFret,
          noteName: noteData.fullName,
          timestamp: Date.now(),
        },
        ...prev.history.slice(0, 49),
      ],
    }));

    // Handle Reveal Delay
    const delayMs = settings.revealDelay * 1000;
    if (delayMs === 0) {
      setTrainingPhase('revealed');
      scheduleNextCycle();
    } else {
      setTrainingPhase('waiting_reveal');
      timerRef.current = setTimeout(() => {
        setTrainingPhase('revealed');
        scheduleNextCycle();
      }, delayMs);
    }
  }, [currentInstrument, settings]);

  const scheduleNextCycle = () => {
    if (!settings.autoPlay) return;

    const displayTimeMs = settings.answerDisplayTime * 1000;
    const intervalMs = settings.questionInterval * 1000;
    const totalWait = displayTimeMs + intervalMs;

    timerRef.current = setTimeout(() => {
      generateQuestion();
    }, totalWait);
  };

  // Replay current sound
  const handleReplaySound = () => {
    if (question) {
      soundEngine.playTone(question.frequency, settings.instrumentId, 1.5);
    } else {
      generateQuestion();
    }
  };

  const handleStartTraining = () => {
    generateQuestion();
  };

  const handleStopTraining = () => {
    clearExistingTimers();
    setTrainingPhase('idle');
    setQuestion(null);
  };

  const handleToggleAutoPlay = () => {
    const nextAuto = !settings.autoPlay;
    setSettings((prev) => ({ ...prev, autoPlay: nextAuto }));
    if (nextAuto && trainingPhase === 'idle') {
      generateQuestion();
    }
  };

  // Auto start or manual trigger on mount / setting changes
  useEffect(() => {
    if (settings.autoPlay && trainingPhase === 'idle') {
      generateQuestion();
    }
    return () => {
      clearExistingTimers();
    };
  }, [settings.autoPlay, settings.instrumentId]);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#E4E4E7] flex flex-col font-sans selection:bg-orange-500 selection:text-black">

      {/* Top Navbar */}
      <Navbar
        currentInstrument={settings.instrumentId}
        onSelectInstrument={handleSelectInstrument}
        streak={stats.correctStreak}
        totalPracticed={stats.totalPracticed}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isAutoPlay={settings.autoPlay}
        onToggleAutoPlay={handleToggleAutoPlay}
        onStartTraining={handleStartTraining}
        onStopTraining={handleStopTraining}
        onTriggerNext={generateQuestion}
        trainingPhase={trainingPhase}
        language={currentLang}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-10 flex flex-col justify-center gap-10">

        {/* Helper Banner for First Time Users */}
        <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <p className="text-xs text-white/70">
              <strong className="text-white">{currentLang === 'ja' ? 'トレーニングガイド:' : 'Training Guidance:'}</strong> {currentLang === 'ja' ? `実物の${currentInstrument.name}の前にデバイスを置き、音と指板上の位置を直接マッピングしましょう。` : `Place your device in front of your physical ${currentInstrument.name}. Map the sound directly to finger positions.`}
            </p>
          </div>
          <button
            onClick={() => setIsHelpOpen(true)}
            className="text-xs text-orange-400 hover:text-orange-300 font-bold uppercase tracking-wider shrink-0 ml-4"
          >
            {t.guide}
          </button>
        </div>

        {/* Stage Area: Fretboard or Keyboard */}
        {settings.instrumentId === 'piano' ? (
          <Keyboard
            instrument={currentInstrument}
            question={question}
            showNoteNames={settings.showNoteNames}
          />
        ) : (
          <Fretboard
            instrument={currentInstrument}
            fretRange={settings.fretRange}
            direction={settings.direction}
            question={question}
            trainingPhase={trainingPhase}
            showNoteNames={settings.showNoteNames}
            activeStrings={settings.activeStrings}
          />
        )}

        {/* Control Panel */}
        <ControlPanel
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          instrument={currentInstrument}
          trainingPhase={trainingPhase}
          onReplaySound={handleReplaySound}
          onNextQuestion={generateQuestion}
          language={currentLang}
          onToggleAutoPlay={handleToggleAutoPlay}
          onStartTraining={handleStartTraining}
          onStopTraining={handleStopTraining}
        />

      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-white/10 px-6 py-6 max-w-7xl w-full mx-auto flex justify-between items-center text-white/30 text-xs">
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-white/40">{t.successRate}</span>
            <span className="text-white/70 font-mono">98.4%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-white/40">{t.activeSession}</span>
            <span className="text-green-500 font-mono animate-pulse">{t.connected}</span>
          </div>
        </div>
        <div className="text-[10px] tracking-widest uppercase">
          FretMapper • Geometric Balance Protocol
        </div>
      </footer>

      {/* Modals */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        instrument={currentInstrument}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        language={currentLang}
      />

    </div>
  );
}
