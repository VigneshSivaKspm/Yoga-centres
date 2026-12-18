import { useState } from 'react';
import { EIGHT_LIMBS, EIGHT_LIMBS_NOTICE } from '../data/eightLimbs';
import { YOGA_PROGRAMMES } from '../data/yogaProgrammes';
import { SectionHeading } from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function EightLimbsOfYoga() {
  const [selectedId, setSelectedId] = useState(EIGHT_LIMBS[0].id);
  const selected = EIGHT_LIMBS.find((l) => l.id === selectedId) || EIGHT_LIMBS[0];
  const relatedProg = YOGA_PROGRAMMES.find((p) => p.id === selected.programmeId);

  const points = EIGHT_LIMBS.map((limb, i) => {
    const angle = ((-90 + i * 45) * Math.PI) / 180;
    return {
      ...limb,
      cx: 220 + Math.cos(angle) * 148,
      cy: 220 + Math.sin(angle) * 148,
    };
  });

  return (
    <section
      id="eight-limbs"
      aria-labelledby="eight-limbs-heading"
      className="leo-section bg-[#EEECF6]/65 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="BEYOND THE POSTURE · EDUCATIONAL FRAMEWORK"
          title="Yoga Is More Than Physical Movement."
          description="An introductory educational look at the eight-limbed framework described in Patanjali's Yoga Sutras—exploring ethics, posture, breath and meditation together."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 items-center">
          {/* Circular Eight-Limb Illustration */}
          <div className="lg:col-span-6 flex flex-col items-center" data-aos="fade-up">
            <svg
              viewBox="0 0 440 440"
              className="w-full max-w-[440px] h-auto"
              role="img"
              aria-label="Circular educational diagram showing the Eight Limbs of Yoga surrounding Yoga Philosophy"
            >
              <circle cx="220" cy="220" r="196" stroke="#E0DACF" strokeWidth="1" fill="none" />
              <circle
                cx="220"
                cy="220"
                r="148"
                stroke="#605B83"
                strokeWidth="1.2"
                strokeOpacity="0.4"
                strokeDasharray="4 6"
                fill="none"
              />
              <circle
                cx="220"
                cy="220"
                r="66"
                fill="#292B48"
                stroke="#E3AE5D"
                strokeWidth="1.5"
              />
              <text
                x="220"
                y="214"
                textAnchor="middle"
                fill="#E3AE5D"
                fontSize="10"
                fontWeight="600"
                letterSpacing="1.8"
              >
                YOGA
              </text>
              <text
                x="220"
                y="232"
                textAnchor="middle"
                fill="#FAF8F2"
                fontSize="12"
                fontWeight="600"
                letterSpacing="1.6"
              >
                PHILOSOPHY
              </text>

              {points.map((pt) => {
                const isActive = pt.id === selectedId;
                return (
                  <g
                    key={pt.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(pt.id)}
                  >
                    <line
                      x1="220"
                      y1="220"
                      x2={pt.cx}
                      y2={pt.cy}
                      stroke={isActive ? '#B7654D' : '#AAA6C5'}
                      strokeWidth={isActive ? '2' : '1'}
                      strokeOpacity="0.55"
                    />
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={isActive ? 39 : 34}
                      fill={isActive ? '#91452F' : '#FAF8F2'}
                      stroke={isActive ? '#91452F' : '#605B83'}
                      strokeWidth="1.6"
                    />
                    <text
                      x={pt.cx}
                      y={pt.cy - 4}
                      textAnchor="middle"
                      fill={isActive ? '#F3E0D8' : '#605B83'}
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      0{pt.order}
                    </text>
                    <text
                      x={pt.cx}
                      y={pt.cy + 11}
                      textAnchor="middle"
                      fill={isActive ? '#FAF8F2' : '#292B48'}
                      fontSize="11"
                      fontWeight="600"
                    >
                      {pt.sanskrit}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Accessible Text Selector + Reflection Detail */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up" data-aos-delay="90">
            <div
              role="tablist"
              aria-label="Select one of the Eight Limbs of Yoga"
              className="grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {EIGHT_LIMBS.map((limb) => {
                const isSelected = limb.id === selectedId;
                return (
                  <button
                    key={limb.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(limb.id)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#292B48] bg-[#292B48] text-[#FAF8F2]'
                        : 'border-[#AAA6C5]/45 bg-[#FAF8F2] text-[#292B48] hover:border-[#91452F]'
                    }`}
                  >
                    <span className="block text-[10px] opacity-75">0{limb.order}</span>
                    <span>{limb.sanskrit}</span>
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="rounded-2xl border border-[#AAA6C5]/50 bg-[#FAF8F2] p-6"
            >
              <p className="editorial-label text-[#91452F] mb-1">
                Limb 0{selected.order} of 08
              </p>
              <h3 className="heading-secondary text-[#292B48]">{selected.sanskrit}</h3>
              <p className="mt-2 font-medium text-[#605B83]">{selected.description}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#303039]">
                {selected.reflection}
              </p>
              {relatedProg && (
                <p className="mt-4 border-t border-[#E0DACF] pt-3 text-xs text-[#6C6973]">
                  Relevant LEO Yoga Programme:{' '}
                  <a
                    href="#programmes"
                    className="font-semibold text-[#292B48] underline underline-offset-4 hover:text-[#91452F]"
                  >
                    {relatedProg.title}
                  </a>
                </p>
              )}
            </div>

            <DemoNotice tone="lavender">{EIGHT_LIMBS_NOTICE}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
