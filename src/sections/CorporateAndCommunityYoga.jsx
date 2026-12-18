import { COMMUNITY_YOGA_CONCEPTS } from '../data/communityYoga';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function CorporateAndCommunityYoga() {
  return (
    <section
      id="community-yoga"
      aria-labelledby="community-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="CORPORATE & COMMUNITY YOGA CONCEPTS"
          title="Bring Mindful Movement Into Shared Spaces."
          description="Four illustrative outreach concepts designed around workplaces, colleges, neighbourhood practice circles and weekend family learning."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_YOGA_CONCEPTS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 65}
              className="rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
            >
              <div className="mb-4 overflow-hidden rounded-xl border border-[#E0DACF]">
                <ImageWithFallback assetKey={item.imageKey} aspectRatio="16 / 10" />
              </div>
              <h3 className="font-display text-xl text-[#292B48]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6C6973]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
