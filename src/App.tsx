import React, { useEffect, useState } from 'react';
import {
  GameSaveState,
  LevelId,
  ObservationNote,
  ScreenId,
  TeacherSettings,
} from './types/game';
import { LEVEL_METADATA } from './data/questionBank';
import { createInitialSaveState, loadSaveState, persistSaveState } from './utils/storage';
import { playSoftTapSound, playVoiceClip, stopNarration } from './utils/audio';
import { OpeningScreen } from './screens/OpeningScreen';
import { MapScreen } from './screens/MapScreen';
import { GuideScreen } from './screens/GuideScreen';
import { LevelScreen } from './screens/LevelScreen';
import { ClosingScreen } from './screens/ClosingScreen';
import { CompanionModal } from './screens/CompanionModal';

const PREFETCH_ASSETS = [
  './assets/bg-map.webp',
  './assets/bg-meadow.webp',
  './assets/prop-basket.webp',
  './assets/char-owl.webp',
  './assets/mascot-bunny.webp',
  './assets/mascot-fox.webp',
  './assets/mascot-bear.webp',
  './assets/mascot-turtle.webp',
  './assets/mascot-deer.webp',
  './assets/prop-trophy.webp',
];

export const App: React.FC = () => {
  const [saveState, setSaveState] = useState<GameSaveState>(() => loadSaveState());
  const [screen, setScreen] = useState<ScreenId>('opening');
  const [companionOpen, setCompanionOpen] = useState(false);

  useEffect(() => {
    persistSaveState(saveState);
  }, [saveState]);

  // Warm upcoming screen sprites after initial paint so transitions feel instant.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      PREFETCH_ASSETS.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const navigateTo = (nextScreen: ScreenId) => {
    stopNarration();
    playSoftTapSound(saveState.settings.soundEnabled);
    setScreen(nextScreen);
  };

  const handleToggleSound = () => {
    const nextSound = !saveState.settings.soundEnabled;
    if (!nextSound) {
      stopNarration();
    }
    setSaveState((prev) => ({
      ...prev,
      settings: { ...prev.settings, soundEnabled: nextSound },
    }));
  };

  const handleLevelComplete = (levelId: LevelId, earnedStars: number) => {
    setSaveState((prev) => {
      const existing = prev.progress[levelId];
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [levelId]: {
            completed: true,
            stars: Math.max(existing.stars, earnedStars),
            attempts: existing.attempts + 1,
          },
        },
      };
    });
  };

  const handleUpdateSettings = (nextSettings: TeacherSettings) => {
    setSaveState((prev) => ({ ...prev, settings: nextSettings }));
  };

  const handleAddNote = (noteInput: Omit<ObservationNote, 'id' | 'createdAt'>) => {
    const nowLabel = new Date().toLocaleString('id-ID');
    const newNote: ObservationNote = {
      ...noteInput,
      id: `note-${Date.now()}`,
      createdAt: nowLabel,
    };
    setSaveState((prev) => ({
      ...prev,
      notes: [newNote, ...prev.notes],
    }));
  };

  const handleDeleteNote = (id: string) => {
    setSaveState((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const handleResetProgress = () => {
    const fresh = createInitialSaveState();
    setSaveState((prev) => ({
      ...prev,
      progress: fresh.progress,
    }));
  };

  const voiceEnabled = saveState.settings.soundEnabled && saveState.settings.speechEnabled;

  const speakOpening = () =>
    playVoiceClip(
      'opening',
      'Halo petualang cilik! Ayo bertualang belajar matematika sambil bermain di Negeri Pelangi.',
      voiceEnabled,
    );

  const speakMap = () =>
    playVoiceClip(
      'map',
      'Pilih tantanganmu! Ada lima tempat seru di Negeri Pelangi.',
      voiceEnabled,
    );

  const speakGuide = () =>
    playVoiceClip(
      'guide',
      'Petunjuk bermain. Pertama, pilih level tantangan. Kedua, perhatikan instruksi dengan baik. Ketiga, pilih jawaban yang benar. Keempat, kumpulkan bintang di setiap level.',
      voiceEnabled,
    );

  const speakClosing = () =>
    playVoiceClip(
      'closing',
      'Hebat! Kamu telah menyelesaikan tantangan di Negeri Pelangi.',
      voiceEnabled,
    );

  const activeLevelId: LevelId | null = screen.startsWith('level-')
    ? (Number(screen.replace('level-', '')) as LevelId)
    : null;

  const stageThemeClass =
    screen === 'opening' || screen === 'closing'
      ? 'is-scene-opening'
      : screen === 'map'
        ? 'is-scene-map'
        : 'is-scene-meadow';

  const stageBgFile =
    screen === 'opening' || screen === 'closing'
      ? './assets/bg-opening.webp'
      : screen === 'map'
        ? './assets/bg-map.webp'
        : './assets/bg-meadow.webp';

  return (
    <div className="app-shell">
      <div
        className={`game-stage ${stageThemeClass}`}
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 249, 238, 0.2) 100%), url(${stageBgFile})`,
        }}
      >
        {screen === 'opening' && (
          <OpeningScreen
            soundEnabled={saveState.settings.soundEnabled}
            onToggleSound={handleToggleSound}
            onSpeakOpening={speakOpening}
            onStart={() => {
              navigateTo('map');
              speakMap();
            }}
            onOpenGuide={() => {
              navigateTo('guide');
              speakGuide();
            }}
            onOpenCompanion={() => setCompanionOpen(true)}
          />
        )}

        {screen === 'map' && (
          <MapScreen
            progress={saveState.progress}
            unlockMode={saveState.settings.unlockMode}
            soundEnabled={saveState.settings.soundEnabled}
            onToggleSound={handleToggleSound}
            onHome={() => navigateTo('opening')}
            onSelectLevel={(lvl) => navigateTo(LEVEL_METADATA[lvl].screenId)}
            onOpenClosing={() => {
              navigateTo('closing');
              speakClosing();
            }}
            onOpenCompanion={() => setCompanionOpen(true)}
            onSpeakMap={speakMap}
          />
        )}

        {screen === 'guide' && (
          <GuideScreen
            soundEnabled={saveState.settings.soundEnabled}
            onToggleSound={handleToggleSound}
            onHome={() => navigateTo('opening')}
            onGoToMap={() => {
              navigateTo('map');
              speakMap();
            }}
            onSpeakGuide={speakGuide}
          />
        )}

        {activeLevelId !== null && (
          <LevelScreen
            levelId={activeLevelId}
            tier={saveState.settings.difficultyByLevel[activeLevelId]}
            soundEnabled={saveState.settings.soundEnabled}
            speechEnabled={saveState.settings.speechEnabled}
            onToggleSound={handleToggleSound}
            onBackToMap={() => navigateTo('map')}
            onLevelComplete={handleLevelComplete}
            onNextLevel={(nextLvl) => navigateTo(LEVEL_METADATA[nextLvl].screenId)}
            onGoToClosing={() => {
              navigateTo('closing');
              speakClosing();
            }}
          />
        )}

        {screen === 'closing' && (
          <ClosingScreen
            progress={saveState.progress}
            soundEnabled={saveState.settings.soundEnabled}
            onToggleSound={handleToggleSound}
            onPlayAgain={() => navigateTo('level-1')}
            onBackToOpening={() => navigateTo('opening')}
            onBackToMap={() => navigateTo('map')}
            onSpeakClosing={speakClosing}
          />
        )}
      </div>

      <CompanionModal
        isOpen={companionOpen}
        onClose={() => setCompanionOpen(false)}
        settings={saveState.settings}
        onUpdateSettings={handleUpdateSettings}
        notes={saveState.notes}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
};

export default App;
