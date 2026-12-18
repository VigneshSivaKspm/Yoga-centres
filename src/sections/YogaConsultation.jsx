import { useState } from 'react';
import { RotateCcw, Lock } from 'lucide-react';
import {
  CONSULTATION_OPTIONS,
  CONSULTATION_SUBMIT_MESSAGE,
  CONSULTATION_TOP_NOTICE,
} from '../data/consultationOptions';
import { MEMBERSHIP_PLANS } from '../data/membershipPlans';
import { INDIVIDUAL_YOGA_PACKAGES } from '../data/individualYogaPackages';
import { WORKSHOPS } from '../data/workshops';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export default function YogaConsultation({
  state,
  onChangeState,
  onReset,
}) {
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const update = (field, value) => {
    setPreviewSubmitted(false);
    onChangeState((prev) => ({ ...prev, [field]: value }));
  };

  // Filter memberships matching duration
  const filteredMemberships =
    state.membershipDuration === 'Exploring Options'
      ? MEMBERSHIP_PLANS
      : MEMBERSHIP_PLANS.filter(
          (m) => m.durationFilterKey === state.membershipDuration
        );

  const selectedWorkshopObj = WORKSHOPS.find(
    (w) => w.title === state.workshopInterest
  );

  const showMeditationBox =
    state.practiceInterest === 'Meditation' ||
    (state.meditationInterest !== 'Not Applicable' &&
      state.meditationInterest !== 'Exploring Options');

  const showBreathBox =
    state.practiceInterest === 'Breath Awareness' ||
    (state.breathInterest !== 'Not Applicable' &&
      state.breathInterest !== 'Exploring Options');

  const showBeginnerBox =
    state.practiceInterest === 'Beginner Yoga' ||
    state.experienceLevel === 'First-Time Yoga Explorer' ||
    state.experienceLevel === 'Beginner';

  const showSupportedBox =
    state.practiceInterest === 'Supported Movement' ||
    state.practiceInterest === 'Gentle Practice' ||
    state.environment === 'Supported Practice Space';

  const showIndividualBox =
    state.practiceInterest === 'Individual Instruction' ||
    state.learningFormat === 'Individual Yoga';

  const renderSelect = (label, field, options) => (
    <div>
      <label
        htmlFor={`cons-${field}`}
        className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#292B48] mb-1.5"
      >
        {label}
      </label>
      <select
        id={`cons-${field}`}
        value={state[field]}
        onChange={(e) => update(field, e.target.value)}
        className="w-full min-h-[44px] rounded-[8px] border border-[#E0DACF] bg-[#FFFFFF] px-3 py-2 text-sm text-[#303039] focus:border-[#91452F] focus:outline-none"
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
      id="consultation"
      aria-labelledby="consultation-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="YOUR FIRST STEP INTO THE CIRCLE — DEMO"
          title="Discover Where Your Practice Could Begin."
          description="Explore how a professional yoga centre website might present yoga interests, preferred learning formats and illustrative membership information."
        />

        <DemoNotice tone="lavender" className="mt-6">
          <strong>Mandatory Notice:</strong> {CONSULTATION_TOP_NOTICE}
        </DemoNotice>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Panel — Moodboard */}
          <div
            data-aos="fade-up"
            className="lg:col-span-4 rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/60 p-6 sm:p-8"
          >
            <div className="flex justify-center">
              <CircularPhoto
                assetKey="meditation-hall"
                sizeClass="w-52 h-52 sm:w-60 sm:h-60"
                withRings={true}
              />
            </div>

            <ol className="mt-8 space-y-4 p-0 list-none border-t border-[#E0DACF] pt-6">
              <li>
                <span className="block text-xs font-semibold uppercase tracking-widest text-[#91452F]">
                  01 — Discover Your Interests
                </span>
                <span className="text-sm text-[#303039]">
                  Select practice formats and educational themes for preview.
                </span>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase tracking-widest text-[#91452F]">
                  02 — Explore Learning Experiences
                </span>
                <span className="text-sm text-[#303039]">
                  View conditional studio programme and package notes.
                </span>
              </li>
              <li>
                <span className="block text-xs font-semibold uppercase tracking-widest text-[#91452F]">
                  03 — Preview Your Consultation
                </span>
                <span className="text-sm text-[#303039]">
                  Zero personal or health data is collected or stored.
                </span>
              </li>
            </ol>
          </div>

          {/* Right Panel — Interactive Demonstration Form */}
          <div
            data-aos="fade-up"
            data-aos-delay="90"
            className="lg:col-span-8 rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <h3 className="heading-secondary text-[#292B48] border-b border-[#E0DACF] pb-4 mb-6">
              Yoga Programme Consultation — Demo
            </h3>

            {/* Non-editable Personal Identity Placeholders (Strict Data Protection) */}
            <div className="mb-6 rounded-xl border border-[#E0DACF] bg-[#F0E9DB]/50 p-4">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#91452F]">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>Personal Fields Disabled in Demonstration Mode</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="cons-name" className="block text-xs font-medium text-[#6C6973] mb-1">
                    Full Name (Disabled)
                  </label>
                  <input
                    id="cons-name"
                    type="text"
                    disabled
                    value="Demonstration Preview Only"
                    readOnly
                    className="w-full min-h-[42px] rounded-[8px] border border-[#E0DACF] bg-[#FAF8F2] px-3 text-xs text-[#6C6973] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="cons-phone" className="block text-xs font-medium text-[#6C6973] mb-1">
                    Mobile Number (Disabled)
                  </label>
                  <input
                    id="cons-phone"
                    type="text"
                    disabled
                    value="+91 XXXXX XXXXX"
                    readOnly
                    className="w-full min-h-[42px] rounded-[8px] border border-[#E0DACF] bg-[#FAF8F2] px-3 text-xs text-[#6C6973] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="cons-email" className="block text-xs font-medium text-[#6C6973] mb-1">
                    Email Address (Disabled)
                  </label>
                  <input
                    id="cons-email"
                    type="text"
                    disabled
                    value="hello@leoyoga.example"
                    readOnly
                    className="w-full min-h-[42px] rounded-[8px] border border-[#E0DACF] bg-[#FAF8F2] px-3 text-xs text-[#6C6973] cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Interactive Non-Personal Preference Fields */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPreviewSubmitted(true);
              }}
              className="space-y-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {renderSelect('Yoga Practice Interest', 'practiceInterest', CONSULTATION_OPTIONS.practiceInterests)}
                {renderSelect('Illustrative Experience Level', 'experienceLevel', CONSULTATION_OPTIONS.experienceLevels)}
                {renderSelect('Preferred Yoga Programme', 'preferredProgramme', CONSULTATION_OPTIONS.programmes)}
                {renderSelect('Preferred Learning Format', 'learningFormat', CONSULTATION_OPTIONS.learningFormats)}
                {renderSelect('Preferred Class Category', 'classCategory', CONSULTATION_OPTIONS.classCategories)}
                {renderSelect('Meditation Interest', 'meditationInterest', CONSULTATION_OPTIONS.meditationInterests)}
                {renderSelect('Breath Awareness Interest', 'breathInterest', CONSULTATION_OPTIONS.breathInterests)}
                {renderSelect('Yoga Philosophy Interest', 'philosophyInterest', CONSULTATION_OPTIONS.philosophyInterests)}
                {renderSelect('Illustrative Duration Preference', 'duration', CONSULTATION_OPTIONS.durations)}
                {renderSelect('Illustrative Time Preference', 'timePreference', CONSULTATION_OPTIONS.timePreferences)}
                {renderSelect('Preferred Practice Environment', 'environment', CONSULTATION_OPTIONS.environments)}
                {renderSelect('Membership Duration', 'membershipDuration', CONSULTATION_OPTIONS.membershipDurations)}
                {renderSelect(
                  'Membership Plan',
                  'membershipPlan',
                  filteredMemberships.map((m) => m.title)
                )}
                {renderSelect('Workshop Interest', 'workshopInterest', CONSULTATION_OPTIONS.workshops)}
                {renderSelect('Illustrative Price Scenario', 'priceScenario', CONSULTATION_OPTIONS.priceScenarios)}
                {renderSelect('Studio Visit Interest', 'studioVisitInterest', CONSULTATION_OPTIONS.studioVisitInterests)}
              </div>

              {/* Non-editable Additional Information */}
              <div>
                <label htmlFor="cons-notes" className="block text-xs font-medium text-[#6C6973] mb-1">
                  Additional Information (Non-Editable Demonstration Notice)
                </label>
                <textarea
                  id="cons-notes"
                  rows={2}
                  disabled
                  readOnly
                  value="Personal notes, health history and medical details are not collected in this demonstration."
                  className="w-full rounded-[8px] border border-[#E0DACF] bg-[#FAF8F2] p-3 text-xs text-[#6C6973] cursor-not-allowed"
                />
              </div>

              {/* Conditional Educational Previews */}
              <div className="space-y-3" aria-live="polite">
                {showBeginnerBox && (
                  <div className="rounded-xl border border-[#D69A85] bg-[#F3E0D8]/50 p-3.5 text-xs text-[#303039]">
                    <strong>Beginner Yoga Reference:</strong> Introductory classes focus on mat orientation, blocks, terminology and zero prior flexibility expectations.
                  </div>
                )}
                {showSupportedBox && (
                  <div className="rounded-xl border border-[#838C70]/40 bg-[#E8ECDF]/60 p-3.5 text-xs text-[#303039]">
                    <strong>Supported & Gentle Reference:</strong> Chair Yoga and Gentle Restorative concepts utilise bolsters, blankets and sturdy chairs for comfort.
                  </div>
                )}
                {showMeditationBox && (
                  <div className="rounded-xl border border-[#AAA6C5] bg-[#EEECF6] p-3.5 text-xs text-[#303039]">
                    <strong>Meditation Concept:</strong> Explores seated reflection, natural breath attention and quiet group silence; individual experiences vary.
                  </div>
                )}
                {showBreathBox && (
                  <div className="rounded-xl border border-[#45687D]/35 bg-[#DCE8EF]/65 p-3.5 text-xs text-[#303039]">
                    <strong>Breath Awareness Education:</strong> Introduces natural breath awareness and classical pranayama terminology under qualified instruction.
                  </div>
                )}
                {showIndividualBox && (
                  <div className="rounded-xl border border-[#E0DACF] bg-[#F0E9DB]/70 p-3.5 text-xs text-[#303039]">
                    <strong>Individual Session Packages:</strong>{' '}
                    {INDIVIDUAL_YOGA_PACKAGES.map(
                      (p) => `${p.title} (${formatPrice(p.price)})`
                    ).join(' · ')}
                  </div>
                )}
                {selectedWorkshopObj && (
                  <div className="rounded-xl border border-[#E0DACF] bg-[#FAF8F2] p-3.5 text-xs text-[#303039]">
                    <strong>Selected Workshop Concept:</strong> {selectedWorkshopObj.title} —{' '}
                    {selectedWorkshopObj.durationMinutes} min ·{' '}
                    {formatPrice(selectedWorkshopObj.fee, selectedWorkshopObj.currency)} (Fictional fee).
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <PrimaryButton type="submit" variant="primary">
                  Preview My Yoga Consultation
                </PrimaryButton>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSubmitted(false);
                    onReset();
                  }}
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-[40px] border border-[#E0DACF] bg-[#FAF8F2] px-5 py-3 text-sm font-medium text-[#292B48] hover:border-[#292B48] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Reset Preferences</span>
                </button>
              </div>

              {previewSubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border-2 border-[#91452F] bg-[#F3E0D8]/60 p-5 text-sm leading-relaxed text-[#292B48]"
                >
                  <p className="editorial-label text-[#91452F] mb-1">
                    Demonstration Preview Notice
                  </p>
                  <p className="m-0 font-medium">{CONSULTATION_SUBMIT_MESSAGE}</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
