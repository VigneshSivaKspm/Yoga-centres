import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRAND } from '../config/brand';
import { SectionHeading } from '../components/SectionHeading';
import BrandLogo from '../components/BrandLogo';
import PrimaryButton from '../components/PrimaryButton';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="leo-section bg-[#FAF8F2]"
    >
      <div className="leo-container">
        <SectionHeading
          label="YOUR NEXT BEGINNING"
          title="Your Place in the Circle Begins With a Conversation."
          description="Illustrative studio contact details and sample opening hours created for this Coimbatore, Tamil Nadu demonstration."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Panel */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-6 sm:p-8 space-y-6"
          >
            <BrandLogo size="tablet" showSubtitle={true} />

            <div className="space-y-4 border-t border-[#E0DACF] pt-5 text-sm text-[#303039]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#91452F]" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#292B48]">{BRAND.businessName}</p>
                  <p>{BRAND.location.display}</p>
                  <p className="text-xs text-[#6C6973]">{BRAND.location.addressNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#91452F]" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#292B48]">Telephone (Placeholder)</p>
                  <p>{BRAND.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#91452F]" strokeWidth={1.6} aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#292B48]">Enquiry Desks (Non-functional Demo)</p>
                  <p className="text-xs">General: {BRAND.contact.generalEmail}</p>
                  <p className="text-xs">Classes: {BRAND.contact.classesEmail}</p>
                  <p className="text-xs">Memberships: {BRAND.contact.membershipsEmail}</p>
                  <p className="text-xs">Workshops: {BRAND.contact.workshopsEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#91452F]" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#292B48]">Illustrative Studio Hours</p>
                  <p className="text-xs">{BRAND.hours.weekdays}</p>
                  <p className="text-xs">{BRAND.hours.sunday}</p>
                  <p className="mt-1 text-[11px] text-[#6C6973]">{BRAND.hours.note}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E0DACF] pt-5">
              <PrimaryButton href="#consultation" variant="primary" className="w-full">
                Open Consultation Preview
              </PrimaryButton>
            </div>

            <div className="border-t border-[#E0DACF] pt-4">
              <p className="editorial-label text-[#91452F] mb-2">
                Social Channels (Demonstration Placeholders)
              </p>
              <ul className="flex flex-wrap gap-2 p-0 list-none text-xs">
                {BRAND.socialPlaceholders.map((soc) => (
                  <li
                    key={soc.name}
                    className="rounded-full border border-[#E0DACF] bg-[#FAF8F2] px-3 py-1 text-[#292B48]"
                  >
                    {soc.name}
                  </li>
                ))}
              </ul>
            </div>

            <DemoNotice>
              Placeholder studio contact details only. No live phone, email or Google Maps tracking services are connected.
            </DemoNotice>
          </div>

          {/* Right Panel — Entrance, Reception & Conceptual Location Illustration */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-up" data-aos-delay="90">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#E0DACF]">
                <ImageWithFallback assetKey="studio-entrance" aspectRatio="4 / 5" />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#E0DACF]">
                <ImageWithFallback assetKey="studio-welcome-lounge" aspectRatio="4 / 5" />
              </div>
            </div>

            {/* Conceptual Coimbatore Location Artwork */}
            <div className="rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/60 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="editorial-label text-[#91452F] mb-1">
                    Conceptual Location Illustration
                  </p>
                  <h3 className="font-display text-2xl text-[#292B48]">
                    Coimbatore, Tamil Nadu — Demonstration Concept
                  </h3>
                  <p className="mt-1 text-xs text-[#6C6973]">
                    Symbolic circular landmark illustration only; no verified coordinates or real street directions are displayed.
                  </p>
                </div>

                <svg
                  viewBox="0 0 180 120"
                  fill="none"
                  className="h-24 w-36 shrink-0"
                  aria-hidden="true"
                >
                  <circle cx="90" cy="60" r="46" stroke="#B7654D" strokeWidth="1.2" strokeDasharray="4 4" />
                  <circle cx="90" cy="60" r="26" fill="#FAF8F2" stroke="#292B48" strokeWidth="1.5" />
                  <path d="M22 86 Q62 62 92 78 T158 68" stroke="#838C70" strokeWidth="1.4" />
                  <circle cx="90" cy="60" r="5" fill="#91452F" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
