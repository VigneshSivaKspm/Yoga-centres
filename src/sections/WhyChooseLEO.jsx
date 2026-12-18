import {
  CONTENT_HIGHLIGHT_COUNTS,
  LEO_DIFFERENTIATORS,
} from '../data/differentiators';
import { SectionHeading } from '../components/SectionHeading';

export default function WhyChooseLEO() {
  return (
    <section
      id="why-leo"
      aria-labelledby="why-leo-heading"
      className="leo-section bg-[#1C2037] text-[#FAF8F2]"
    >
      <div className="leo-container">
        <SectionHeading
          light={true}
          label="WHY CHOOSE LEO YOGA · DEMONSTRATION HIGHLIGHTS"
          title="A Thoughtful Space for Different Yoga Journeys."
          description="Twelve guiding studio principles alongside exact counts of the demonstration content implemented throughout this showcase."
        />

        {/* Demonstration Content Highlights (Exact Implemented Counts) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CONTENT_HIGHLIGHT_COUNTS.map((stat, idx) => (
            <div
              key={stat.label}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 50, 220)}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#4D506D] bg-[#393D5D]/40 p-5 text-center"
            >
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#B7654D] font-display text-3xl text-[#E3AE5D]">
                {stat.figure}
              </span>
              <span className="mt-3 text-xs sm:text-sm font-medium text-[#E4D9C7]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[#AAA6C5]">
          Figures above describe implemented website demonstration content only—never verified business achievements or student counts.
        </p>

        {/* Twelve Differentiators */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEO_DIFFERENTIATORS.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 40, 200)}
              className="rounded-xl border border-[#4D506D] bg-[#292B48]/75 p-5"
            >
              <span className="text-xs font-semibold text-[#E3AE5D]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-1 font-display text-xl text-[#FAF8F2]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[#E4D9C7]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
