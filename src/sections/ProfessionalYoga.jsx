import { PROFESSIONAL_FORMATS } from '../data/yogaStyleConcepts';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function ProfessionalYoga() {
  return (
    <section
      id="professional-yoga"
      aria-labelledby="professional-heading"
      className="leo-section bg-[#F0E9DB]/65 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              label="YOGA FOR WORKING PROFESSIONALS"
              title="Make Room for Practice in Everyday Life."
              description="Illustrative morning, midday, evening and weekend session ideas organised thoughtfully around the schedules of busy adults."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PROFESSIONAL_FORMATS.map((fmt) => (
                <div
                  key={fmt.id}
                  className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
                >
                  <p className="editorial-label text-[#91452F] mb-1">{fmt.timing}</p>
                  <h3 className="font-display text-xl text-[#292B48]">{fmt.title}</h3>
                  <p className="mt-2 text-sm text-[#6C6973]">{fmt.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="90">
            <div className="overflow-hidden rounded-2xl border border-[#E0DACF] shadow-sm">
              <ImageWithFallback assetKey="professional-practice" aspectRatio="4 / 3" />
            </div>
            <p className="mt-3 text-xs text-[#6C6973]">
              Illustrative lifestyle schedule concept; no workplace productivity guarantees or clinical occupational stress treatments are represented.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
