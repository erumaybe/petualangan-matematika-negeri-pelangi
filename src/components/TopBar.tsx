import React from 'react';
import { LevelId } from '../types/game';
import { LEVEL_METADATA } from '../data/questionBank';
import {
  HomeIcon,
  LevelBadgeIcon,
  SpeakerOffIcon,
  SpeakerOnIcon,
  StarIcon,
} from './illustrations/Icons';

interface TopBarProps {
  title?: string;
  onHome: () => void;
  homeLabel: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSpeakPrompt?: () => void;
  activeLevel?: LevelId;
  questionIndex?: number;
  totalQuestions?: number;
  tierLabel?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  onHome,
  homeLabel,
  soundEnabled,
  onToggleSound,
  onSpeakPrompt,
  activeLevel,
  questionIndex = 0,
  totalQuestions = 3,
  tierLabel,
}) => {
  const levelMeta = activeLevel ? LEVEL_METADATA[activeLevel] : null;

  return (
    <header className="top-bar">
      <div className="top-bar-left">
        <button type="button" className="icon-circle-btn" onClick={onHome} aria-label={homeLabel}>
          <HomeIcon size={22} />
        </button>
      </div>

      <div className="top-bar-center">
        {levelMeta ? (
          <>
            <div className="level-pill" style={{ backgroundColor: levelMeta.badgeColor }}>
              <LevelBadgeIcon level={levelMeta.id} size={24} />
              <span>
                Level {levelMeta.id}: {levelMeta.shortTitle}
              </span>
            </div>
            <div
              className="star-progress-row"
              aria-label={`Progres soal ${questionIndex} dari ${totalQuestions}`}
            >
              {Array.from({ length: totalQuestions }).map((_, idx) => (
                <StarIcon key={idx} size={22} filled={idx < questionIndex} />
              ))}
            </div>
            {tierLabel && <span className="tier-tag">Tingkat: {tierLabel}</span>}
          </>
        ) : (
          title && <h1 className="wood-banner-title">{title}</h1>
        )}
      </div>

      <div className="top-bar-right">
        {onSpeakPrompt && (
          <button
            type="button"
            className="icon-circle-btn is-sky"
            onClick={onSpeakPrompt}
            aria-label="Dengarkan instruksi lagi"
            title="Dengarkan instruksi"
          >
            <SpeakerOnIcon size={20} />
            <span>Dengar</span>
          </button>
        )}
        <button
          type="button"
          className={`icon-circle-btn ${soundEnabled ? 'is-sky' : 'is-muted'}`}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
          title={soundEnabled ? 'Suara aktif' : 'Suara senyap'}
        >
          {soundEnabled ? <SpeakerOnIcon size={22} /> : <SpeakerOffIcon size={22} />}
        </button>
      </div>
    </header>
  );
};
