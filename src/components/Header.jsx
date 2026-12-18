import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import MobileMenu from './MobileMenu';

export default function Header({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleLinkClick = () => {
    setOpenDropdown(null);
  };

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 border-b border-[#B7654D]/30 bg-[#FAF8F2]/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="leo-container">
          {/* Upper Editorial Brand Row (Desktop collapses slightly when scrolled) */}
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-300 ${
              scrolled ? 'py-2.5 lg:py-2' : 'py-3.5 lg:py-4'
            }`}
          >
            <a href="#top" className="inline-flex items-center rounded-lg focus-visible:outline-[#91452F]">
              <BrandLogo size={scrolled ? 'tablet' : 'desktop'} showSubtitle={!scrolled} />
            </a>

            <div className="hidden lg:flex items-center gap-6">
              {!scrolled && (
                <p className="font-editorial italic text-sm text-[#6C6973]">
                  A space for mindful movement.
                </p>
              )}
              <a
                href="#practice-circle"
                className="group inline-flex items-center gap-2 rounded-[40px] bg-[#292B48] px-5 py-2.5 text-sm font-semibold text-[#FAF8F2] transition-colors hover:bg-[#1C2037]"
              >
                <span>Explore Your Practice</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Lower Editorial Navigation Row (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-between border-t border-[#E0DACF]/80 py-2.5"
          >
            <ul className="flex items-center gap-1 xl:gap-3 m-0 p-0 list-none">
              {BRAND.navigation.primary.map((item) => {
                const isDropdown = Boolean(item.hasDropdown);
                const isOpen = openDropdown === item.id;
                const isActive = activeSection === item.href.replace('#', '');
                const dropdownItems =
                  item.hasDropdown === 'styles'
                    ? BRAND.navigation.yogaStylesDropdown
                    : item.hasDropdown === 'explore'
                    ? BRAND.navigation.exploreDropdown
                    : [];

                if (isDropdown) {
                  return (
                    <li key={item.id} className="relative">
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14.5px] font-medium transition-colors cursor-pointer ${
                          isOpen
                            ? 'bg-[#292B48] text-[#FAF8F2]'
                            : 'text-[#292B48] hover:text-[#91452F]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-3 shadow-lg">
                          <ul className="m-0 p-0 list-none space-y-0.5">
                            {dropdownItems.map((sub) => (
                              <li key={sub.label}>
                                <a
                                  href={sub.href}
                                  onClick={handleLinkClick}
                                  className="block rounded-lg px-3 py-2 text-sm text-[#303039] transition-colors hover:bg-[#F0E9DB] hover:text-[#292B48]"
                                >
                                  {sub.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={handleLinkClick}
                      className={`relative inline-block px-3.5 py-1.5 text-[14.5px] font-medium transition-colors ${
                        isActive
                          ? 'text-[#91452F]'
                          : 'text-[#292B48] hover:text-[#91452F]'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#B7654D]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href="#consultation"
              className="text-[13px] font-semibold tracking-wide text-[#91452F] underline-offset-4 hover:underline"
            >
              Consultation Preview
            </a>
          </nav>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
