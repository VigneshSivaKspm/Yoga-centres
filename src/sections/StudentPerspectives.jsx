import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PERSPECTIVES_NOTICE,
  STUDENT_PERSPECTIVES,
} from '../data/studentPerspectives';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import DemoNotice from '../components/DemoNotice';

export default function StudentPerspectives() {
  const [index, setIndex] = useState(0);
  const total = STUDENT_PERSPECTIVES.length;
  const current = STUDENT_PERSPECTIVES[index];

  return (
    <section
      id="student-perspectives"
      aria-labelledby="perspectives-heading"
      className="leo-section bg-[#EEECF6] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          align="center"
          label="DIFFERENT PRACTICES / DIFFERENT PERSPECTIVES"
          title="Every Journey Has Its Own Meaning."
          description="Six fictional perspectives reflecting the questions, comfort priorities and exploratory attitudes prospective students value."
        />

        <div
          data-aos="fade-up"
          className="mx-auto mt-10 max-w-4xl rounded-2xl border border-[#AAA6C5]/45 bg-[#FAF8F2] p-6 sm:p-10"
        >
          <div className="grid gap-8 sm:grid-cols-12 items-center">
            <div className="sm:col-span-4 flex justify-center">
              <CircularPhoto
                assetKey="props-blocks"
                sizeClass="w-36 h-36 sm:w-44 sm:h-44"
                withRings={true}
              />
            </div>

            <div className="sm:col-span-8" aria-live="polite">
              <p className="editorial-label text-[#91452F] mb-2">
                Perspective 0{index + 1} of 0{total}
              </p>
              <blockquote className="font-editorial italic text-xl sm:text-2xl leading-relaxed text-[#292B48] m-0">
                “{current.quote}”
              </blockquote>
              <p className="mt-4 text-sm font-semibold text-[#605B83]">
                — {current.author}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-[#E0DACF] pt-4">
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i - 1 + total) % total)}
                  aria-label="Previous fictional student perspective"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#292B48] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % total)}
                  aria-label="Next fictional student perspective"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#292B48] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <span className="ml-2 text-xs text-[#6C6973]">
                  Manual navigation only (no autoplay or star ratings)
                </span>
              </div>
            </div>
          </div>

          <DemoNotice tone="lavender" className="mt-6">
            {PERSPECTIVES_NOTICE}
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}
