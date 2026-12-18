import { Info } from 'lucide-react';

export default function DemoNotice({ children, tone = 'light', className = '' }) {
  const tones = {
    light: 'border-[#E0DACF] bg-[#F0E9DB]/70 text-[#303039]',
    lavender: 'border-[#AAA6C5]/50 bg-[#EEECF6] text-[#292B48]',
    sky: 'border-[#45687D]/30 bg-[#DCE8EF]/65 text-[#292B48]',
    dark: 'border-[#4D506D] bg-[#393D5D]/60 text-[#E4D9C7]',
  };

  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed ${
        tones[tone] || tones.light
      } ${className}`}
    >
      <Info
        className={`mt-0.5 h-4 w-4 shrink-0 ${
          tone === 'dark' ? 'text-[#E3AE5D]' : 'text-[#91452F]'
        }`}
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <p className="m-0">{children}</p>
    </div>
  );
}
