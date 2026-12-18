import ImageWithFallback from './ImageWithFallback';

export default function CircularPhoto({
  assetKey,
  src,
  alt,
  sizeClass = 'w-64 h-64 sm:w-80 sm:h-80',
  withRings = false,
  priority = false,
  className = '',
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {withRings && (
        <svg
          viewBox="0 0 400 400"
          className="concentric-ring-svg pointer-events-none absolute -inset-5 h-[calc(100%+40px)] w-[calc(100%+40px)]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="200" cy="200" r="194" stroke="#E0DACF" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="182"
            stroke="#B7654D"
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeDasharray="6 8"
          />
        </svg>
      )}
      <div className={`circular-portal border border-[#E0DACF] shadow-sm ${sizeClass}`}>
        <ImageWithFallback
          assetKey={assetKey}
          src={src}
          alt={alt}
          priority={priority}
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
