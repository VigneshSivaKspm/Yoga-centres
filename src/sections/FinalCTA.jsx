import { BRAND } from '../config/brand';
import PrimaryButton from '../components/PrimaryButton';
import ImageWithFallback from '../components/ImageWithFallback';
import SunriseIllustration from '../components/SunriseIllustration';

export default function FinalCTA() {
  return (
    <section
      id="closing-campaign"
      aria-labelledby="closing-heading"
      className="leo-section relative overflow-hidden bg-[#F3E0D8]/50 border-b border-[#E0DACF]"
    >
      <div className="leo-container relative">
        <div className="relative overflow-hidden rounded-3xl border border-[#E0DACF] bg-[#FAF8F2] p-8 sm:p-12 lg:p-16">
          <SunriseIllustration className="mx-auto mb-4 w-80 opacity-85" />

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7" data-aos="fade-up">
              <p className="editorial-label text-[#91452F] mb-3">
                {BRAND.businessName} · {BRAND.creativeConcept}
              </p>
              <h2 id="closing-heading" className="heading-section text-[#292B48]">
                <span className="block">Begin Where You Are.</span>
                <span className="block">Discover What</span>
                <span className="block text-[#91452F]">Practice Means to You.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#303039]">
                Explore traditional yoga, mindful movement, meditation and thoughtful learning
                within a welcoming demonstration of contemporary yoga practice.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PrimaryButton href="#consultation" variant="terracotta">
                  Find Your Practice
                </PrimaryButton>
                <PrimaryButton href="#timetable" variant="secondary">
                  Explore Our Classes
                </PrimaryButton>
              </div>

              <div className="mt-8 border-t border-[#E0DACF] pt-5 space-y-1.5">
                <p className="font-editorial italic text-lg text-[#292B48]">
                  “{BRAND.tagline}”
                </p>
                <p lang="ta" className="tamil-serif text-base text-[#91452F]">
                  உங்களுக்கான பயணம், உங்களிடமிருந்தே தொடங்குகிறது.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="100">
              <div className="overflow-hidden rounded-2xl border border-[#E0DACF]">
                <ImageWithFallback assetKey="traditional-sunrise" aspectRatio="4 / 3" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
