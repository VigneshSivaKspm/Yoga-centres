import { ShieldCheck } from 'lucide-react';
import {
  PRACTICE_ETIQUETTE,
  ETIQUETTE_MANDATORY_NOTICE,
} from '../data/practiceEtiquette';
import { SectionHeading } from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function PracticeComfortAndEtiquette() {
  return (
    <section
      id="practice-etiquette"
      aria-labelledby="etiquette-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="PRACTICE COMFORT, HYGIENE & ETIQUETTE"
          title="Respect the Practice. Respect the Person."
          description="Twelve foundational studio considerations emphasising personal boundaries, consent, clean props, accessibility awareness and cultural respect."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_ETIQUETTE.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 45, 220)}
              className="flex items-start gap-3.5 rounded-xl border border-[#E0DACF] bg-[#FFFFFF] p-5"
            >
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-[#91452F]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-lg text-[#292B48]">{item.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#6C6973]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <DemoNotice className="mt-8">{ETIQUETTE_MANDATORY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
