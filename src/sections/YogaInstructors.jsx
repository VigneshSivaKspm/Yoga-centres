import { useState } from 'react';
import {
  FOUNDER_PROFILE,
  INSTRUCTOR_TEAM,
  INSTRUCTORS_MANDATORY_NOTICE,
} from '../data/yogaInstructors';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import CircularPhoto from '../components/CircularPhoto';
import DemoNotice from '../components/DemoNotice';
import InformationDialog from '../components/InformationDialog';

export default function YogaInstructors() {
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <section
      id="instructors"
      aria-labelledby="instructors-heading"
      className="leo-section bg-[#F0E9DB]/65 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE PEOPLE BEHIND THE PRACTICE"
          title="Thoughtful Guidance. Individual Learning."
          description="Meet eight fictional demonstration profiles illustrating approachable instruction, calm communication and inclusive studio orientation."
        />

        {/* Dominant Founder Editorial Feature */}
        <div
          data-aos="fade-up"
          className="mt-10 grid gap-8 lg:grid-cols-12 items-center rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-10"
        >
          <div className="lg:col-span-5 flex justify-center">
            <CircularPhoto
              assetKey={FOUNDER_PROFILE.imageKey}
              alt={FOUNDER_PROFILE.alt}
              sizeClass="w-60 h-60 sm:w-72 sm:h-72"
              withRings={true}
            />
          </div>
          <div className="lg:col-span-7">
            <p className="editorial-label text-[#91452F] mb-1">
              Fictional Founder Profile
            </p>
            <h3 className="heading-secondary text-[#292B48]">
              {FOUNDER_PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#6C6973]">
              {FOUNDER_PROFILE.role}
            </p>
            <blockquote className="mt-5 border-l-2 border-[#B7654D] pl-4 font-editorial italic text-base sm:text-lg leading-relaxed text-[#292B48]">
              “{FOUNDER_PROFILE.message}”
            </blockquote>
            <div className="mt-5 flex flex-wrap gap-2">
              {FOUNDER_PROFILE.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-[#E0DACF] bg-[#F0E9DB]/70 px-3 py-1 text-xs font-medium text-[#292B48]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Seven Supporting Instructor Profiles */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INSTRUCTOR_TEAM.map((inst, idx) => (
            <article
              key={inst.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="flex flex-col justify-between rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-5"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl border border-[#E0DACF]">
                  <ImageWithFallback
                    assetKey={inst.imageKey}
                    alt={inst.alt}
                    aspectRatio="4 / 5"
                  />
                </div>
                <span className="text-xs font-semibold text-[#91452F]">
                  {inst.number} · Fictional Profile
                </span>
                <h3 className="mt-1 font-display text-2xl text-[#292B48]">
                  {inst.name}
                </h3>
                <p className="text-xs font-medium text-[#6C6973]">{inst.role}</p>

                <ul className="mt-3 space-y-1 p-0 list-none text-xs text-[#303039]">
                  {inst.focus.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#B7654D]" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPerson(inst)}
                className="mt-4 pt-3 border-t border-[#E0DACF] text-left text-xs font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
              >
                Read Demonstration Profile →
              </button>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{INSTRUCTORS_MANDATORY_NOTICE}</DemoNotice>
      </div>

      <InformationDialog
        isOpen={Boolean(selectedPerson)}
        onClose={() => setSelectedPerson(null)}
        subtitle={`Fictional Instructor Profile ${selectedPerson?.number || ''}`}
        title={selectedPerson?.name || ''}
      >
        {selectedPerson && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <CircularPhoto
                assetKey={selectedPerson.imageKey}
                alt={selectedPerson.alt}
                sizeClass="w-36 h-36 shrink-0"
              />
              <div>
                <p className="font-semibold text-[#91452F]">{selectedPerson.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#303039]">
                  {selectedPerson.bio}
                </p>
              </div>
            </div>
            <div>
              <p className="editorial-label text-[#91452F] mb-2">Illustrative Focus Areas</p>
              <div className="flex flex-wrap gap-2">
                {selectedPerson.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E0DACF] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#292B48]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <DemoNotice>{INSTRUCTORS_MANDATORY_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
