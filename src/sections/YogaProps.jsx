import { YOGA_PROPS } from '../data/yogaProps';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function YogaProps() {
  return (
    <section
      id="yoga-props"
      aria-labelledby="props-heading"
      className="leo-section bg-[#F0E9DB] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="YOGA PROPS & PRACTICE EQUIPMENT"
          title="Simple Tools. Thoughtful Practice Possibilities."
          description="Ten everyday studio prop categories supporting comfort, alignment exploration and accessible movement—never presented as medical devices."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {YOGA_PROPS.map((prop, idx) => (
            <article
              key={prop.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 50, 200)}
              className="flex flex-col justify-between rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-4"
            >
              <div>
                <div className="mb-3 overflow-hidden rounded-lg border border-[#E0DACF]">
                  <ImageWithFallback assetKey={prop.imageKey} aspectRatio="1 / 1" />
                </div>
                <div className="h-[1px] w-8 bg-[#B7654D] mb-2.5" aria-hidden="true" />
                <h3 className="font-display text-lg text-[#292B48]">{prop.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6C6973]">
                  {prop.purpose}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
