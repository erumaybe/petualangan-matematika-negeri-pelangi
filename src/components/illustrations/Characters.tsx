import React from 'react';
import { LevelId } from '../../types/game';

export const ExplorerBoyImg: React.FC<{ size?: number; priority?: boolean }> = ({
  size = 156,
  priority = false,
}) => (
  <img
    src="./assets/char-boy.webp"
    alt=""
    width={size}
    height={Math.round(size * 1.15)}
    fetchPriority={priority ? 'high' : undefined}
    decoding={priority ? 'sync' : 'async'}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '34vw' }}
  />
);

export const ExplorerGirlImg: React.FC<{ size?: number; priority?: boolean }> = ({
  size = 156,
  priority = false,
}) => (
  <img
    src="./assets/char-girl.webp"
    alt=""
    width={size}
    height={Math.round(size * 1.15)}
    fetchPriority={priority ? 'high' : undefined}
    decoding={priority ? 'sync' : 'async'}
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '34vw' }}
  />
);

export const OwlGuideImg: React.FC<{ size?: number }> = ({ size = 164 }) => (
  <img
    src="./assets/char-owl.webp"
    alt=""
    width={size}
    height={Math.round(size * 1.12)}
    decoding="async"
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '36vw' }}
  />
);

export const TrophyImg: React.FC<{ size?: number }> = ({ size = 138 }) => (
  <img
    src="./assets/prop-trophy.webp"
    alt=""
    width={size}
    height={size}
    decoding="async"
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '28vw' }}
  />
);

const MASCOT_ASSETS: Record<LevelId, string> = {
  1: './assets/mascot-bunny.webp',
  2: './assets/mascot-fox.webp',
  3: './assets/mascot-bear.webp',
  4: './assets/mascot-turtle.webp',
  5: './assets/mascot-deer.webp',
};

export const MascotImg: React.FC<{ level: LevelId; size?: number }> = ({ level, size = 160 }) => (
  <img
    src={MASCOT_ASSETS[level]}
    alt=""
    width={size}
    height={Math.round(size * 1.1)}
    decoding="async"
    className="storybook-sprite"
    style={{ width: `${size}px`, height: 'auto', maxWidth: '32vw' }}
  />
);
