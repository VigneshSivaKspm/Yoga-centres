import { useState } from 'react';
import {
  ILLUSTRATIVE_PRACTICE_WEEKS,
  PRACTICE_WEEK_NOTICE,
} from '../data/illustrativePracticeWeeks';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function IllustrativePracticeWeek() {
  const [activeId, setActiveId] = useState(ILLUSTRATIVE_PRACTICE_WEEKS[0].id);
  const active =
    ILLUSTRATIVE_PRACTICE_WEEKS.find((w) => w.id === activeId) ||
    ILLUSTRATIVE_PRACTICE_WEEKS[0];

  return (
    <section
      id="practice-week"
      aria-labelledby="practice-week-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="A WEEK IN THE CIRCLE · PRESENTATION CONCEPTS"
          title="Explore Different Ways Yoga Learning Could Be Organised."
          description="Switch between four static weekly presentation layouts illustrating varied ways studio concepts might be displayed."
        />

        <div
          role="tablist"
          aria-label="Select weekly presentation concept"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ILLUSTRATIVE_PRACTICE_WEEKS.map((wk) => (
            <button
              key={wk.id}
              type="button"
              role="tab"
              aria-selected={wk.id === activeId}
              onClick={() => setActiveId(wk.id)}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                wk.id === activeId
                  ? 'bg-[#292B48] text-[#FAF8F2]'
                  : 'border border-[#E0DACF] bg-[#FAF8F2] text-[#292B48] hover:border-[#91452F]'
              }`}
            >
              {wk.number}: {wk.title}
            </button>
          ))}
        </div>

        <div
          aria-live="polite"
          className="mt-8 grid gap-8 lg:grid-cols-12 items-center rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8"
        >
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey={active.imageKey} aspectRatio="4 / 3" />
            </div>
            <p className="editorial-label text-[#91452F] mt-4 mb-1">{active.number}</p>
            <h3 className="heading-secondary text-[#292B48]">{active.title}</h3>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E0DACF] rounded-xl border border-[#E0DACF] bg-[#FFFFFF]">
              {active.days.map((d) => (
                <div
                  key={d.day}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3"
                >
                  <span className="font-display text-lg text-[#292B48]">{d.day}</span>
                  <span className="text-sm text-[#6C6973]">{d.category}</span>
                </div>
              ))}
            </div>
            <DemoNotice className="mt-5">{PRACTICE_WEEK_NOTICE}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
