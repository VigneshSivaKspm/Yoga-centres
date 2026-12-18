import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 750);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#E4D9C7]/40 bg-[#292B48] text-[#FAF8F2] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1C2037] cursor-pointer"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
