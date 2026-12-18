export default function SunriseIllustration({ className = '', variant = 'warm' }) {
  const strokePrimary = variant === 'dark' ? '#E3AE5D' : '#B7654D';
  const strokeSoft = variant === 'dark' ? '#4D506D' : '#E0DACF';
  const fillSun = variant === 'dark' ? '#E3AE5D' : '#D69A85';

  return (
    <svg
      viewBox="0 0 420 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="210" cy="175" r="126" stroke={strokeSoft} strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="210" cy="175" r="92" stroke={strokePrimary} strokeWidth="1.2" strokeOpacity="0.45" />
      <path
        d="M144 175 A66 66 0 0 1 276 175"
        fill={fillSun}
        fillOpacity="0.22"
        stroke={strokePrimary}
        strokeWidth="1.5"
      />
      <line x1="24" y1="175" x2="396" y2="175" stroke={strokePrimary} strokeWidth="1.2" strokeOpacity="0.6" />
      <line x1="88" y1="192" x2="332" y2="192" stroke={strokeSoft} strokeWidth="1" />
    </svg>
  );
}
