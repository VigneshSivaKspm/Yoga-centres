import { useState } from 'react';
import { PRACTICE_PRINCIPLES, PRACTICE_PRINCIPLES_NOTE } from '../data/practicePrinciples';
import { SectionHeading } from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function FivePracticePrinciples() {
  const [activeId, setActiveId] = useState(PRACTICE_PRINCIPLES[0].id);
  const active = PRACTICE_PRINCIPLES.find((p) => p.id === activeId) || PRACTICE_PRINCIPLES[0];

  // Five points arranged evenly around a circle (radius 138, center 210,210)
  const nodes = PRACTICE_PRINCIPLES.map((p, idx) => {
    const angleDeg = -90 + idx * 72;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      ...p,
      cx: 210 + Math.cos(rad) * 136,
      cy: 210 + Math.sin(rad) * 136,
    };
  });

  return (
    <section
      id="practice-principles"
      aria-labelledby="principles-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Original SVG Five-Element Living Circle Diagram */}
          <div className="lg:col-span-6 flex flex-col items-center" data-aos="fade-up">
            <div className="relative w-full max-w-[430px]">
              <svg
                viewBox="0 0 420 420"
                className="w-full h-auto"
                role="img"
                aria-label="Circular diagram showing the five LEO Yoga practice principles around Your Practice"
              >
                <circle cx="210" cy="210" r="190" stroke="#E0DACF" strokeWidth="1" fill="none" />
                <circle
                  cx="210"
                  cy="210"
                  r="136"
                  stroke="#B7654D"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                  strokeDasharray="5 6"
                  fill="none"
                />
                <circle
                  cx="210"
                  cy="210"
                  r="64"
                  fill="#FAF8F2"
                  stroke="#292B48"
                  strokeWidth="1.5"
                />
                <text
                  x="210"
                  y="206"
                  textAnchor="middle"
                  fill="#91452F"
                  fontSize="10"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  YOUR
                </text>
                <text
                  x="210"
                  y="224"
                  textAnchor="middle"
                  fill="#292B48"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="1.6"
                >
                  PRACTICE
                </text>

                {nodes.map((node) => {
                  const selected = node.id === activeId;
                  return (
                    <g
                      key={node.id}
                      className="cursor-pointer"
                      onClick={() => setActiveId(node.id)}
                    >
                      <line
                        x1="210"
                        y1="210"
                        x2={node.cx}
                        y2={node.cy}
                        stroke={selected ? node.color : '#E0DACF'}
                        strokeWidth={selected ? '2' : '1'}
                        strokeOpacity="0.55"
                      />
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={selected ? 44 : 38}
                        fill={selected ? node.color : '#FAF8F2'}
                        stroke={node.color}
                        strokeWidth="2"
                      />
                      <text
                        x={node.cx}
                        y={node.cy - 4}
                        textAnchor="middle"
                        fill={selected ? '#FAF8F2' : '#6C6973'}
                        fontSize="10"
                        fontWeight="600"
                      >
                        {node.number}
                      </text>
                      <text
                        x={node.cx}
                        y={node.cy + 12}
                        textAnchor="middle"
                        fill={selected ? '#FAF8F2' : '#292B48'}
                        fontSize="12"
                        fontWeight="600"
                      >
                        {node.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 w-full max-w-md rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5 text-center">
              <p className="editorial-label text-[#91452F] mb-1">
                {active.number} · Active Principle
              </p>
              <h3 className="heading-supporting text-[#292B48]">{active.title}</h3>
              <p className="mt-2 text-sm text-[#303039]">{active.description}</p>
            </div>
          </div>

          {/* Accessible Text List & Editorial Copy */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <SectionHeading
              label="THE LIVING CIRCLE FRAMEWORK"
              title="Five Ideas. One Continuing Practice."
              description="Five interconnected ideas guide every learning experience at LEO Yoga—forming a continuing circle rather than a rigid checklist."
            />

            <ol className="mt-8 space-y-3 p-0 list-none">
              {PRACTICE_PRINCIPLES.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      aria-pressed={isSelected}
                      className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#292B48] bg-[#FAF8F2] shadow-xs'
                          : 'border-[#E0DACF] bg-[#FAF8F2]/60 hover:bg-[#FAF8F2]'
                      }`}
                    >
                      <span
                        className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[#FAF8F2]"
                        style={{ backgroundColor: item.color }}
                      >
                        {item.number}
                      </span>
                      <div>
                        <span className="block font-display text-xl text-[#292B48]">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-sm text-[#6C6973]">
                          {item.description}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>

            <DemoNotice className="mt-6">{PRACTICE_PRINCIPLES_NOTE}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
