import {
  BREATH_AWARENESS_REFERENCES,
  BREATH_MANDATORY_NOTICE,
} from '../data/breathAwarenessReferences';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function PranayamaAndBreathAwareness() {
  return (
    <section
      id="breath-awareness"
      aria-labelledby="breath-heading"
      className="leo-section bg-[#DCE8EF]/65 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7" data-aos="fade-up">
            <SectionHeading
              label="PRANAYAMA & BREATH AWARENESS"
              title="Explore the Relationship Between Breath and Awareness."
              description="Introductory educational notes on natural breathing observation and traditional pranayama terminology taught thoughtfully under studio guidance."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {BREATH_AWARENESS_REFERENCES.map((ref, idx) => (
                <div
                  key={ref.id}
                  className="rounded-xl border border-[#45687D]/25 bg-[#FAF8F2] p-5"
                >
                  <span className="text-xs font-semibold text-[#45687D]">
                    0{idx + 1} · {ref.subtitle}
                  </span>
                  <h3 className="mt-1 font-display text-lg text-[#292B48]">{ref.term}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6C6973]">
                    {ref.description}
                  </p>
                </div>
              ))}
            </div>

            <DemoNotice tone="sky" className="mt-6">
              {BREATH_MANDATORY_NOTICE}
            </DemoNotice>
          </div>

          <div className="lg:col-span-5 space-y-6" data-aos="fade-up" data-aos-delay="90">
            <div className="overflow-hidden rounded-2xl border border-[#45687D]/30 bg-[#FAF8F2] shadow-sm">
              <ImageWithFallback assetKey="breath-seated" aspectRatio="3 / 2" />
            </div>

            {/* Static abstract flowing breath illustration (explicitly non-animated rate) */}
            <div className="rounded-2xl border border-[#45687D]/25 bg-[#FAF8F2] p-5 text-center">
              <svg
                viewBox="0 0 360 110"
                fill="none"
                className="w-full h-auto"
                role="img"
                aria-label="Static abstract flowing line illustration representing calm breath awareness"
              >
                <path
                  d="M16 70 C76 22, 136 96, 180 54 C224 12, 284 88, 344 40"
                  stroke="#45687D"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 86 C86 46, 140 104, 184 68 C228 32, 286 96, 344 58"
                  stroke="#AAA6C5"
                  strokeWidth="1.4"
                  strokeDasharray="5 5"
                  strokeLinecap="round"
                />
                <circle cx="180" cy="54" r="10" fill="#DCE8EF" stroke="#45687D" strokeWidth="1.5" />
              </svg>
              <p className="mt-2 text-xs text-[#6C6973]">
                Conceptual static line illustration depicting ordinary rhythm—no prescribed breathing rate or retention timer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
