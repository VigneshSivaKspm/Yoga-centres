import { CORE_YOGA_VALUES } from '../data/yogaValues';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import SunriseIllustration from '../components/SunriseIllustration';

export default function YogaPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="leo-section bg-[#E4D9C7]/45 border-b border-[#E0DACF] overflow-hidden"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              label="OUR PHILOSOPHY / PRACTICE WITHOUT COMPARISON"
              title="Yoga Is a Journey, Not a Destination."
            />

            <div className="mt-6 space-y-4 text-base sm:text-[17px] leading-relaxed text-[#303039]">
              <p>
                LEO Yoga represents a contemporary yoga centre inspired by traditional Indian
                yoga, mindful movement, individual awareness and thoughtful learning.
              </p>
              <p>
                Our fictional studio concept brings together different yoga styles, meditation
                experiences, general breath awareness and professional practice guidance within
                a peaceful and inclusive environment.
              </p>
              <p>
                We believe yoga can be explored in different ways. Every individual brings
                their own preferences, experience, circumstances and understanding to the
                practice.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5">
                <p className="editorial-label text-[#91452F] mb-2">Mission</p>
                <p className="text-sm leading-relaxed text-[#303039]">
                  To showcase welcoming yoga learning environments that respect individual
                  preferences, encourage thoughtful practice and recognise the importance of
                  appropriate instruction.
                </p>
              </div>
              <div className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-5">
                <p className="editorial-label text-[#91452F] mb-2">Vision</p>
                <p className="text-sm leading-relaxed text-[#303039]">
                  To represent a contemporary yoga centre where traditional inspiration,
                  accessible learning, mindful movement and respectful community experiences
                  come together.
                </p>
              </div>
            </div>

            <blockquote className="mt-8 border-l-2 border-[#B7654D] pl-5">
              <p className="font-editorial italic text-xl sm:text-2xl text-[#292B48]">
                “Meet yourself where you are.”
              </p>
              <p lang="ta" className="mt-2 tamil-serif text-base text-[#91452F]">
                யோகா என்பது போட்டியல்ல. அது உங்களை அறிந்துகொள்ளும் ஒரு பயணம்.
              </p>
            </blockquote>
          </div>

          <div className="lg:col-span-6 space-y-8" data-aos="fade-up" data-aos-delay="100">
            <div className="relative">
              <SunriseIllustration className="mx-auto -mb-10 w-72 opacity-80" />
              <div className="overflow-hidden rounded-sm border border-[#E0DACF] shadow-sm">
                <ImageWithFallback
                  assetKey="studio-sunrise-hall"
                  aspectRatio="4 / 3"
                />
              </div>
            </div>

            {/* Eight Core Yoga Values */}
            <div className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-6">
              <p className="editorial-label text-[#91452F] mb-4">
                Eight Core Yoga Values
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {CORE_YOGA_VALUES.map((val) => (
                  <div key={val.id} className="border-b border-[#E0DACF]/70 pb-3 last:border-b-0 sm:last:border-b">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-[#B7654D]">{val.number}</span>
                      <h3 className="font-display text-lg text-[#292B48]">{val.title}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#6C6973]">{val.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
