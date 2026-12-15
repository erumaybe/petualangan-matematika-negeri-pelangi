import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const HomeIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <path
      d="M5 14.5L16 5L27 14.5V26C27 27.1 26.1 28 25 28H20V20H12V28H7C5.9 28 5 27.1 5 26V14.5Z"
      fill="currentColor"
    />
    <path d="M3 15L16 4L29 15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SpeakerOnIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <path d="M6 12H11L18 6V26L11 20H6C4.9 20 4 19.1 4 18V14C4 12.9 4.9 12 6 12Z" fill="currentColor" />
    <path d="M22 11.5C23.5 13 24.3 14.4 24.3 16C24.3 17.6 23.5 19 22 20.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M25.5 8.5C27.8 10.7 29 13.2 29 16C29 18.8 27.8 21.3 25.5 23.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const SpeakerOffIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <path d="M6 12H11L18 6V26L11 20H6C4.9 20 4 19.1 4 18V14C4 12.9 4.9 12 6 12Z" fill="currentColor" />
    <path d="M22 12L28 20M28 12L22 20" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const PlayTriangleIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M7 5.2C7 4.3 8 3.8 8.8 4.2L19.4 10.9C20.1 11.4 20.1 12.6 19.4 13.1L8.8 19.8C8 20.2 7 19.7 7 18.8V5.2Z" fill="currentColor" />
  </svg>
);

export const StarIcon: React.FC<IconProps & { filled?: boolean }> = ({ size = 28, filled = true, className }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <path
      d="M16 3L19.8 10.8L28.4 12L22.2 18L23.7 26.6L16 22.5L8.3 26.6L9.8 18L3.6 12L12.2 10.8L16 3Z"
      fill={filled ? '#FBBF24' : '#E2E8F0'}
      stroke={filled ? '#B45309' : '#94A3B8'}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="10" fill="#2E7D32" />
    <path d="M7.5 12.5L10.5 15.5L16.8 9.2" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ size = 20, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <rect x="5" y="11" width="14" height="10" rx="3" fill="#64748B" />
    <path d="M8 11V8C8 5.8 9.8 4 12 4C14.2 4 16 5.8 16 8V11" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const BookGuideIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11V19.5H5.5C4.7 19.5 4 18.8 4 18V5.5Z" fill="#FFF9EE" stroke="currentColor" strokeWidth="2" />
    <path d="M20 5.5C20 4.7 19.3 4 18.5 4H13V19.5H18.5C19.3 19.5 20 18.8 20 18V5.5Z" fill="#FFF9EE" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const CompanionIcon: React.FC<IconProps> = ({ size = 22, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="9" cy="8" r="3.5" fill="currentColor" />
    <path d="M3.5 19C3.5 15.7 6 13.5 9 13.5C12 13.5 14.5 15.7 14.5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="17" cy="10" r="2.5" fill="currentColor" />
    <path d="M14.5 19C14.5 16.8 15.8 15 17.8 15C19.5 15 20.5 16.2 20.8 18.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const LevelBadgeIcon: React.FC<{ level: 1 | 2 | 3 | 4 | 5; size?: number }> = ({ level, size = 28 }) => {
  switch (level) {
    case 1:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M16 9C11 9 7 13 7 18.5C7 24 10.5 28 14 28C15.2 28 15.7 27.3 16 27.3C16.3 27.3 16.8 28 18 28C21.5 28 25 24 25 18.5C25 13 21 9 16 9Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.6" />
          <path d="M16 9C16 6.5 17.5 4.5 20 4" stroke="#4D7C0F" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="19.5" cy="7" rx="3" ry="1.8" transform="rotate(-25 19.5 7)" fill="#84CC16" />
        </svg>
      );
    case 2:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6" y="13" width="20" height="14" rx="2" fill="#FDE68A" stroke="#78350F" strokeWidth="1.6" />
          <path d="M4 13L7 6H25L28 13H4Z" fill="#DC2626" stroke="#78350F" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="10" y="6" width="4" height="7" fill="#FFFFFF" />
          <rect x="18" y="6" width="4" height="7" fill="#FFFFFF" />
        </svg>
      );
    case 3:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="13.5" y="19" width="5" height="9" rx="1.5" fill="#78350F" />
          <circle cx="16" cy="13" r="8" fill="#4ADE80" stroke="#166534" strokeWidth="1.8" />
          <circle cx="11" cy="15" r="5" fill="#22C55E" />
          <circle cx="21" cy="15" r="5" fill="#22C55E" />
        </svg>
      );
    case 4:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="4" y="11" width="24" height="10" rx="2.5" fill="#FCD34D" stroke="#78350F" strokeWidth="1.8" />
          <path d="M9 11V16M14 11V15M19 11V16M24 11V15" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 5:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M5 23C5 15.8 9.9 10 16 10C22.1 10 27 15.8 27 23" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <path d="M8.5 23C8.5 17.5 11.9 13 16 13C20.1 13 23.5 17.5 23.5 23" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 23C12 19.3 13.8 16.5 16 16.5C18.2 16.5 20 19.3 20 23" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};
