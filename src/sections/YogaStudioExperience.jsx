import { STUDIO_AREAS, STUDIO_EXPERIENCE_NOTICE } from '../data/studioAreas';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function YogaStudioExperience() {
  return (
    <section
      id="studio-experience"
      aria-labelledby="studio-exp-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE LEO YOGA STUDIO EXPERIENCE"
          title="A Space to Move, Learn and Simply Be."
          description="Eight representative studio environments shaped by natural timber, cotton textiles, soft daylight and quiet architectural calm."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_AREAS.map((area, idx) => (
            <article
              key={area.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="flex flex-col justify-between border border-[#E0DACF] bg-[#FAF8F2] p-4"
            >
              <div>
                <div className="mb-4 overflow-hidden border border-[#E0DACF]">
                  <ImageWithFallback assetKey={area.imageKey} aspectRatio="4 / 3" />
                </div>
                <span className="text-xs font-semibold text-[#91452F]">{area.number}</span>
                <h3 className="mt-1 font-display text-xl text-[#292B48]">{area.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#6C6973]">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{STUDIO_EXPERIENCE_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
