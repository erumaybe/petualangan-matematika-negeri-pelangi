import React from 'react';
import { LevelId, LevelProgress, UnlockMode } from '../types/game';
import { LEVEL_METADATA } from '../data/questionBank';
import { TopBar } from '../components/TopBar';
import {
  CheckCircleIcon,
  CompanionIcon,
  LevelBadgeIcon,
  LockIcon,
  StarIcon,
} from '../components/illustrations/Icons';

interface MapScreenProps {
  progress: Record<LevelId, LevelProgress>;
  unlockMode: UnlockMode;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onHome: () => void;
  onSelectLevel: (level: LevelId) => void;
  onOpenClosing: () => void;
  onOpenCompanion: () => void;
  onSpeakMap: () => void;
}

const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5];

export const MapScreen: React.FC<MapScreenProps> = ({
  progress,
  unlockMode,
  soundEnabled,
  onToggleSound,
  onHome,
  onSelectLevel,
  onOpenClosing,
  onOpenCompanion,
  onSpeakMap,
}) => {
  const totalStars = LEVEL_IDS.reduce((acc, id) => acc + progress[id].stars, 0);
  const completedCount = LEVEL_IDS.filter((id) => progress[id].completed).length;

  const isUnlocked = (id: LevelId): boolean => {
    if (unlockMode === 'bebas') return true;
    if (id === 1) return true;
    return progress[(id - 1) as LevelId].completed;
  };

  return (
    <>
      <TopBar
        title="Pilih Tantanganmu!"
        onHome={onHome}
        homeLabel="Kembali ke halaman pembuka"
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onSpeakPrompt={onSpeakMap}
      />

      <main className="stage-main">
        <div className="map-summary-bar">
          <div className="map-stars-summary">
            <StarIcon size={26} filled />
            <span>
              <strong>Bintangmu: {totalStars} dari 15</strong> ({completedCount}/5 misi selesai)
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {completedCount > 0 && (
              <button type="button" className="btn-cta-plum" onClick={onOpenClosing}>
                <StarIcon size={20} filled />
                <span>Penghargaan</span>
              </button>
            )}
            <button type="button" className="btn-cta-cream" onClick={onOpenCompanion}>
              <CompanionIcon size={20} />
              <span>Pendamping</span>
            </button>
          </div>
        </div>

        <div className="map-board" role="list" aria-label="Peta lima level petualangan">
          {LEVEL_IDS.map((id) => {
            const meta = LEVEL_METADATA[id];
            const lvlProgress = progress[id];
            const unlocked = isUnlocked(id);

            return (
              <button
                key={id}
                type="button"
                role="listitem"
                disabled={!unlocked}
                className={`map-node-card map-pos-${id} ${unlocked ? '' : 'is-locked'} ${
                  unlocked && !lvlProgress.completed ? 'is-next-target' : ''
                }`}
                onClick={() => onSelectLevel(id)}
                aria-label={
                  unlocked
                    ? `Level ${id}: ${meta.title}, ${lvlProgress.stars} dari 3 bintang`
                    : `Level ${id}: ${meta.title}, terkunci, selesaikan Level ${id - 1} terlebih dahulu`
                }
              >
                <div className="map-node-header">
                  <span
                    className="map-node-number"
                    style={unlocked ? { backgroundColor: meta.badgeColor } : undefined}
                  >
                    {id}
                  </span>
                  <LevelBadgeIcon level={id} size={34} />
                  {lvlProgress.completed && <CheckCircleIcon size={22} />}
                  {!unlocked && <LockIcon size={20} />}
                </div>

                <div className="map-node-title">{meta.shortTitle}</div>

                <div className="map-node-footer">
                  <div className="star-progress-row">
                    {[0, 1, 2].map((starIdx) => (
                      <StarIcon key={starIdx} size={20} filled={starIdx < lvlProgress.stars} />
                    ))}
                  </div>
                  {unlocked && !lvlProgress.completed && (
                    <span className="map-play-chip">Ayo Main!</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </>
  );
};
