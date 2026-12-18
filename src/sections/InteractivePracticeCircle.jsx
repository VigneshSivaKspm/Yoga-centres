import { RotateCcw, Sparkles } from 'lucide-react';
import {
  PRACTICE_CIRCLE_OPTIONS,
  PRACTICE_CIRCLE_NOTICE,
} from '../data/practiceCircleOptions';
import { matchPracticeCircleProgrammes } from '../utils/programmeSelectors';
import { formatDuration } from '../utils/formatDuration';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export default function InteractivePracticeCircle({
  preferences,
  onChangePreferences,
  onReset,
  onTransferToConsultation,
}) {
  const { programmes, classes, memberships } = matchPracticeCircleProgrammes(preferences);
  const featured = programmes[0] || null;
  const featuredClass = classes[0] || null;

  const updateField = (field, value) => {
    onChangePreferences((prev) => ({ ...prev, [field]: value }));
  };

  const renderGroup = (label, field, options) => (
    <div className="space-y-2">
      <label
        htmlFor={`pc-${field}`}
        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48]"
      >
        {label}
      </label>
      <select
        id={`pc-${field}`}
        value={preferences[field]}
        onChange={(e) => updateField(field, e.target.value)}
        className="w-full min-h-[44px] rounded-[8px] border border-[#E0DACF] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#303039] focus:border-[#91452F] focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <section
      id="practice-circle"
      aria-labelledby="practice-circle-heading"
      className="leo-section bg-[#F0E9DB]/65 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE LEO PRACTICE CIRCLE · FIND YOUR OWN BEGINNING"
          title="Explore a Practice That Reflects Your Interests."
          description="Discover predefined yoga programme concepts according to your preferred practice style, learning environment and general browsing interests."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Panel — Practice Moodboard */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8 shadow-xs"
          >
            {featured ? (
              <div>
                <div className="flex flex-col items-center text-center">
                  <CircularPhoto
                    assetKey={featured.imageKey}
                    alt={featured.alt}
                    sizeClass="w-56 h-56 sm:w-64 sm:h-64"
                    withRings={true}
                  />
                  <p className="editorial-label text-[#91452F] mt-6 mb-1">
                    {featured.familyTitle}
                  </p>
                  <h3 className="heading-programme text-[#292B48]">
                    {featured.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#303039]">
                    {featured.shortDescription}
                  </p>
                </div>

                {/* Supporting Palette & Canonical Details */}
                <div className="mt-6 space-y-3 border-t border-[#E0DACF] pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6C6973]">Practice Palette</span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-4 w-4 rounded-full bg-[#292B48]" />
                      <span className="h-4 w-4 rounded-full bg-[#B7654D]" />
                      <span className="h-4 w-4 rounded-full bg-[#E3AE5D]" />
                      <span className="h-4 w-4 rounded-full bg-[#AAA6C5]" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#6C6973]">Relevant Class Format</span>
                    <span className="font-medium text-[#292B48] text-right">
                      {featuredClass ? featuredClass.title : preferences.learningFormat}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#6C6973]">Illustrative Duration</span>
                    <span className="font-medium text-[#292B48]">
                      {featuredClass
                        ? formatDuration(featuredClass.durationMinutes)
                        : preferences.duration}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[#6C6973]">Instructor Role</span>
                    <span className="font-medium text-[#292B48] text-right max-w-[60%]">
                      {featuredClass
                        ? featuredClass.instructorRole
                        : 'LEO Yoga Demonstration Faculty'}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[#6C6973]">Sample Memberships</span>
                    <span className="font-medium text-[#91452F] text-right">
                      {memberships.length > 0
                        ? `From ${formatPrice(memberships[0].price)}`
                        : 'See Membership Plans'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center">
                <Sparkles className="mx-auto h-8 w-8 text-[#B7654D] mb-3" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="heading-supporting text-[#292B48]">
                  No Exact Match for This Combination
                </h3>
                <p className="mt-2 text-sm text-[#6C6973]">
                  None of our predefined demonstration programmes match all selected filters simultaneously. Try broadening duration or environment preferences, or reset your circle.
                </p>
                <div className="mt-5">
                  <PrimaryButton variant="secondary" showArrow={false} onClick={onReset}>
                    Reset My Circle
                  </PrimaryButton>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel — Static Preference Controls & Summary */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="lg:col-span-7 rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {renderGroup(
                'Step 01 — Practice Interest',
                'practiceInterest',
                PRACTICE_CIRCLE_OPTIONS.practiceInterests
              )}
              {renderGroup(
                'Step 02 — Illustrative Experience Level',
                'experienceLevel',
                PRACTICE_CIRCLE_OPTIONS.experienceLevels
              )}
              {renderGroup(
                'Step 03 — Preferred Learning Format',
                'learningFormat',
                PRACTICE_CIRCLE_OPTIONS.learningFormats
              )}
              {renderGroup(
                'Step 04 — Illustrative Duration Preference',
                'duration',
                PRACTICE_CIRCLE_OPTIONS.durations
              )}
              {renderGroup(
                'Step 05 — Preferred Practice Environment',
                'environment',
                PRACTICE_CIRCLE_OPTIONS.environments
              )}
              {renderGroup(
                'Step 06 — General Learning Interest',
                'learningInterest',
                PRACTICE_CIRCLE_OPTIONS.learningInterests
              )}
              <div className="sm:col-span-2">
                {renderGroup(
                  'Step 07 — Illustrative Time Preference',
                  'timePreference',
                  PRACTICE_CIRCLE_OPTIONS.timePreferences
                )}
              </div>
            </div>

            {/* Readable Practice Circle Summary */}
            <div
              aria-live="polite"
              className="mt-7 rounded-xl border border-[#E0DACF] bg-[#F0E9DB]/55 p-5"
            >
              <p className="editorial-label text-[#91452F] mb-2">
                Practice Circle Summary ({programmes.length} matching{' '}
                {programmes.length === 1 ? 'programme' : 'programmes'})
              </p>
              <p className="text-sm text-[#303039]">
                Exploring <strong>{preferences.practiceInterest}</strong> at a{' '}
                <strong>{preferences.experienceLevel}</strong> level via{' '}
                <strong>{preferences.learningFormat}</strong> ({preferences.duration},{' '}
                {preferences.timePreference}) in{' '}
                <strong>{preferences.environment}</strong>, focusing on{' '}
                <strong>{preferences.learningInterest}</strong>.
              </p>

              {programmes.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {programmes.slice(0, 5).map((p) => (
                    <span
                      key={p.id}
                      className="rounded-full border border-[#E0DACF] bg-[#FAF8F2] px-3 py-1 text-xs font-medium text-[#292B48]"
                    >
                      {p.title}
                    </span>
                  ))}
                  {programmes.length > 5 && (
                    <span className="text-xs text-[#6C6973] self-center">
                      +{programmes.length - 5} more
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <PrimaryButton href="#programmes" variant="primary">
                Explore My Practice
              </PrimaryButton>
              <PrimaryButton
                variant="terracotta"
                onClick={() => onTransferToConsultation(preferences, featured?.title)}
              >
                Explore Yoga Consultation
              </PrimaryButton>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-[54px] items-center gap-2 rounded-[40px] border border-[#E0DACF] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#292B48] hover:border-[#292B48] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>Reset My Circle</span>
              </button>
            </div>

            <DemoNotice className="mt-6">{PRACTICE_CIRCLE_NOTICE}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
