import { RETREAT_CONCEPTS, RETREAT_NOTICE } from '../data/retreatConcepts';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function RetreatInspiration() {
  return (
    <section
      id="retreat-inspiration"
      aria-labelledby="retreat-heading"
      className="leo-section bg-[#1C2037] text-[#FAF8F2]"
    >
      <div className="leo-container">
        <SectionHeading
          light={true}
          label="YOGA RETREAT INSPIRATION"
          title="Imagine Learning Beyond the Studio."
          description="Four landscape-inspired retreat themes visualising peaceful outdoor learning—purely conceptual without claimed destinations, itineraries or bookings."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RETREAT_CONCEPTS.map((retreat, idx) => (
            <article
              key={retreat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="rounded-2xl border border-[#4D506D] bg-[#393D5D]/45 p-4"
            >
              <div className="mb-4 overflow-hidden rounded-xl border border-[#4D506D]">
                <ImageWithFallback assetKey={retreat.imageKey} aspectRatio="4 / 3" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E3AE5D]">
                {retreat.subtitle}
              </p>
              <h3 className="mt-1 font-display text-2xl text-[#FAF8F2]">{retreat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E4D9C7]">
                {retreat.description}
              </p>
            </article>
          ))}
        </div>

        <DemoNotice tone="dark" className="mt-8">
          {RETREAT_NOTICE}
        </DemoNotice>
      </div>
    </section>
  );
}
