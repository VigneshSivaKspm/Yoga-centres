import { useState } from 'react';
import {
  MEMBERSHIP_MANDATORY_NOTICE,
  MEMBERSHIP_PLANS,
} from '../data/membershipPlans';
import {
  MEMBERSHIP_LEARNING_INTERESTS,
  MEMBERSHIP_PERIOD_FILTERS,
  MEMBERSHIP_PRICE_RANGES,
  filterMembershipPlans,
} from '../utils/membershipSelectors';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export default function MembershipComparisonSection({ onSelectMembership }) {
  const [period, setPeriod] = useState('Exploring Options');
  const [learningInterest, setLearningInterest] = useState('General Yoga Classes');
  const [priceRange, setPriceRange] = useState('Exploring Options');

  const matched = filterMembershipPlans({ period, learningInterest, priceRange });

  return (
    <section
      id="membership-comparison"
      aria-labelledby="comparison-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="FIND YOUR CIRCLE · TRANSPARENT COMPARISON"
          title="Compare Learning Experiences, Not Just Prices."
          description="Filter sample plans by access period, learning focus or illustrative price category. Meditation and breath awareness classes count toward standard attendance allowances where included."
        />

        {/* Interactive Comparison Controls */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3 rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/55 p-5">
          <div>
            <label
              htmlFor="mc-period"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48] mb-1.5"
            >
              Membership Period
            </label>
            <select
              id="mc-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full min-h-[44px] rounded-[8px] border border-[#E0DACF] bg-[#FFFFFF] px-3 py-2 text-sm text-[#303039]"
            >
              {MEMBERSHIP_PERIOD_FILTERS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="mc-interest"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48] mb-1.5"
            >
              Learning Interest
            </label>
            <select
              id="mc-interest"
              value={learningInterest}
              onChange={(e) => setLearningInterest(e.target.value)}
              className="w-full min-h-[44px] rounded-[8px] border border-[#E0DACF] bg-[#FFFFFF] px-3 py-2 text-sm text-[#303039]"
            >
              {MEMBERSHIP_LEARNING_INTERESTS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="mc-price"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292B48] mb-1.5"
            >
              Illustrative Price Range
            </label>
            <select
              id="mc-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full min-h-[44px] rounded-[8px] border border-[#E0DACF] bg-[#FFFFFF] px-3 py-2 text-sm text-[#303039]"
            >
              {MEMBERSHIP_PRICE_RANGES.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Matching Preview Output */}
        <div aria-live="polite" className="mt-6">
          {matched.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {matched.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E0DACF] bg-[#FFFFFF] p-5"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl text-[#292B48]">{plan.title}</h3>
                      <span className="font-semibold text-[#91452F]">
                        {formatPrice(plan.price, plan.currency)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6C6973]">
                      {plan.accessPeriodLabel} · {plan.standardClassAllowance} class allowance
                    </p>
                    <p className="mt-3 text-xs text-[#303039]">{plan.exclusions}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#E0DACF]">
                    <button
                      type="button"
                      onClick={() => onSelectMembership(plan)}
                      className="text-xs font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
                    >
                      Preview in Consultation →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-[#E0DACF] bg-[#FFFFFF] p-6 text-center">
              <p className="text-sm text-[#303039]">
                No canonical sample plan matches all three filters simultaneously. Reset filters to view all six plans.
              </p>
              <div className="mt-4">
                <PrimaryButton
                  variant="secondary"
                  showArrow={false}
                  onClick={() => {
                    setPeriod('Exploring Options');
                    setLearningInterest('General Yoga Classes');
                    setPriceRange('Exploring Options');
                  }}
                >
                  Reset Comparison Filters
                </PrimaryButton>
              </div>
            </div>
          )}
        </div>

        {/* Full Canonical Comparison Table (scrollable container prevents page overflow) */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E0DACF] bg-[#FFFFFF]">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E0DACF] bg-[#F0E9DB]/75">
                <th className="p-4 font-semibold text-[#292B48]">Feature</th>
                {MEMBERSHIP_PLANS.map((plan) => (
                  <th key={plan.id} className="p-4 font-display text-base text-[#292B48]">
                    {plan.shortTitle}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0DACF]">
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Sample Fee</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 font-semibold text-[#91452F]">
                    {formatPrice(p.price, p.currency)}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Access Period</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.accessPeriodLabel}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Standard Class Count</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.standardClassAllowance}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Group Yoga Concept</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.groupYogaIncluded ? 'Included' : 'Not specified'}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Meditation Eligibility</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.meditationEligibility}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Breath Awareness Eligibility</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.breathAwarenessEligibility}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Individual Instruction Sessions</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.individualSessionCount}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">Workshop Participation Concepts</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.workshopParticipationCount}</td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-3.5 font-medium text-[#292B48]">General Consultation Information</th>
                {MEMBERSHIP_PLANS.map((p) => (
                  <td key={p.id} className="p-3.5 text-[#303039]">{p.consultationInfo}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <DemoNotice className="mt-6">{MEMBERSHIP_MANDATORY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
