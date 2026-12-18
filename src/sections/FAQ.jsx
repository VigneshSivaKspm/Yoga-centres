import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start lg:sticky lg:top-28" data-aos="fade-up">
            <SectionHeading
              label="FREQUENTLY ASKED QUESTIONS"
              title="A Little More Understanding Before You Begin."
              description="Clear answers about LEO Yoga's illustrative styles, beginner flexibility, fictional pricing and demonstration scope."
            />
            <div className="mt-8">
              <CircularPhoto
                assetKey="studio-sunrise-hall"
                sizeClass="w-56 h-56 sm:w-72 sm:h-72"
                withRings={true}
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E0DACF] rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] px-5 sm:px-8">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const btnId = `${faq.id}-btn`;
              return (
                <div key={faq.id} className="py-5">
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex w-full min-h-[44px] items-center justify-between gap-4 text-left font-display text-xl text-[#292B48] hover:text-[#91452F] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E0DACF] text-[#292B48]"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.6} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.6} />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="pt-3 pr-8 text-sm sm:text-base leading-relaxed text-[#6C6973]"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
