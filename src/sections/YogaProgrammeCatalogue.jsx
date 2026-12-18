import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { YOGA_PROGRAMMES } from '../data/yogaProgrammes';
import { PRACTICE_FAMILIES } from '../data/practiceFamilies';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import CircularPhoto from '../components/CircularPhoto';
import ProgrammeDetailDialog from '../components/ProgrammeDetailDialog';

export default function YogaProgrammeCatalogue({ onSelectProgrammeForConsultation }) {
  const [selectedFamily, setSelectedFamily] = useState('all');
  const [activeProgramme, setActiveProgramme] = useState(null);

  const visibleFamilies =
    selectedFamily === 'all'
      ? PRACTICE_FAMILIES
      : PRACTICE_FAMILIES.filter((f) => f.id === selectedFamily);

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            label="THE PRACTICE COLLECTION"
            title="Discover Your Way to Practise."
            description="Explore twelve illustrative yoga programmes organised into four practice families—from traditional practice styles and beginner orientation to meditation, gentle movement and individual instruction."
          />

          {/* Practice Family Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter programmes by practice family"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFamily === 'all'}
              onClick={() => setSelectedFamily('all')}
              className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedFamily === 'all'
                  ? 'bg-[#292B48] text-[#FAF8F2]'
                  : 'border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#B7654D]'
              }`}
            >
              All 12 Programmes
            </button>
            {PRACTICE_FAMILIES.map((fam) => (
              <button
                key={fam.id}
                type="button"
                role="tab"
                aria-selected={selectedFamily === fam.id}
                onClick={() => setSelectedFamily(fam.id)}
                className={`min-h-[42px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedFamily === fam.id
                    ? 'bg-[#292B48] text-[#FAF8F2]'
                    : 'border border-[#E0DACF] bg-[#FFFFFF] text-[#292B48] hover:border-[#B7654D]'
                }`}
              >
                {fam.title}
              </button>
            ))}
          </div>
        </div>

        {/* Practice Families Directory */}
        <div className="mt-14 space-y-16">
          {visibleFamilies.map((family, famIdx) => {
            const progs = YOGA_PROGRAMMES.filter((p) => p.familyId === family.id);
            const leadProg = progs[0];

            return (
              <div
                key={family.id}
                data-aos="fade-up"
                className={`rounded-2xl border border-[#E0DACF] p-6 sm:p-10 ${family.surfaceClass}`}
              >
                <div className="grid gap-8 lg:grid-cols-12 items-center border-b border-[#E0DACF] pb-8 mb-8">
                  <div className="lg:col-span-7">
                    <p
                      className="editorial-label mb-2"
                      style={{ color: family.accentColor }}
                    >
                      Practice Family 0{famIdx + 1}
                    </p>
                    <h3 className="heading-secondary text-[#292B48]">
                      {family.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#6C6973]">
                      {family.subtitle}
                    </p>
                  </div>
                  {leadProg && (
                    <div className="lg:col-span-5 flex justify-start lg:justify-end">
                      <CircularPhoto
                        assetKey={leadProg.imageKey}
                        sizeClass="h-36 w-36 sm:h-44 sm:w-44"
                        withRings={true}
                      />
                    </div>
                  )}
                </div>

                {/* Editorial 3-Programme Directory */}
                <div className="grid gap-8 lg:grid-cols-3">
                  {progs.map((prog, pIdx) => (
                    <article
                      key={prog.id}
                      className="flex flex-col justify-between border-t border-[#E0DACF] pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:first:border-l-0 lg:pl-6 lg:first:pl-0"
                    >
                      <div>
                        <div className="mb-4 flex items-center justify-between">
                          <span className="font-display text-2xl text-[#91452F]">
                            {prog.number}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#6C6973]">
                            {prog.familyTitle}
                          </span>
                        </div>

                        <div className="mb-5 overflow-hidden rounded-sm border border-[#E0DACF]">
                          <ImageWithFallback
                            assetKey={prog.imageKey}
                            alt={prog.alt}
                            aspectRatio={pIdx === 1 ? '4 / 3' : '16 / 10'}
                          />
                        </div>

                        <h4 className="heading-programme text-[#292B48]">
                          {prog.title}
                        </h4>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#303039]">
                          {prog.shortDescription}
                        </p>

                        <ul className="mt-4 space-y-1.5 p-0 list-none text-xs text-[#6C6973]">
                          {prog.learningFocus.map((focus) => (
                            <li key={focus} className="flex items-center gap-2">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-[#B7654D]"
                                aria-hidden="true"
                              />
                              <span>{focus}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#E0DACF]/70">
                        <button
                          type="button"
                          onClick={() => setActiveProgramme(prog)}
                          className="group inline-flex items-center gap-2 text-sm font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
                        >
                          <span>{prog.ctaLabel}</span>
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProgrammeDetailDialog
        programme={activeProgramme}
        onClose={() => setActiveProgramme(null)}
        onSelectConsultation={(prog) => {
          setActiveProgramme(null);
          onSelectProgrammeForConsultation(prog.title);
        }}
      />
    </section>
  );
}
