import { INDIVIDUAL_YOGA_PACKAGES } from '../data/individualYogaPackages';
import { formatPrice } from '../utils/formatPrice';
import { SectionHeading } from '../components/SectionHeading';

export default function IndividualYogaPackages() {
  return (
    <section
      id="individual-packages"
      aria-labelledby="ind-pkg-heading"
      className="leo-section bg-[#F0E9DB]/55 border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="INDIVIDUAL YOGA SESSION PACKAGES"
          title="Explore Practice With Individual Attention."
          description="Four illustrative one-to-one instruction packages highlighting session counts and general learning conversations."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDIVIDUAL_YOGA_PACKAGES.map((pkg, idx) => (
            <article
              key={pkg.id}
              data-aos="fade-up"
              data-aos-delay={idx * 65}
              className="flex flex-col justify-between rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6"
            >
              <div>
                <span className="editorial-label text-[#91452F]">
                  {pkg.sessionCount} {pkg.sessionCount === 1 ? 'Session' : 'Sessions'}
                </span>
                <h3 className="mt-2 font-display text-2xl text-[#292B48]">{pkg.title}</h3>
                <p className="mt-3 price-display text-[#91452F]">
                  {formatPrice(pkg.price, pkg.currency)}
                </p>

                <ul className="mt-5 space-y-2 p-0 list-none text-sm text-[#303039]">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#B7654D]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 border-t border-[#E0DACF] pt-3 text-xs text-[#6C6973]">
                {pkg.limitations}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
