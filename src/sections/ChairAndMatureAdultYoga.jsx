import { SUPPORTED_PRACTICE_AREAS } from '../data/supportedPractice';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function ChairAndMatureAdultYoga() {
  return (
    <section
      id="chair-yoga"
      aria-labelledby="chair-heading"
      className="leo-section bg-[#E8ECDF]/60 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 grid gap-5" data-aos="fade-up">
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey="chair-gentle" aspectRatio="4 / 5" />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey="supported-props" aspectRatio="16 / 10" />
            </div>
          </div>

          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="90">
            <SectionHeading
              label="CHAIR YOGA & MATURE ADULT MOVEMENT"
              title="There Is More Than One Way to Practise."
              description="Chair-supported yoga concepts open mindful mobility and calm posture exploration to mature adults and anyone preferring seated stability."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {SUPPORTED_PRACTICE_AREAS.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
                >
                  <span className="text-xs font-semibold text-[#838C70]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-xl text-[#292B48]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#303039]">{item.detail}</p>
                </div>
              ))}
            </div>

            <DemoNotice className="mt-6">
              Age alone never defines ability. Supported movement concepts do not advertise medical rehabilitation, fall-prevention guarantees or arthritis treatment; suitability depends on individual circumstances.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
