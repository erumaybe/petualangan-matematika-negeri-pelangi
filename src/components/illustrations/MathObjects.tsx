import React from 'react';
import { ItemKind, PatternToken } from '../../types/game';

export const ItemSvg: React.FC<{ kind: ItemKind; size?: number; label?: string }> = ({
  kind,
  size = 58,
  label,
}) => {
  const ariaHidden = label ? undefined : true;

  switch (kind) {
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <defs>
            <radialGradient id="appleGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FF7A7A" />
              <stop offset="55%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </radialGradient>
          </defs>
          <path
            d="M32 18C20 17 11 25 11 37C11 49 19 57 27.5 57C30 57 31 55.4 32 55.4C33 55.4 34 57 36.5 57C45 57 53 49 53 37C53 25 44 17 32 18Z"
            fill="url(#appleGrad)"
            stroke="#5D2222"
            strokeWidth="2.4"
          />
          <ellipse cx="22" cy="29" rx="4.5" ry="8" transform="rotate(-22 22 29)" fill="#FFFFFF" opacity="0.45" />
          <path d="M32 19C32 12.5 35 8.5 39.5 7.5" stroke="#5D4037" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M33 14.5C37.5 8 46 9 48.5 14.5C43 17.5 36.5 17.5 33 14.5Z" fill="#4ADE80" stroke="#166534" strokeWidth="2" />
        </svg>
      );

    case 'banana':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <defs>
            <linearGradient id="bananaGrad" x1="12" y1="42" x2="50" y2="14" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          <path
            d="M13 42C24 50 45 43 51.5 16.5C52.5 12.5 48 10.5 46 13.5C40.5 29 26.5 37 14.5 35C10.5 34 9.5 39.5 13 42Z"
            fill="url(#bananaGrad)"
            stroke="#78350F"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M48 13L50.5 8.5" stroke="#5D4037" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M21 41C31 41 42 33 47 21" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'strawberry':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <defs>
            <radialGradient id="berryGrad" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="58%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </radialGradient>
          </defs>
          <path
            d="M32 56C21.5 56 13 42 14 29C15 21 23 18 32 18C41 18 49 21 50 29C51 42 42.5 56 32 56Z"
            fill="url(#berryGrad)"
            stroke="#6B142C"
            strokeWidth="2.4"
          />
          <path d="M20 19L26 11.5L32 18L38 11.5L44 19L37 22.5L32 19.5L27 22.5L20 19Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="23.5" cy="30" r="1.8" fill="#FEF08A" />
          <circle cx="32" cy="28" r="1.8" fill="#FEF08A" />
          <circle cx="40.5" cy="30" r="1.8" fill="#FEF08A" />
          <circle cx="27" cy="39" r="1.8" fill="#FEF08A" />
          <circle cx="36.5" cy="39" r="1.8" fill="#FEF08A" />
          <circle cx="32" cy="47.5" r="1.8" fill="#FEF08A" />
        </svg>
      );

    case 'orange':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <defs>
            <radialGradient id="orangeGrad" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="35" r="19" fill="url(#orangeGrad)" stroke="#7C2D12" strokeWidth="2.4" />
          <ellipse cx="23.5" cy="27.5" rx="4.5" ry="6.5" transform="rotate(-22 23.5 27.5)" fill="#FFFFFF" opacity="0.45" />
          <path d="M32 16V10" stroke="#5D4037" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M33 14C38 9 45.5 10 47 15C41.5 17.5 36.5 17.5 33 14Z" fill="#4ADE80" stroke="#14532D" strokeWidth="2" />
        </svg>
      );

    case 'grape':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <path d="M32 16V9" stroke="#5D4037" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 13C36 8 43 9 44 13C40 16 35 16 32 13Z" fill="#4ADE80" stroke="#166534" strokeWidth="1.8" />
          <circle cx="25" cy="24" r="7" fill="#9333EA" stroke="#3B0764" strokeWidth="2" />
          <circle cx="39" cy="24" r="7" fill="#A855F7" stroke="#3B0764" strokeWidth="2" />
          <circle cx="21" cy="35" r="7" fill="#A855F7" stroke="#3B0764" strokeWidth="2" />
          <circle cx="32" cy="34" r="7" fill="#C084FC" stroke="#3B0764" strokeWidth="2" />
          <circle cx="43" cy="35" r="7" fill="#9333EA" stroke="#3B0764" strokeWidth="2" />
          <circle cx="27" cy="45" r="7" fill="#7E22CE" stroke="#3B0764" strokeWidth="2" />
          <circle cx="37" cy="45" r="7" fill="#9333EA" stroke="#3B0764" strokeWidth="2" />
          <circle cx="32" cy="53" r="6" fill="#A855F7" stroke="#3B0764" strokeWidth="2" />
        </svg>
      );

    case 'ball':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="21" fill="url(#ballGrad)" stroke="#1E293B" strokeWidth="2.5" />
          <polygon points="32,22 40,28 37,37 27,37 24,28" fill="#1E293B" />
          <path d="M32 22V11M40 28L51 24M37 37L44 48M27 37L20 48M24 28L13 24" stroke="#1E293B" strokeWidth="2.2" />
        </svg>
      );

    case 'car':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <path d="M12 37L17 24C18 21 20 20 23 20H41C44 20 46 21 47 24L52 37H12Z" fill="#F87171" stroke="#7F1D1D" strokeWidth="2.4" />
          <rect x="8" y="34" width="48" height="13" rx="5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.4" />
          <path d="M20 24H44L47 33H17L20 24Z" fill="#BAE6FD" stroke="#0C4A6E" strokeWidth="2" />
          <circle cx="19" cy="48" r="6.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="45" cy="48" r="6.5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    case 'bear':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <circle cx="20" cy="18" r="7" fill="#B45309" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="44" cy="18" r="7" fill="#B45309" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="32" cy="47" rx="14" ry="12" fill="#D97706" stroke="#451A03" strokeWidth="2.2" />
          <circle cx="32" cy="28" r="14" fill="#F59E0B" stroke="#451A03" strokeWidth="2.2" />
          <ellipse cx="32" cy="31" rx="6" ry="4.5" fill="#FDE68A" />
          <circle cx="26.5" cy="25" r="2.2" fill="#1E293B" />
          <circle cx="37.5" cy="25" r="2.2" fill="#1E293B" />
          <circle cx="32" cy="29.5" r="2" fill="#451A03" />
        </svg>
      );

    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden={ariaHidden} aria-label={label}>
          <rect x="14" y="10" width="36" height="44" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2.4" />
          <rect x="14" y="10" width="8" height="44" rx="2" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="26" y="18" width="18" height="10" rx="2" fill="#FEF3C7" />
          <path d="M26 35H44M26 41H39" stroke="#DBEAFE" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
  }
};

export const WovenBasketView: React.FC<{
  children?: React.ReactNode;
  width?: number;
  label?: string;
}> = ({ children, width = 410, label }) => (
  <div className="basket-wrapper" style={{ width: '100%', maxWidth: `${width}px` }}>
    <div className="basket-items-layer">{children}</div>
    <div className="basket-img-crop">
      <img
        src="./assets/prop-basket.webp"
        alt={label ?? ''}
        aria-hidden={label ? undefined : true}
        width={width}
        height={Math.round(width * 0.42)}
        decoding="async"
        className="basket-painted-img"
      />
    </div>
  </div>
);

export const CaterpillarSvg: React.FC<{
  units: number;
  maxUnits?: number;
  color: string;
  label: string;
}> = ({ units, maxUnits = 10, color, label }) => {
  const segSize = 27;
  const width = maxUnits * segSize + 28;
  return (
    <svg
      width={width}
      height={58}
      viewBox={`0 0 ${width} 58`}
      fill="none"
      role="img"
      aria-label={`${label} sepanjang ${units} ruas`}
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      {Array.from({ length: units }).map((_, idx) => {
        const cx = 22 + idx * segSize;
        const isHead = idx === 0;
        const r = isHead ? 16 : 13.5;
        const cy = isHead ? 27 : 31;
        return (
          <g key={idx}>
            <circle cx={cx} cy={cy} r={r} fill={color} stroke="#365314" strokeWidth="2.4" />
            <ellipse cx={cx - 4} cy={cy - 5} rx="4" ry="2.6" fill="#FFFFFF" opacity="0.35" />
            {isHead && (
              <>
                <path d={`M${cx - 5} 12L${cx - 9} 4`} stroke="#365314" strokeWidth="2.4" strokeLinecap="round" />
                <path d={`M${cx + 4} 12L${cx + 8} 4`} stroke="#365314" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx={cx - 9} cy="4" r="2.2" fill="#FBBF24" />
                <circle cx={cx + 8} cy="4" r="2.2" fill="#FBBF24" />
                <circle cx={cx - 5} cy={24} r="3" fill="#FFFFFF" />
                <circle cx={cx + 4.5} cy={24} r="3" fill="#FFFFFF" />
                <circle cx={cx - 5} cy={24} r="1.5" fill="#1E293B" />
                <circle cx={cx + 4.5} cy={24} r="1.5" fill="#1E293B" />
                <path d={`M${cx - 4} 32Q${cx} 36 ${cx + 4} 32`} stroke="#365314" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const RibbonSvg: React.FC<{
  units: number;
  maxUnits?: number;
  color: string;
  label: string;
}> = ({ units, maxUnits = 10, color, label }) => {
  const unitW = 27;
  const totalW = maxUnits * unitW + 28;
  const ribbonW = units * unitW;
  return (
    <svg
      width={totalW}
      height={48}
      viewBox={`0 0 ${totalW} 48`}
      fill="none"
      role="img"
      aria-label={`${label} sepanjang ${units} satuan`}
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      <path
        d={`M10 10H${10 + ribbonW}L${10 + ribbonW - 10} 24L${10 + ribbonW} 38H10V10Z`}
        fill={color}
        stroke="#2C1810"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d={`M16 18H${ribbonW - 2}`} stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
};

const COLOR_HEX: Record<'red' | 'yellow' | 'green' | 'blue', { light: string; mid: string; dark: string; stroke: string; text: string }> = {
  red: { light: '#FCA5A5', mid: '#EF4444', dark: '#B91C1C', stroke: '#7F1D1D', text: '#FFFFFF' },
  yellow: { light: '#FEF08A', mid: '#FACC15', dark: '#CA8A04', stroke: '#854D0E', text: '#2C1810' },
  green: { light: '#86EFAC', mid: '#22C55E', dark: '#15803D', stroke: '#14532D', text: '#FFFFFF' },
  blue: { light: '#93C5FD', mid: '#3B82F6', dark: '#1D4ED8', stroke: '#1E3A8A', text: '#FFFFFF' },
};

export const PatternTokenSvg: React.FC<{ token: PatternToken; size?: number }> = ({ token, size = 64 }) => {
  const palette = COLOR_HEX[token.color];
  if (token.kind === 'balloon') {
    const gradId = `bal-${token.color}`;
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label={`Balon ${token.label}`}>
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor={palette.light} />
            <stop offset="55%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.dark} />
          </radialGradient>
        </defs>
        <path d="M32 45C30 51 35 55 31 60" stroke="#5D4037" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="32" cy="25" rx="16" ry="20" fill={`url(#${gradId})`} stroke={palette.stroke} strokeWidth="2.4" />
        <polygon points="32,44 28,48 36,48" fill={palette.mid} stroke={palette.stroke} strokeWidth="1.8" />
        <ellipse cx="25" cy="17" rx="3.5" ry="6.5" transform="rotate(-18 25 17)" fill="#FFFFFF" opacity="0.55" />
        <text
          x="32"
          y="30"
          textAnchor="middle"
          fill={palette.text}
          fontSize="13"
          fontWeight="800"
          fontFamily="Nunito, sans-serif"
        >
          {token.patternTag}
        </text>
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label={token.label}>
      {token.shape === 'circle' && (
        <circle cx="32" cy="32" r="20" fill={palette.mid} stroke={palette.stroke} strokeWidth="2.6" />
      )}
      {token.shape === 'square' && (
        <rect x="13" y="13" width="38" height="38" rx="6" fill={palette.mid} stroke={palette.stroke} strokeWidth="2.6" />
      )}
      {token.shape === 'triangle' && (
        <polygon points="32,10 54,50 10,50" fill={palette.mid} stroke={palette.stroke} strokeWidth="2.6" strokeLinejoin="round" />
      )}
      {token.shape === 'star' && (
        <path
          d="M32 8L38.5 22L54 24L42.5 34.5L45.5 50L32 42.5L18.5 50L21.5 34.5L10 24L25.5 22L32 8Z"
          fill={palette.mid}
          stroke={palette.stroke}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};
