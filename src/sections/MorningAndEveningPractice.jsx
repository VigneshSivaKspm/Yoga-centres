import { TIME_OF_DAY_PRACTICES } from '../data/timeOfDayPractices';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function MorningAndEveningPractice() {
  return (
    <section
      id="time-of-day"
      aria-labelledby="time-of-day-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="FROM SUNRISE TO STILLNESS"
          title="Different Moments. Different Ways to Practise."
          description="Explore how practice rhythm shifts gently from pale sunrise amber to quiet evening indigo—purely illustrative timing ideas, without claiming one hour is medically superior."
        />

        {/* Horizontal Editorial Sunrise-to-Evening Timeline */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIME_OF_DAY_PRACTICES.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className={`flex flex-col justify-between rounded-2xl border p-5 bg-gradient-to-b ${item.bgClass} ${
                item.dark
                  ? 'border-[#4D506D] text-[#FAF8F2]'
                  : 'border-[#E0DACF] text-[#292B48]'
              }`}
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-black/10">
                  <ImageWithFallback assetKey={item.imageKey} aspectRatio="16 / 10" />
                </div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: item.accent }}
                >
                  {item.moment}
                </p>
                <h3
                  className={`mt-1.5 font-display text-2xl ${
                    item.dark ? 'text-[#FAF8F2]' : 'text-[#292B48]'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    item.dark ? 'text-[#E4D9C7]' : 'text-[#303039]'
                  }`}
                >
                  {item.description}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-current/15 text-[11px] opacity-75">
                Illustrative timing concept
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
