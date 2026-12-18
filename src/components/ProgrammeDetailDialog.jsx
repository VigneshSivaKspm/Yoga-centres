import InformationDialog from './InformationDialog';
import ImageWithFallback from './ImageWithFallback';
import DemoNotice from './DemoNotice';
import PrimaryButton from './PrimaryButton';
import { CLASS_FORMATS } from '../data/classFormats';
import { MEMBERSHIP_PLANS } from '../data/membershipPlans';
import { formatPrice } from '../utils/formatPrice';
import { formatDuration } from '../utils/formatDuration';

export default function ProgrammeDetailDialog({
  programme,
  onClose,
  onSelectConsultation,
}) {
  if (!programme) return null;

  const classes = CLASS_FORMATS.filter((c) =>
    programme.classIds.includes(c.id)
  );
  const memberships = MEMBERSHIP_PLANS.filter((m) =>
    programme.membershipIds.includes(m.id)
  );

  return (
    <InformationDialog
      isOpen={Boolean(programme)}
      onClose={onClose}
      subtitle={`Programme ${programme.number} · ${programme.familyTitle}`}
      title={programme.title}
    >
      <div className="space-y-6">
        <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
          <ImageWithFallback
            assetKey={programme.imageKey}
            alt={programme.alt}
            aspectRatio="16 / 9"
          />
        </div>

        <p className="text-base leading-relaxed text-[#303039]">
          {programme.detailedDescription}
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E0DACF] bg-[#FFFFFF] p-4">
            <p className="editorial-label text-[#91452F] mb-2">
              Illustrative Practice Focus
            </p>
            <ul className="space-y-1.5 p-0 list-none text-sm text-[#303039]">
              {programme.learningFocus.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B7654D]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E0DACF] bg-[#FFFFFF] p-4">
            <p className="editorial-label text-[#91452F] mb-2">
              Relevant Class Formats
            </p>
            <ul className="space-y-2 p-0 list-none text-sm text-[#303039]">
              {classes.map((cls) => (
                <li key={cls.id} className="flex items-center justify-between border-b border-[#E0DACF]/60 pb-1.5 last:border-b-0">
                  <span className="font-medium text-[#292B48]">{cls.title}</span>
                  <span className="text-xs text-[#6C6973]">
                    {formatDuration(cls.durationMinutes)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-[#E0DACF] bg-[#F0E9DB]/60 p-4">
          <p className="editorial-label text-[#91452F] mb-2">
            Related Membership Plans (Illustrative)
          </p>
          <div className="flex flex-wrap gap-2">
            {memberships.map((m) => (
              <span
                key={m.id}
                className="inline-flex items-center gap-2 rounded-full border border-[#E0DACF] bg-[#FAF8F2] px-3 py-1 text-xs font-medium text-[#292B48]"
              >
                <span>{m.title}</span>
                <span className="text-[#91452F]">{formatPrice(m.price, m.currency)}</span>
              </span>
            ))}
          </div>
        </div>

        <DemoNotice>
          <strong>{programme.demonstrationStatus}:</strong> {programme.guidanceNotice}
        </DemoNotice>

        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <PrimaryButton
            variant="secondary"
            showArrow={false}
            onClick={onClose}
          >
            Close
          </PrimaryButton>
          <PrimaryButton
            variant="primary"
            onClick={() => onSelectConsultation(programme)}
          >
            Preview in Consultation
          </PrimaryButton>
        </div>
      </div>
    </InformationDialog>
  );
}
