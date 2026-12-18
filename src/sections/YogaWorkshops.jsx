import { useState } from 'react';
import { WORKSHOPS, WORKSHOPS_MANDATORY_NOTICE } from '../data/workshops';
import { formatPrice } from '../utils/formatPrice';
import { formatDuration } from '../utils/formatDuration';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';
import InformationDialog from '../components/InformationDialog';

export default function YogaWorkshops() {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  return (
    <section
      id="workshops"
      aria-labelledby="workshops-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE LEARNING CIRCLE · WORKSHOPS & SPECIAL SESSIONS"
          title="Make Space for Something New."
          description="Eight illustrative weekend and introductory workshop themes exploring yoga props, breath awareness, meditation and philosophy."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORKSHOPS.map((ws, idx) => (
            <article
              key={ws.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="flex flex-col justify-between rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-5 transition-colors hover:border-[#B7654D]"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E0DACF]">
                  <ImageWithFallback assetKey={ws.imageKey} aspectRatio="4 / 3" />
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#91452F]">
                  <span>{formatDuration(ws.durationMinutes)}</span>
                  <span>{formatPrice(ws.fee, ws.currency)}</span>
                </div>
                <h3 className="mt-2 font-display text-xl text-[#292B48]">{ws.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6C6973]">
                  {ws.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedWorkshop(ws)}
                className="mt-4 pt-3 border-t border-[#E0DACF] text-left text-xs font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
              >
                Explore Workshop Overview →
              </button>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{WORKSHOPS_MANDATORY_NOTICE}</DemoNotice>
      </div>

      <InformationDialog
        isOpen={Boolean(selectedWorkshop)}
        onClose={() => setSelectedWorkshop(null)}
        subtitle="The Learning Circle · Workshop Overview"
        title={selectedWorkshop?.title || ''}
      >
        {selectedWorkshop && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey={selectedWorkshop.imageKey} aspectRatio="16 / 9" />
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <span className="rounded-full bg-[#F0E9DB] px-3 py-1 text-[#91452F]">
                Sample Duration: {formatDuration(selectedWorkshop.durationMinutes)}
              </span>
              <span className="rounded-full bg-[#292B48] px-3 py-1 text-[#FAF8F2]">
                Illustrative Fee: {formatPrice(selectedWorkshop.fee, selectedWorkshop.currency)}
              </span>
            </div>
            <p className="text-base leading-relaxed text-[#303039]">
              {selectedWorkshop.description}
            </p>
            <div>
              <p className="editorial-label text-[#91452F] mb-2">Illustrative Learning Areas</p>
              <ul className="space-y-1.5 p-0 list-none text-sm text-[#303039]">
                {selectedWorkshop.learningAreas.map((a) => (
                  <li key={a}>• {a}</li>
                ))}
              </ul>
            </div>
            <DemoNotice>{WORKSHOPS_MANDATORY_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
