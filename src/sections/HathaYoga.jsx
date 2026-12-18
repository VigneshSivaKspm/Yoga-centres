import { HATHA_LEARNING_AREAS } from '../data/yogaStyleConcepts';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import ImageWithFallback from '../components/ImageWithFallback';

export default function HathaYoga() {
  return (
    <section
      id="hatha-yoga"
      aria-labelledby="hatha-heading"
      className="leo-section bg-[#E4D9C7]/45 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-6" data-aos="fade-up">
            <CircularPhoto
              assetKey="hatha-foundations"
              sizeClass="w-64 h-64 sm:w-80 sm:h-80"
              withRings={true}
            />
            <div className="w-full overflow-hidden rounded-sm border border-[#E0DACF]">
              <ImageWithFallback assetKey="hatha-practice" aspectRatio="4 / 3" />
            </div>
          </div>

          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="90">
            <SectionHeading
              label="HATHA YOGA"
              title="Discover the Foundations of Thoughtful Practice."
              description="Hatha Yoga invites unhurried attention to standing, seated and resting shapes, pairing steady physical engagement with ordinary breathing and appropriate prop support."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {HATHA_LEARNING_AREAS.map((area, idx) => (
                <div
                  key={area.id}
                  className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
                >
                  <span className="text-xs font-semibold text-[#91452F]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-xl text-[#292B48]">{area.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6C6973]">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
