import { LEARNING_JOURNEY_STAGES } from '../data/learningJourney';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';

export default function YogaLearningJourney() {
  return (
    <section
      id="learning-journey"
      aria-labelledby="journey-heading"
      className="leo-section bg-[#EEECF6]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          align="center"
          label="THE LEO YOGA LEARNING JOURNEY"
          title="Every Beginning Opens a New Circle."
          description="Seven illustrative stages describing how a prospective learner might explore programmes, confirm details with a real provider and reflect at their own pace."
        />

        {/* Circular / Ringed Editorial Grid on Desktop & Accessible Vertical Sequence on Mobile */}
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 p-0 list-none">
          {LEARNING_JOURNEY_STAGES.map((item, idx) => (
            <li
              key={item.stage}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 65, 260)}
              className="flex flex-col items-center text-center rounded-2xl border border-[#AAA6C5]/40 bg-[#FAF8F2] p-6"
            >
              <CircularPhoto
                assetKey={item.imageKey}
                sizeClass="w-28 h-28"
                withRings={true}
              />
              <span className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#91452F]">
                Stage {item.stage}
              </span>
              <h3 className="mt-1 font-display text-2xl text-[#292B48]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#6C6973]">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
