import { BEGINNER_CONSIDERATIONS, BEGINNER_TAMIL_STATEMENT } from '../data/beginnerYoga';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import PrimaryButton from '../components/PrimaryButton';

export default function BeginnerYoga({ onExploreBeginner }) {
  return (
    <section
      id="beginner-yoga"
      aria-labelledby="beginner-heading"
      className="leo-section bg-[#F3E0D8]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <div className="overflow-hidden rounded-2xl border border-[#D69A85] shadow-sm">
              <ImageWithFallback assetKey="beginner-studio" aspectRatio="3 / 2" />
            </div>
            <div className="mt-6 rounded-xl border border-[#D69A85]/60 bg-[#FAF8F2] p-5">
              <p className="editorial-label text-[#91452F] mb-1">Your First Circle</p>
              <p lang="ta" className="tamil-serif text-base sm:text-lg text-[#292B48]">
                {BEGINNER_TAMIL_STATEMENT}
              </p>
              <p className="mt-1 text-xs text-[#6C6973]">
                “No prior experience or flexibility is required before beginning yoga.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="90">
            <SectionHeading
              label="YOUR FIRST CIRCLE · BEGINNER YOGA"
              title="You Do Not Have to Be Flexible to Begin."
              description="Discover an introductory yoga learning environment where questions, different experience levels and individual preferences are respected."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {BEGINNER_CONSIDERATIONS.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-3.5"
                >
                  <span className="text-xs font-semibold text-[#91452F] mt-0.5">
                    {item.number}
                  </span>
                  <span className="text-sm text-[#303039]">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <PrimaryButton variant="terracotta" onClick={onExploreBeginner}>
                Explore Beginner Yoga Classes
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
