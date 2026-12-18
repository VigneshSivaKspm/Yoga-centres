import { GROUP_CLASS_PASSES } from '../data/groupClassPasses';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';

export default function GroupClassPasses() {
  return (
    <section
      id="group-passes"
      aria-labelledby="passes-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="GROUP CLASS PASS CONCEPTS"
          title="Explore Flexible Ways to Discover Yoga."
          description="Compact multi-class display concepts presenting transparent fictional fees alongside clear attendance allowances."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {GROUP_CLASS_PASSES.map((pass, idx) => (
            <article
              key={pass.id}
              data-aos="fade-up"
              data-aos-delay={idx * 75}
              className="flex flex-col items-center text-center rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-7"
            >
              <CircularPhoto
                assetKey={pass.imageKey}
                sizeClass="w-40 h-40"
                withRings={true}
              />
              <span className="editorial-label text-[#91452F] mt-6 mb-1">
                {pass.classCount} Classes
              </span>
              <h3 className="font-display text-2xl text-[#292B48]">{pass.title}</h3>
              <p className="mt-2 price-display text-[#292B48]">
                {formatPrice(pass.price, pass.currency)}
              </p>
              <p className="mt-2 text-sm text-[#303039]">{pass.description}</p>
              <p className="mt-4 border-t border-[#E0DACF] pt-3 text-xs text-[#6C6973]">
                {pass.disclaimer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
