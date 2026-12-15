import React from 'react';
import { LevelId, LevelProgress } from '../types/game';
import { LEVEL_METADATA } from '../data/questionBank';
import { TopBar } from '../components/TopBar';
import {
  ExplorerBoyImg,
  ExplorerGirlImg,
  TrophyImg,
} from '../components/illustrations/Characters';
import { StarIcon } from '../components/illustrations/Icons';

interface ClosingScreenProps {
  progress: Record<LevelId, LevelProgress>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPlayAgain: () => void;
  onBackToOpening: () => void;
  onBackToMap: () => void;
  onSpeakClosing: () => void;
}

const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5];

export const ClosingScreen: React.FC<ClosingScreenProps> = ({
  progress,
  soundEnabled,
  onToggleSound,
  onPlayAgain,
  onBackToOpening,
  onBackToMap,
  onSpeakClosing,
}) => {
  const totalStars = LEVEL_IDS.reduce((acc, id) => acc + progress[id].stars, 0);
  const completedCount = LEVEL_IDS.filter((id) => progress[id].completed).length;

  return (
    <>
      <TopBar
        title="Penghargaan Petualang"
        onHome={onBackToMap}
        homeLabel="Kembali ke peta petualangan"
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onSpeakPrompt={onSpeakClosing}
      />

      <main className="stage-main">
        <div className="closing-layout">
          <h1 className="opening-title">
            {completedCount === 5
              ? 'Hebat! Kamu Telah Menyelesaikan Semua Tantangan!'
              : `Hebat! Kamu Sudah Menyelesaikan ${completedCount} dari 5 Misi!`}
          </h1>

          <div className="closing-celebration-row">
            <ExplorerBoyImg size={130} />
            <TrophyImg size={136} />
            <ExplorerGirlImg size={130} />
          </div>

          <div className="closing-stars-card">
            <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>
              Bintang yang kamu kumpulkan: {totalStars} dari 15 bintang
            </div>

            <div className="star-progress-row" aria-label={`${completedCount} dari 5 level selesai`}>
              {LEVEL_IDS.map((id) => (
                <StarIcon key={id} size={30} filled={progress[id].completed} />
              ))}
            </div>

            <ul className="closing-level-list">
              {LEVEL_IDS.map((id) => (
                <li key={id} className="closing-level-item">
                  <span>
                    {id}. {LEVEL_METADATA[id].shortTitle}
                  </span>
                  <span>{progress[id].stars}/3</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="options-row">
            <button type="button" className="btn-cta-plum" onClick={onPlayAgain}>
              Main Lagi
            </button>
            <button type="button" className="btn-cta-green" onClick={onBackToOpening}>
              Kembali ke Menu
            </button>
          </div>
        </div>
      </main>
    </>
  );
};
