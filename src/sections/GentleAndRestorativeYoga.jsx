import { GENTLE_PRACTICE_AREAS } from '../data/yogaStyleConcepts';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function GentleAndRestorativeYoga() {
  return (
    <section
      id="gentle-yoga"
      aria-labelledby="gentle-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6" data-aos="fade-up">
            <SectionHeading
              label="GENTLE & RESTORATIVE PRACTICE"
              title="Make Space for a Gentler Practice."
              description="Using bolsters, folded blankets and yoga blocks, gentle and restorative sessions slow down the pace to prioritise individual ease and supported stillness."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {GENTLE_PRACTICE_AREAS.map((area, idx) => (
                <div
                  key={area.id}
                  className="rounded-xl border border-[#E0DACF] bg-[#EEECF6]/55 p-4"
                >
                  <span className="text-xs font-semibold text-[#605B83]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-lg text-[#292B48]">{area.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6C6973]">{area.detail}</p>
                </div>
              ))}
            </div>

            <DemoNotice tone="lavender">
              Restorative yoga concepts are general educational practices and are not presented as treatment for anxiety, insomnia, pain or injuries.
            </DemoNotice>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center gap-6" data-aos="fade-up" data-aos-delay="90">
            <CircularPhoto
              assetKey="gentle-bolsters"
              sizeClass="w-64 h-64 sm:w-80 sm:h-80"
              withRings={true}
            />
            <div className="w-full max-w-md overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey="props-blocks" aspectRatio="16 / 10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
