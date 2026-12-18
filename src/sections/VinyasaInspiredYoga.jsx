import { VINYASA_CONCEPTS } from '../data/yogaStyleConcepts';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

const TRIPTYCH = [
  { key: 'vinyasa-t1', caption: 'Transition I — Grounded Preparation' },
  { key: 'vinyasa-t2', caption: 'Transition II — Steady Extension' },
  { key: 'vinyasa-t3', caption: 'Transition III — Pause & Integration' },
];

export default function VinyasaInspiredYoga() {
  return (
    <section
      id="vinyasa-yoga"
      aria-labelledby="vinyasa-heading"
      className="leo-section relative overflow-hidden bg-[#EEECF6]/75 border-b border-[#E0DACF]"
    >
      {/* Flowing SVG Line Motif */}
      <svg
        viewBox="0 0 1200 180"
        fill="none"
        className="pointer-events-none absolute top-8 left-0 w-full opacity-40"
        aria-hidden="true"
      >
        <path
          d="M0 90 C220 20, 420 160, 640 85 C840 15, 1020 140, 1200 75"
          stroke="#605B83"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
      </svg>

      <div className="leo-container relative">
        <SectionHeading
          label="VINYASA-INSPIRED YOGA"
          title="Find Your Own Rhythm."
          description="Explore flowing movement transitions led with calm clarity, inviting individual pacing rather than uniform speed."
        />

        {/* Photographic Movement Triptych */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3" data-aos="fade-up">
          {TRIPTYCH.map((frame, i) => (
            <figure
              key={frame.key}
              className={`m-0 ${i === 1 ? 'sm:translate-y-4' : ''}`}
            >
              <div className="overflow-hidden rounded-xl border border-[#AAA6C5]/45 bg-[#FAF8F2] shadow-xs">
                <ImageWithFallback assetKey={frame.key} aspectRatio="4 / 5" />
              </div>
              <figcaption className="mt-2.5 text-xs font-medium tracking-wide text-[#605B83]">
                {frame.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VINYASA_CONCEPTS.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="rounded-xl border border-[#AAA6C5]/40 bg-[#FAF8F2] p-5"
            >
              <span className="text-xs font-semibold text-[#605B83]">0{idx + 1}</span>
              <h3 className="mt-1 font-display text-xl text-[#292B48]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#6C6973]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
