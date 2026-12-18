import { ASHTANGA_CONCEPTS } from '../data/yogaStyleConcepts';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function AshtangaInspiredYoga() {
  return (
    <section
      id="ashtanga-yoga"
      aria-labelledby="ashtanga-heading"
      className="leo-section bg-[#292B48] text-[#FAF8F2]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7" data-aos="fade-up">
            <SectionHeading
              light={true}
              label="ASHTANGA-INSPIRED YOGA"
              title="Explore Structure, Attention and Continuity."
              description="An approachable introduction to structured sequence concepts, steady attention and consistent practice habits."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ASHTANGA_CONCEPTS.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#4D506D] bg-[#393D5D]/55 p-4"
                >
                  <span className="text-xs font-semibold text-[#E3AE5D]">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-xl text-[#FAF8F2]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#E4D9C7]">{item.detail}</p>
                </div>
              ))}
            </div>

            <DemoNotice tone="dark" className="mt-6">
              Illustrative introduction only. LEO Yoga is not an authorised traditional Ashtanga institution and does not publish unsupervised advanced practice routines.
            </DemoNotice>
          </div>

          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="100">
            <div className="overflow-hidden rounded-xl border border-[#4D506D] shadow-md">
              <ImageWithFallback assetKey="ashtanga-studio" aspectRatio="4 / 3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
