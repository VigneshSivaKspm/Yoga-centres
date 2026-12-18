export default function ConcentricCircleDecoration({
  className = '',
  strokeColor = '#E0DACF',
  accentColor = '#B7654D',
}) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      className={`concentric-ring-svg ${className}`}
      aria-hidden="true"
    >
      <circle cx="180" cy="180" r="172" stroke={strokeColor} strokeWidth="1" />
      <circle
        cx="180"
        cy="180"
        r="140"
        stroke={accentColor}
        strokeWidth="1"
        strokeOpacity="0.35"
        strokeDasharray="5 7"
      />
      <circle cx="180" cy="180" r="106" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.7" />
    </svg>
  );
}
