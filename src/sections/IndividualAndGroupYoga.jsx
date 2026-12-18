import { INSTRUCTION_FORMATS } from '../data/instructionFormats';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function IndividualAndGroupYoga() {
  return (
    <section
      id="individual-yoga"
      aria-labelledby="individual-heading"
      className="leo-section bg-[#E4D9C7]/45 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="INDIVIDUAL & SMALL GROUP YOGA"
          title="Learning Can Take Many Forms."
          description="Explore representative formats ranging from private one-to-one sessions and two-person orientation to focused small-group classes."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUCTION_FORMATS.map((fmt, idx) => (
            <article
              key={fmt.id}
              data-aos="fade-up"
              data-aos-delay={idx * 65}
              className="rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
            >
              <div className="mb-4 overflow-hidden rounded-xl border border-[#E0DACF]">
                <ImageWithFallback assetKey={fmt.imageKey} aspectRatio="4 / 3" />
              </div>
              <span className="text-xs font-semibold text-[#91452F]">0{idx + 1}</span>
              <h3 className="mt-1 font-display text-xl text-[#292B48]">{fmt.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6C6973]">
                {fmt.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
