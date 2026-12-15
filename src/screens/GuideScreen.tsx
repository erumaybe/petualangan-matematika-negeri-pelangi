import React from 'react';
import { TopBar } from '../components/TopBar';
import { OwlGuideImg } from '../components/illustrations/Characters';
import { PlayTriangleIcon } from '../components/illustrations/Icons';

interface GuideScreenProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onHome: () => void;
  onGoToMap: () => void;
  onSpeakGuide: () => void;
}

export const GuideScreen: React.FC<GuideScreenProps> = ({
  soundEnabled,
  onToggleSound,
  onHome,
  onGoToMap,
  onSpeakGuide,
}) => {
  return (
    <>
      <TopBar
        title="Petunjuk Bermain"
        onHome={onHome}
        homeLabel="Kembali ke halaman pembuka"
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onSpeakPrompt={onSpeakGuide}
      />

      <main className="stage-main">
        <div className="guide-layout">
          <div className="guide-mascot-col">
            <OwlGuideImg size={172} />
            <span className="mascot-name-label">Owi si Burung Hantu</span>
          </div>

          <div className="guide-board">
            <ol className="guide-list">
              <li>
                <span className="guide-step-num">1</span>
                <span>Pilih level tantangan di Peta Negeri Pelangi.</span>
              </li>
              <li>
                <span className="guide-step-num">2</span>
                <span>Perhatikan instruksi dan dengarkan suaranya dengan baik.</span>
              </li>
              <li>
                <span className="guide-step-num">3</span>
                <span>Pilih atau seret jawaban yang menurutmu benar.</span>
              </li>
              <li>
                <span className="guide-step-num">4</span>
                <span>Kumpulkan bintang di setiap level tanpa terburu-buru.</span>
              </li>
            </ol>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button type="button" className="btn-cta-green" onClick={onGoToMap}>
                <PlayTriangleIcon size={20} />
                <span>Ayo Bermain!</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
