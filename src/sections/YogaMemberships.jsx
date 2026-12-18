import { CheckCircle2 } from 'lucide-react';
import {
  MEMBERSHIP_MANDATORY_NOTICE,
  MEMBERSHIP_PLANS,
} from '../data/membershipPlans';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';
import CircularPhoto from '../components/CircularPhoto';
import PrimaryButton from '../components/PrimaryButton';
import DemoNotice from '../components/DemoNotice';

export default function YogaMemberships({ onSelectMembership }) {
  const featuredPlan = MEMBERSHIP_PLANS.find((p) => p.isSignatureFeatured);
  const otherPlans = MEMBERSHIP_PLANS.filter((p) => !p.isSignatureFeatured);

  return (
    <section
      id="memberships"
      aria-labelledby="memberships-heading"
      className="leo-section bg-[#F0E9DB] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="YOUR PLACE IN THE CIRCLE · ILLUSTRATIVE MEMBERSHIPS"
          title="Choose Your Way to Practise."
          description="Explore thoughtfully presented fictional yoga membership options, from single introductory classes to twelve-month learning journeys."
        />

        {/* Large Circular Signature Plan Composition (The Living Circle — Plan 05) */}
        {featuredPlan && (
          <div
            data-aos="fade-up"
            className="mt-10 grid gap-8 lg:grid-cols-12 items-center rounded-2xl border border-[#B7654D]/45 bg-[#FAF8F2] p-6 sm:p-10 shadow-xs"
          >
            <div className="lg:col-span-5 flex flex-col items-center">
              <CircularPhoto
                assetKey={featuredPlan.imageKey}
                sizeClass="w-60 h-60 sm:w-72 sm:h-72"
                withRings={true}
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="editorial-label text-[#91452F] m-0">
                  {featuredPlan.number} · Signature Annual Concept
                </span>
                <span className="rounded-full bg-[#EEECF6] px-3 py-1 text-xs font-medium text-[#292B48]">
                  {featuredPlan.accessPeriodLabel} · Up to {featuredPlan.standardClassAllowance} classes
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E0DACF] pb-4">
                <h3 className="heading-secondary text-[#292B48]">
                  {featuredPlan.title}
                </h3>
                <p className="price-display text-[#91452F]">
                  {formatPrice(featuredPlan.price, featuredPlan.currency)}
                </p>
              </div>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 p-0 list-none text-sm text-[#303039]">
                {featuredPlan.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#91452F]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-xs text-[#6C6973]">{featuredPlan.exclusions}</p>

              <div className="mt-6">
                <PrimaryButton
                  variant="primary"
                  onClick={() => onSelectMembership(featuredPlan)}
                >
                  {featuredPlan.ctaLabel}
                </PrimaryButton>
              </div>
            </div>
          </div>
        )}

        {/* Supporting Editorial Membership Rows */}
        <div className="mt-8 space-y-5">
          {otherPlans.map((plan, idx) => (
            <article
              key={plan.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 55, 220)}
              className="grid gap-6 lg:grid-cols-12 items-center rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 transition-colors hover:border-[#B7654D]"
            >
              <div className="lg:col-span-4">
                <p className="editorial-label text-[#91452F] mb-1">
                  {plan.number} · {plan.accessPeriodLabel}
                </p>
                <h3 className="heading-programme text-[#292B48]">{plan.title}</h3>
                <p className="mt-2 price-display text-[#292B48]">
                  {formatPrice(plan.price, plan.currency)}
                </p>
                <p className="mt-1 text-xs font-medium text-[#6C6973]">
                  Illustrative allowance: {plan.standardClassAllowance}{' '}
                  {plan.standardClassAllowance === 1 ? 'class' : 'classes'}
                </p>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-1.5 p-0 list-none text-sm text-[#303039]">
                  {plan.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B7654D]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-[#6C6973]">{plan.exclusions}</p>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <PrimaryButton
                  variant={plan.id === 'complete-journey' ? 'terracotta' : 'secondary'}
                  onClick={() => onSelectMembership(plan)}
                >
                  {plan.ctaLabel}
                </PrimaryButton>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice className="mt-8">{MEMBERSHIP_MANDATORY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
