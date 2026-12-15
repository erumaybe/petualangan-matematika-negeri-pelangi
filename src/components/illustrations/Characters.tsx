import React from 'react';
import { LevelId } from '../../types/game';

export const ExplorerBoyImg: React.FC<{ size?: number; priority?: boolean }> = ({
  size = 156,
  priority = false,
}) => (
  <img
    src="./assets/char-boy.png"
    alt=""
    width={size}
    height={Math.round(size * 1.15)}
    fetchPriority={priority ? 'high' : undefined}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '34vw' }}
  />
);

export const ExplorerGirlImg: React.FC<{ size?: number; priority?: boolean }> = ({
  size = 156,
  priority = false,
}) => (
  <img
    src="./assets/char-girl.png"
    alt=""
    width={size}
    height={Math.round(size * 1.15)}
    fetchPriority={priority ? 'high' : undefined}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '34vw' }}
  />
);

export const OwlGuideImg: React.FC<{ size?: number }> = ({ size = 164 }) => (
  <img
    src="./assets/char-owl.png"
    alt=""
    width={size}
    height={Math.round(size * 1.12)}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '36vw' }}
  />
);

export const TrophyImg: React.FC<{ size?: number }> = ({ size = 138 }) => (
  <img
    src="./assets/prop-trophy.png"
    alt=""
    width={size}
    height={size}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '28vw' }}
  />
);

const MASCOT_ASSETS: Record<LevelId, string> = {
  1: './assets/mascot-bunny.png',
  2: './assets/mascot-fox.png',
  3: './assets/mascot-bear.png',
  4: './assets/mascot-turtle.png',
  5: './assets/mascot-deer.png',
};

export const MascotImg: React.FC<{ level: LevelId; size?: number }> = ({ level, size = 160 }) => (
  <img
    src={MASCOT_ASSETS[level]}
    alt=""
    width={size}
    height={Math.round(size * 1.1)}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '32vw' }}
  />
);
