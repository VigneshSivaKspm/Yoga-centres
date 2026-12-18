import { useState } from 'react';
import { ASSET_MANIFEST } from '../data/assetManifest';

export default function ImageWithFallback({
  assetKey,
  src: propSrc,
  alt: propAlt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectRatio,
  focalPoint,
}) {
  const asset = assetKey ? ASSET_MANIFEST[assetKey] : null;
  const resolvedSrc = propSrc || asset?.src || '';
  const resolvedAlt = propAlt || asset?.alt || 'LEO Yoga representative illustration';
  const resolvedFocal = focalPoint || asset?.focalPoint || 'center';
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F0E9DB] ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!failed && resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailed(true)}
          style={{ objectPosition: resolvedFocal }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-[#F0E9DB] p-6 text-center"
          role="img"
          aria-label={resolvedAlt}
        >
          <svg
            viewBox="0 0 120 120"
            className="mb-3 h-14 w-14 text-[#B7654D]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="60" cy="60" r="24" stroke="#292B48" strokeWidth="1.5" />
            <circle cx="60" cy="48" r="6" fill="#E3AE5D" fillOpacity="0.6" />
          </svg>
          <span className="text-xs font-medium text-[#6C6973]">
            {asset?.title || 'Conceptual Yoga Visual'}
          </span>
        </div>
      )}
    </div>
  );
}
