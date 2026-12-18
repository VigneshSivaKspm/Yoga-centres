import { useState } from 'react';
import { BRAND } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';
import SunriseIllustration from './SunriseIllustration';
import InformationDialog from './InformationDialog';

const LEGAL_DIALOGS = {
  privacy: {
    title: 'Privacy Policy — Demo',
    subtitle: 'LEO Yoga Demonstration Information',
    body: [
      'This LEO Yoga demonstration website operates strictly on the client side as a static showcase. It does not collect personal contact details, health records, body measurements, customer photographs or payment data.',
      'Interactive preference controls in the Practice Circle, Asana Atlas, Timetable and Consultation Preview use temporary in-memory browser state only and do not persist to localStorage, sessionStorage or external servers.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — Demo',
    subtitle: 'Website Demonstration Scope',
    body: [
      'All programmes, class schedules, workshops, instructor names, testimonials and membership fees are fictional demonstration content created for portfolio presentation.',
      'No classes, studio visits, workshops or memberships can be booked or purchased through this site. Real commercial terms and studio policies must be verified directly with an operating yoga provider.',
    ],
  },
  practiceDisclaimer: {
    title: 'Yoga Practice Disclaimer',
    subtitle: 'General Educational Information Only',
    body: [
      'The yoga postures, meditation introductions and breath awareness terminology presented across this website are for general educational and visual demonstration purposes only.',
      'Nothing on this site constitutes medical advice, diagnosis, yoga therapy or personalised exercise prescriptions. Prospective participants with health questions should consult a qualified healthcare professional and work with appropriately trained yoga instructors.',
    ],
  },
  membershipDisclaimer: {
    title: 'Membership Disclaimer',
    subtitle: 'Illustrative Demonstration Pricing',
    body: [
      'All displayed Indian rupee fees (₹299 to ₹18,999), attendance counts, individual session packages and group pass values are fictional examples.',
      'Actual pricing, applicable taxes, validity periods, cancellation terms and class availability are determined solely by an operating studio.',
    ],
  },
};

export default function Footer() {
  const [activeLegalKey, setActiveLegalKey] = useState(null);
  const currentYear = new Date().getFullYear();
  const activeLegal = activeLegalKey ? LEGAL_DIALOGS[activeLegalKey] : null;

  return (
    <footer className="bg-[#1C2037] text-[#FAF8F2] border-t border-[#4D506D]">
      <div className="leo-container py-16 lg:py-20">
        {/* Signature Footer Statement */}
        <div className="grid gap-8 lg:grid-cols-12 items-center border-b border-[#4D506D] pb-12 mb-12">
          <div className="lg:col-span-8">
            <h2 className="heading-section text-[#FAF8F2]">
              <span className="block">Arrive With Curiosity.</span>
              <span className="block">Move With Awareness.</span>
              <span className="block text-[#E3AE5D]">Return With Understanding.</span>
            </h2>
            <p className="mt-4 font-editorial italic text-lg text-[#E4D9C7]">
              “{BRAND.tagline}”
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <SunriseIllustration variant="dark" className="w-64 opacity-85" />
          </div>
        </div>

        {/* Brand & Footer Directory */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="desktop" onDark={true} showSubtitle={true} />
            <p className="text-sm leading-relaxed text-[#E4D9C7]">
              A contemporary yoga centre website demonstration inspired by traditional yoga,
              mindful movement, meditation, individual learning and thoughtful practice
              environments.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="editorial-label text-[#E3AE5D] mb-4">Explore Yoga</h3>
            <ul className="space-y-2 p-0 list-none text-sm text-[#E4D9C7]">
              <li><a href="#hatha-yoga" className="hover:text-[#FAF8F2]">Hatha Yoga</a></li>
              <li><a href="#vinyasa-yoga" className="hover:text-[#FAF8F2]">Vinyasa-Inspired Yoga</a></li>
              <li><a href="#ashtanga-yoga" className="hover:text-[#FAF8F2]">Ashtanga-Inspired Yoga</a></li>
              <li><a href="#gentle-yoga" className="hover:text-[#FAF8F2]">Gentle Yoga</a></li>
              <li><a href="#beginner-yoga" className="hover:text-[#FAF8F2]">Beginner Yoga</a></li>
              <li><a href="#womens-yoga" className="hover:text-[#FAF8F2]">Women's Yoga</a></li>
              <li><a href="#chair-yoga" className="hover:text-[#FAF8F2]">Chair Yoga</a></li>
              <li><a href="#individual-yoga" className="hover:text-[#FAF8F2]">Individual Yoga</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="editorial-label text-[#E3AE5D] mb-4">Explore Awareness</h3>
            <ul className="space-y-2 p-0 list-none text-sm text-[#E4D9C7]">
              <li><a href="#meditation" className="hover:text-[#FAF8F2]">Meditation</a></li>
              <li><a href="#breath-awareness" className="hover:text-[#FAF8F2]">Breath Awareness</a></li>
              <li><a href="#philosophy" className="hover:text-[#FAF8F2]">Yoga Philosophy</a></li>
              <li><a href="#eight-limbs" className="hover:text-[#FAF8F2]">Eight Limbs of Yoga</a></li>
              <li><a href="#asana-atlas" className="hover:text-[#FAF8F2]">Asana Atlas</a></li>
              <li><a href="#practice-circle" className="hover:text-[#FAF8F2]">Practice Circle</a></li>
              <li><a href="#workshops" className="hover:text-[#FAF8F2]">Yoga Workshops</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="editorial-label text-[#E3AE5D] mb-4">Discover Our Studio</h3>
            <ul className="space-y-2 p-0 list-none text-sm text-[#E4D9C7]">
              <li><a href="#philosophy" className="hover:text-[#FAF8F2]">About LEO Yoga</a></li>
              <li><a href="#instructors" className="hover:text-[#FAF8F2]">Our Instructors</a></li>
              <li><a href="#studio-experience" className="hover:text-[#FAF8F2]">Studio Experience</a></li>
              <li><a href="#studio-walkthrough" className="hover:text-[#FAF8F2]">Studio Walkthrough</a></li>
              <li><a href="#timetable" className="hover:text-[#FAF8F2]">Weekly Class Timetable</a></li>
              <li><a href="#memberships" className="hover:text-[#FAF8F2]">Membership Plans</a></li>
              <li><a href="#journal" className="hover:text-[#FAF8F2]">Living Circle Journal</a></li>
              <li><a href="#gallery" className="hover:text-[#FAF8F2]">Gallery</a></li>
              <li><a href="#consultation" className="hover:text-[#FAF8F2]">Consultation Preview</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div>
              <h3 className="editorial-label text-[#E3AE5D] mb-3">Contact Information</h3>
              <ul className="space-y-1.5 p-0 list-none text-xs leading-relaxed text-[#E4D9C7]">
                <li>{BRAND.location.display}</li>
                <li>{BRAND.contact.phone}</li>
                <li>{BRAND.contact.generalEmail}</li>
                <li>{BRAND.contact.classesEmail}</li>
                <li className="pt-1 text-[#AAA6C5]">Sample Hours: Monday–Saturday, 5:30 AM–8:30 PM</li>
                <li className="text-[#AAA6C5]">Sunday: 6 AM–12 PM</li>
              </ul>
            </div>
            <div>
              <h3 className="editorial-label text-[#E3AE5D] mb-2">Social Media (Demo)</h3>
              <ul className="flex flex-wrap gap-2 p-0 list-none text-xs text-[#E4D9C7]">
                {BRAND.socialPlaceholders.map((soc) => (
                  <li
                    key={soc.name}
                    className="rounded-full border border-[#4D506D] px-2.5 py-0.5"
                    title={soc.label}
                  >
                    {soc.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Mandatory Visible Yoga Centre Disclaimer */}
        <div className="mt-12 rounded-xl border border-[#4D506D] bg-[#292B48]/70 p-4 text-xs leading-relaxed text-[#E4D9C7]">
          {BRAND.disclaimers.footer}
        </div>

        {/* Legal Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#4D506D] pt-6 text-xs text-[#AAA6C5]">
          <p className="m-0">
            © {currentYear} {BRAND.businessName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveLegalKey('privacy')}
              className="hover:text-[#FAF8F2] underline-offset-4 hover:underline cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('terms')}
              className="hover:text-[#FAF8F2] underline-offset-4 hover:underline cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('practiceDisclaimer')}
              className="hover:text-[#FAF8F2] underline-offset-4 hover:underline cursor-pointer"
            >
              Yoga Practice Disclaimer
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalKey('membershipDisclaimer')}
              className="hover:text-[#FAF8F2] underline-offset-4 hover:underline cursor-pointer"
            >
              Membership Disclaimer
            </button>
            <span className="rounded-full border border-[#4D506D] px-2.5 py-0.5 text-[#E3AE5D]">
              Demonstration Website
            </span>
          </div>
        </div>
      </div>

      {/* Mandatory Permanent Developer Attribution */}
      <DeveloperCredit />

      <InformationDialog
        isOpen={Boolean(activeLegal)}
        onClose={() => setActiveLegalKey(null)}
        subtitle={activeLegal?.subtitle}
        title={activeLegal?.title || ''}
      >
        {activeLegal && (
          <div className="space-y-4 text-sm leading-relaxed text-[#303039]">
            {activeLegal.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </InformationDialog>
    </footer>
  );
}
