import { MEDITATION_CONCEPTS } from '../data/meditationConcepts';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import DemoNotice from '../components/DemoNotice';

export default function MeditationAndMindfulness() {
  return (
    <section
      id="meditation"
      aria-labelledby="meditation-heading"
      className="leo-section relative overflow-hidden bg-[#EEECF6] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center" data-aos="fade-up">
            <CircularPhoto
              assetKey="meditation-hall"
              sizeClass="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96"
              withRings={true}
            />
            {/* Minimal still-water SVG line illustration */}
            <svg
              viewBox="0 0 320 44"
              fill="none"
              className="mt-6 w-64 text-[#605B83] opacity-70"
              aria-hidden="true"
            >
              <line x1="20" y1="10" x2="300" y2="10" stroke="currentColor" strokeWidth="1.2" />
              <line x1="56" y1="22" x2="264" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
              <line x1="98" y1="34" x2="222" y2="34" stroke="currentColor" strokeWidth="0.9" />
            </svg>
          </div>

          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="90">
            <SectionHeading
              label="THE QUIET CIRCLE · MEDITATION & AWARENESS"
              title="Discover a Moment of Awareness."
              description="An unhurried introduction to seated reflection, natural breath observation and quiet shared spaces."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {MEDITATION_CONCEPTS.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#AAA6C5]/45 bg-[#FAF8F2] p-5"
                >
                  <span className="text-xs font-semibold text-[#605B83]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-xl text-[#292B48]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6C6973]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <DemoNotice tone="lavender" className="mt-6">
              Meditation experiences vary between individuals. This section provides general educational information only and does not claim to cure depression, anxiety, PTSD or other medical conditions.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
