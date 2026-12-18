import { useState } from 'react';
import { BRAND } from '../config/brand';

export default function BrandLogo({
  size = 'desktop',
  onDark = false,
  showSubtitle = false,
  className = '',
}) {
  const [src, setSrc] = useState(BRAND.localLogoPath);

  const heightClass =
    size === 'mobile'
      ? 'h-[32px] w-auto'
      : size === 'tablet'
      ? 'h-[38px] w-auto'
      : 'h-[44px] w-auto';

  const lockup = (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={
          onDark
            ? 'inline-flex items-center justify-center rounded-xl bg-[#FAF8F2] px-2.5 py-1.5 shadow-sm'
            : 'inline-flex items-center justify-center'
        }
      >
        <img
          src={src}
          alt={`${BRAND.businessName} official logo`}
          onError={() => {
            if (src !== BRAND.officialLogoUrl) {
              setSrc(BRAND.officialLogoUrl);
            }
          }}
          className={`${heightClass} object-contain select-none`}
        />
      </span>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl tracking-tight ${
            onDark ? 'text-[#FAF8F2]' : 'text-[#292B48]'
          }`}
        >
          {BRAND.businessName}
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[11px] font-medium uppercase tracking-[0.16em] ${
              onDark ? 'text-[#E4D9C7]' : 'text-[#91452F]'
            }`}
          >
            {BRAND.creativeConcept}
          </span>
        )}
      </div>
    </div>
  );

  return lockup;
}
