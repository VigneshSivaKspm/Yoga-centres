import { INCLUSIVE_YOGA_AREAS } from '../data/inclusiveYoga';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function WomensAndInclusiveYoga() {
  return (
    <section
      id="womens-yoga"
      aria-labelledby="womens-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              label="WOMEN'S YOGA & INCLUSIVE PRACTICE"
              title="Every Body Belongs in the Circle."
              description="Thoughtful practice environments welcoming diverse adult participants, focusing on personal comfort, shared learning and appropriate modifications rather than appearance."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {INCLUSIVE_YOGA_AREAS.map((area, idx) => (
                <div
                  key={area.id}
                  className="rounded-xl border border-[#E0DACF] bg-[#F0E9DB]/55 p-4"
                >
                  <span className="text-xs font-semibold text-[#91452F]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-lg text-[#292B48]">{area.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6C6973]">{area.detail}</p>
                </div>
              ))}
            </div>

            <DemoNotice className="mt-6">
              General inclusive yoga education only. No medical claims regarding hormonal conditions, fertility or menstrual symptoms are made. Any pregnancy-specific participation requires qualified professional suitability confirmation.
            </DemoNotice>
          </div>

          <div className="lg:col-span-6 grid gap-5 sm:grid-cols-2" data-aos="fade-up" data-aos-delay="90">
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey="womens-circle" aspectRatio="4 / 5" />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E0DACF] sm:translate-y-6">
              <ImageWithFallback assetKey="inclusive-practice" aspectRatio="4 / 5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
