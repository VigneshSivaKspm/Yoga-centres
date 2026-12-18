import { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import BrandLogo from './BrandLogo';
import CircularPhoto from './CircularPhoto';

export default function MobileMenu({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const links = [
    { label: 'Our Philosophy', href: '#philosophy' },
    { label: 'Yoga Programmes', href: '#programmes' },
    { label: 'Practice Circle Explorer', href: '#practice-circle' },
    { label: 'Asana Atlas', href: '#asana-atlas' },
    { label: 'Meditation & Breath', href: '#meditation' },
    { label: 'Our Studio', href: '#studio-experience' },
    { label: 'Instructors', href: '#instructors' },
    { label: 'Weekly Timetable', href: '#timetable' },
    { label: 'Memberships', href: '#memberships' },
    { label: 'Consultation Demo', href: '#consultation' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F2] text-[#292B48] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div className="flex min-h-full flex-col justify-between px-6 py-5">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DACF] pb-4">
            <BrandLogo size="mobile" />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="my-6 flex items-center gap-4">
            <CircularPhoto
              assetKey="meditation-hall"
              sizeClass="h-20 w-20 shrink-0"
              withRings={false}
            />
            <div>
              <p className="editorial-label text-[#91452F]">{BRAND.creativeConcept}</p>
              <p className="font-editorial italic text-sm text-[#6C6973]">
                {BRAND.tagline}
              </p>
            </div>
          </div>

          <nav aria-label="Mobile links">
            <ul className="m-0 p-0 list-none divide-y divide-[#E0DACF]">
              {links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className="flex min-h-[48px] items-center justify-between py-2.5 font-display text-2xl text-[#292B48] hover:text-[#91452F]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#B7654D]" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#E0DACF] pt-5">
          <a
            href="#consultation"
            onClick={onClose}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[40px] bg-[#292B48] px-6 py-3 text-base font-semibold text-[#FAF8F2]"
          >
            <span>Explore Yoga Consultation</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </a>
          <p className="mt-3 text-center text-xs text-[#6C6973]">
            {BRAND.demonstrationNotice}
          </p>
        </div>
      </div>
    </div>
  );
}
