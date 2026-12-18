import { PREPARATION_CONSIDERATIONS } from '../data/preparationInformation';
import { REFLECTION_CONSIDERATIONS } from '../data/reflectionInformation';
import { SectionHeading } from '../components/SectionHeading';

export default function PracticePreparationAndReflection() {
  return (
    <section
      id="preparation-reflection"
      aria-labelledby="prep-ref-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="BEFORE & AFTER CLASS"
          title="Prepare Thoughtfully. Practise With Awareness."
          description="Simple educational points to consider before attending a real yoga class and while reflecting afterward—without rigid rules or medical schedules."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div
            data-aos="fade-up"
            className="rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8"
          >
            <p className="editorial-label text-[#91452F] mb-2">
              Eight General Preparation Considerations
            </p>
            <h3 className="heading-secondary text-[#292B48] mb-5">
              Thoughtful Preparation
            </h3>
            <ol className="space-y-3 p-0 list-none">
              {PREPARATION_CONSIDERATIONS.map((item, idx) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 border-b border-[#E0DACF]/70 pb-2.5 last:border-b-0 text-sm text-[#303039]"
                >
                  <span className="font-semibold text-[#91452F]">0{idx + 1}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8"
          >
            <p className="editorial-label text-[#605B83] mb-2">
              Eight General Reflection Considerations
            </p>
            <h3 className="heading-secondary text-[#292B48] mb-5">
              Personal Reflection
            </h3>
            <ol className="space-y-3 p-0 list-none">
              {REFLECTION_CONSIDERATIONS.map((item, idx) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 border-b border-[#E0DACF]/70 pb-2.5 last:border-b-0 text-sm text-[#303039]"
                >
                  <span className="font-semibold text-[#605B83]">0{idx + 1}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
