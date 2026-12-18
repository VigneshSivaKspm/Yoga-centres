import { BRAND } from '../config/brand';
import PrimaryButton from '../components/PrimaryButton';
import SunriseIllustration from '../components/SunriseIllustration';
import ImageWithFallback from '../components/ImageWithFallback';

const HERO_PILLARS = ['Yoga', 'Meditation', 'Breath Awareness', 'Mindful Movement'];
const JOURNEY_ARC = ['ARRIVE', 'BECOME AWARE', 'MOVE', 'REFLECT', 'RETURN'];

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="LEO Yoga — Come Back to Yourself"
      className="relative overflow-hidden surface-cotton-texture border-b border-[#E0DACF] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:min-h-[850px] lg:pt-16 lg:pb-24"
    >
      {/* Subtle architectural background sunrise */}
      <SunriseIllustration className="absolute -right-12 top-10 w-[340px] sm:w-[480px] opacity-65 lg:right-[6%] lg:top-12 lg:w-[540px]" />

      <div className="leo-container relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Editorial Typography Column */}
          <div className="relative z-10 lg:col-span-7 leo-hero-reveal">
            <p className="editorial-label text-[#91452F] mb-4">
              LEO YOGA / THE LIVING CIRCLE
            </p>

            <h1 className="heading-hero text-[#292B48] max-w-[14ch] lg:max-w-none">
              <span className="block">Move with</span>
              <span className="block">Awareness.</span>
              <span className="block">
                Live with{' '}
                <span className="text-[#91452F] lg:relative lg:z-20">
                  Balance.
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[17.5px] leading-relaxed text-[#303039]">
              Discover yoga through thoughtful movement, mindful awareness, traditional
              inspiration and welcoming practice environments. Explore a journey that
              begins wherever you are.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
              <PrimaryButton href="#practice-circle" variant="primary">
                Find Your Yoga Practice
              </PrimaryButton>
              <PrimaryButton href="#timetable" variant="secondary">
                Explore Class Timings
              </PrimaryButton>
            </div>

            {/* Supporting Practice Labels */}
            <ul
              aria-label="Practice disciplines"
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 list-none p-0 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#6C6973]"
            >
              {HERO_PILLARS.map((label, idx) => (
                <li key={label} className="inline-flex items-center gap-4">
                  <span>{label}</span>
                  {idx < HERO_PILLARS.length - 1 && (
                    <span className="h-1 w-1 rounded-full bg-[#B7654D]" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#E0DACF] pt-5 space-y-2 max-w-xl">
              <p className="font-editorial italic text-base sm:text-lg text-[#292B48]">
                “Your practice. Your pace. Your own beginning.”
              </p>
              <p lang="ta" className="tamil-serif text-sm sm:text-[15px] text-[#91452F]">
                உடல், மனம், மூச்சு — உங்கள் பயணத்தில் ஒரு புதிய சமநிலை.
              </p>
              <p className="pt-1 text-xs font-medium tracking-wide text-[#6C6973]">
                {BRAND.demonstrationNotice}
              </p>
            </div>
          </div>

          {/* Right Monumental Circular Composition */}
          <div className="relative lg:col-span-5 flex flex-col items-center lg:items-end leo-hero-circle-reveal">
            <div className="relative flex items-center justify-center">
              {/* Concentric circles */}
              <svg
                viewBox="0 0 560 560"
                className="concentric-ring-svg pointer-events-none absolute -inset-4 sm:-inset-7 h-[calc(100%+32px)] w-[calc(100%+32px)] sm:h-[calc(100%+56px)] sm:w-[calc(100%+56px)]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="280" cy="280" r="272" stroke="#E0DACF" strokeWidth="1.2" />
                <circle
                  cx="280"
                  cy="280"
                  r="254"
                  stroke="#B7654D"
                  strokeWidth="1.1"
                  strokeOpacity="0.55"
                  strokeDasharray="7 9"
                />
                <circle cx="280" cy="280" r="236" stroke="#E3AE5D" strokeWidth="1" strokeOpacity="0.45" />
              </svg>

              {/* Monumental Circular Photograph (eager priority) */}
              <div className="circular-portal relative z-10 w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] xl:w-[490px] xl:h-[490px] border-2 border-[#E4D9C7] shadow-md">
                <ImageWithFallback
                  assetKey="hero-circle"
                  priority={true}
                  className="h-full w-full"
                />
              </div>

              {/* Smaller Supporting Vertical Studio Corner Image */}
              <div className="hidden sm:block absolute -bottom-8 -left-10 z-20 w-32 md:w-36 overflow-hidden rounded-xl border-4 border-[#FAF8F2] shadow-md">
                <ImageWithFallback
                  assetKey="hero-corner"
                  aspectRatio="3 / 4"
                  priority={true}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Signature Living Circle Journey Ribbon */}
        <div
          aria-label="Signature Living Circle Journey"
          className="mt-14 lg:mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/65 px-5 py-4"
        >
          <span className="editorial-label text-[#91452F] m-0">
            The Living Circle Journey
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#292B48]">
            {JOURNEY_ARC.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-2 sm:gap-4">
                <span>{step}</span>
                {i < JOURNEY_ARC.length - 1 && (
                  <span className="text-[#B7654D]" aria-hidden="true">→</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
