import React from 'react';
import { ExplorerBoyImg, ExplorerGirlImg } from '../components/illustrations/Characters';
import {
  BookGuideIcon,
  CompanionIcon,
  PlayTriangleIcon,
  SpeakerOffIcon,
  SpeakerOnIcon,
} from '../components/illustrations/Icons';

interface OpeningScreenProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSpeakOpening: () => void;
  onStart: () => void;
  onOpenGuide: () => void;
  onOpenCompanion: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  soundEnabled,
  onToggleSound,
  onSpeakOpening,
  onStart,
  onOpenGuide,
  onOpenCompanion,
}) => {
  return (
    <main className="stage-main opening-stage-main">
      <div className="opening-top-controls">
        <button
          type="button"
          className="icon-circle-btn is-sky"
          onClick={onSpeakOpening}
          aria-label="Dengarkan sapaan pembuka"
        >
          <SpeakerOnIcon size={20} />
          <span>Dengar</span>
        </button>
        <button
          type="button"
          className={`icon-circle-btn ${soundEnabled ? 'is-sky' : 'is-muted'}`}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
        >
          {soundEnabled ? <SpeakerOnIcon size={22} /> : <SpeakerOffIcon size={22} />}
        </button>
      </div>

      <div className="opening-layout">
        <div className="opening-hero-header">
          <h1 className="opening-title">Petualangan Matematika di Negeri Pelangi</h1>
        </div>

        <div className="opening-middle">
          <div className="opening-character-slot">
            <ExplorerBoyImg size={168} priority />
          </div>

          <div className="opening-center-cta">
            <p className="opening-tagline">Ayo Bertualang Belajar Matematika Sambil Bermain!</p>
            <button type="button" className="btn-cta-gold opening-start-btn" onClick={onStart}>
              <PlayTriangleIcon size={24} />
              <span>Mulai</span>
            </button>
          </div>

          <div className="opening-character-slot">
            <ExplorerGirlImg size={168} priority />
          </div>
        </div>

        <div className="opening-secondary-actions">
          <button type="button" className="btn-cta-cream" onClick={onOpenGuide}>
            <BookGuideIcon size={20} />
            <span>Petunjuk Bermain</span>
          </button>
          <button type="button" className="btn-cta-blue" onClick={onOpenCompanion}>
            <CompanionIcon size={20} />
            <span>Mode Pendamping</span>
          </button>
        </div>
      </div>
    </main>
  );
};
