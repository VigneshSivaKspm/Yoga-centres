import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import {
  STUDIO_WALKTHROUGH_STOPS,
  WALKTHROUGH_MANDATORY_NOTICE,
} from '../data/studioWalkthroughStops';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';
import InformationDialog from '../components/InformationDialog';

export default function GuidedStudioWalkthrough() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const total = STUDIO_WALKTHROUGH_STOPS.length;
  const current = STUDIO_WALKTHROUGH_STOPS[activeIndex];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  return (
    <section
      id="studio-walkthrough"
      aria-labelledby="walkthrough-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="INSIDE THE LIVING CIRCLE · GUIDED STUDIO WALKTHROUGH"
            title="Explore the Spaces Behind the Practice."
            description="Step through twelve conceptual studio stops—from the quiet welcome entrance to the outdoor practice court."
          />

          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-[#292B48]" aria-live="polite">
              Stop {current.number} / {total}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous studio walkthrough stop"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#292B48] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next studio walkthrough stop"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#292B48] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Large Central Photograph */}
          <div className="lg:col-span-8" data-aos="fade-up">
            <div className="relative overflow-hidden rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]">
              <ImageWithFallback assetKey={current.imageKey} aspectRatio="16 / 10" />
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                aria-label={`Open full preview of ${current.title}`}
                className="absolute bottom-4 right-4 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1C2037]/85 px-4 py-2 text-xs font-medium text-[#FAF8F2] backdrop-blur-xs hover:bg-[#1C2037] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>Full Preview</span>
              </button>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#E0DACF] pb-5">
              <div>
                <span className="editorial-label text-[#91452F]">
                  Stop {current.number}
                </span>
                <h3 className="heading-secondary text-[#292B48]">{current.title}</h3>
              </div>
              <p className="max-w-md text-sm text-[#6C6973]">{current.description}</p>
            </div>

            {/* Thumbnail Strip */}
            <div className="mt-5 grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {STUDIO_WALKTHROUGH_STOPS.map((stop, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View stop ${stop.number}: ${stop.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#91452F] ring-2 ring-[#B7654D]/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ImageWithFallback assetKey={stop.imageKey} aspectRatio="4 / 3" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numbered Walkthrough Stops Directory */}
          <div className="lg:col-span-4 rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/55 p-4 sm:p-5">
            <p className="editorial-label text-[#91452F] mb-3">
              12 Walkthrough Stops
            </p>
            <ol className="m-0 p-0 list-none space-y-1.5">
              {STUDIO_WALKTHROUGH_STOPS.map((stop, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={stop.id}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#292B48] text-[#FAF8F2] font-medium'
                          : 'text-[#303039] hover:bg-[#FAF8F2]'
                      }`}
                    >
                      <span
                        className={`text-xs font-semibold ${
                          isActive ? 'text-[#E3AE5D]' : 'text-[#91452F]'
                        }`}
                      >
                        {stop.number}
                      </span>
                      <span>{stop.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <DemoNotice className="mt-5">{WALKTHROUGH_MANDATORY_NOTICE}</DemoNotice>
          </div>
        </div>
      </div>

      <InformationDialog
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        subtitle={`Walkthrough Stop ${current.number} of ${total}`}
        title={current.title}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          <ImageWithFallback assetKey={current.imageKey} aspectRatio="16 / 10" className="rounded-xl" />
          <p className="text-sm text-[#303039]">{current.description}</p>
          <DemoNotice>{WALKTHROUGH_MANDATORY_NOTICE}</DemoNotice>
        </div>
      </InformationDialog>
    </section>
  );
}
