import SunriseIllustration from '../components/SunriseIllustration';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';

const SUPPORTING_AREAS = [
  { num: '01', title: 'Traditional Yoga Learning' },
  { num: '02', title: 'Mindful Movement' },
  { num: '03', title: 'Breath Awareness' },
  { num: '04', title: 'Yoga Philosophy' },
];

export default function TraditionalYogaCampaign() {
  return (
    <section
      id="traditional-campaign"
      aria-labelledby="traditional-heading"
      className="leo-section relative overflow-hidden bg-[#1C2037] text-[#FAF8F2]"
    >
      <div className="leo-container">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <p className="editorial-label text-[#E3AE5D] mb-3">
              ROOTED IN TRADITION / OPEN TO EVERY BEGINNING
            </p>
            <h2 id="traditional-heading" className="heading-section text-[#FAF8F2]">
              An Ancient Practice. A Personal Journey.
            </h2>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#E4D9C7]">
              Explore yoga as a rich tradition of movement, awareness, philosophy and
              learning, thoughtfully presented within a contemporary practice environment.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {SUPPORTING_AREAS.map((area) => (
                <div
                  key={area.num}
                  className="rounded-xl border border-[#4D506D] bg-[#393D5D]/50 px-4 py-3.5"
                >
                  <span className="text-xs font-semibold text-[#E3AE5D]">{area.num}</span>
                  <p className="mt-1 font-display text-lg text-[#FAF8F2]">{area.title}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <PrimaryButton href="#practice-circle" variant="terracotta">
                Explore Our Practice Styles
              </PrimaryButton>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="100">
            <div className="relative">
              <SunriseIllustration variant="dark" className="mx-auto -mb-8 w-80 opacity-85" />
              <div className="overflow-hidden rounded-xl border border-[#4D506D] shadow-lg">
                <ImageWithFallback
                  assetKey="traditional-sunrise"
                  aspectRatio="16 / 10"
                />
              </div>
              <p className="mt-3 text-xs text-[#AAA6C5]">
                Representative sunrise landscape in Tamil Nadu. LEO Yoga presents traditional yoga concepts without claiming institutional lineage or guru endorsements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
