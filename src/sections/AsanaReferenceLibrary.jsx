import { useState } from 'react';
import {
  ASANA_CATEGORIES,
  ASANA_GUIDANCE_NOTICE,
  ASANA_REFERENCES,
} from '../data/asanaReferences';
import { YOGA_PROGRAMMES } from '../data/yogaProgrammes';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import DemoNotice from '../components/DemoNotice';

export default function AsanaReferenceLibrary() {
  const [selectedCategory, setSelectedCategory] = useState('All References');
  const [selectedAsanaId, setSelectedAsanaId] = useState(ASANA_REFERENCES[0].id);
  const [showPhoto, setShowPhoto] = useState(false);

  const filtered =
    selectedCategory === 'All References'
      ? ASANA_REFERENCES
      : ASANA_REFERENCES.filter((a) => a.category === selectedCategory);

  const selected =
    filtered.find((a) => a.id === selectedAsanaId) ||
    filtered[0] ||
    ASANA_REFERENCES[0];

  const relatedProgs = YOGA_PROGRAMMES.filter((p) =>
    selected.relatedProgrammeIds.includes(p.id)
  );

  return (
    <section
      id="asana-atlas"
      aria-labelledby="asana-atlas-heading"
      className="leo-section bg-[#F0E9DB] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE ASANA ATLAS · ILLUSTRATIVE REFERENCE LIBRARY"
          title="Discover the Language of Yoga Postures."
          description="Explore twenty-four foundational posture references pairing Sanskrit terminology, common English names, conceptual line illustrations and general prop suggestions."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter asanas by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {ASANA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                setShowPhoto(false);
                const firstMatch =
                  cat === 'All References'
                    ? ASANA_REFERENCES[0]
                    : ASANA_REFERENCES.find((a) => a.category === cat);
                if (firstMatch) setSelectedAsanaId(firstMatch.id);
              }}
              className={`min-h-[42px] rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#292B48] text-[#FAF8F2]'
                  : 'border border-[#E0DACF] bg-[#FAF8F2] text-[#292B48] hover:border-[#B7654D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-start">
          {/* Reference Directory (left column) */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#E0DACF] pb-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#6C6973]">
              <span>Posture Directory ({filtered.length})</span>
              <span>Category</span>
            </div>
            <ul className="m-0 max-h-[520px] divide-y divide-[#E0DACF]/70 overflow-y-auto p-0 list-none pr-1">
              {filtered.map((asana) => {
                const isSelected = asana.id === selected.id;
                return (
                  <li key={asana.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAsanaId(asana.id);
                        setShowPhoto(false);
                      }}
                      aria-current={isSelected ? 'true' : undefined}
                      className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition-colors rounded-lg cursor-pointer ${
                        isSelected
                          ? 'bg-[#292B48] text-[#FAF8F2]'
                          : 'hover:bg-[#F0E9DB]/70 text-[#292B48]'
                      }`}
                    >
                      <div>
                        <span className="block font-display text-lg">
                          {asana.sanskritName}
                        </span>
                        <span
                          className={`block text-xs ${
                            isSelected ? 'text-[#E4D9C7]' : 'text-[#6C6973]'
                          }`}
                        >
                          {asana.englishName}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          isSelected
                            ? 'bg-[#91452F] text-[#FAF8F2]'
                            : 'bg-[#F0E9DB] text-[#91452F]'
                        }`}
                      >
                        {asana.category}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Large Selected-Posture Viewer (right column) */}
          <div
            aria-live="polite"
            className="lg:col-span-6 rounded-2xl border border-[#E0DACF] bg-[#FAF8F2] p-6 sm:p-8 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0DACF] pb-4">
              <div>
                <p className="editorial-label text-[#91452F] mb-1">
                  {selected.category}
                </p>
                <h3 className="heading-secondary text-[#292B48]">
                  {selected.sanskritName}
                </h3>
                <p className="font-editorial italic text-base text-[#6C6973]">
                  {selected.englishName}
                </p>
              </div>

              {selected.photoKey && (
                <div className="inline-flex rounded-full border border-[#E0DACF] bg-[#F0E9DB] p-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowPhoto(false)}
                    className={`rounded-full px-3 py-1 font-medium cursor-pointer ${
                      !showPhoto ? 'bg-[#292B48] text-[#FAF8F2]' : 'text-[#292B48]'
                    }`}
                  >
                    Conceptual Line
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPhoto(true)}
                    className={`rounded-full px-3 py-1 font-medium cursor-pointer ${
                      showPhoto ? 'bg-[#292B48] text-[#FAF8F2]' : 'text-[#292B48]'
                    }`}
                  >
                    Reference Photo
                  </button>
                </div>
              )}
            </div>

            {/* Illustration or Matched Verified Photo */}
            <div className="mt-6 overflow-hidden rounded-xl border border-[#E0DACF] bg-[#FFFFFF]">
              {showPhoto && selected.photoKey ? (
                <ImageWithFallback
                  assetKey={selected.photoKey}
                  aspectRatio="16 / 11"
                />
              ) : (
                <div className="p-4 flex flex-col items-center">
                  <img
                    src={selected.illustration}
                    alt={`Conceptual fine-line illustration of ${selected.sanskritName} (${selected.englishName})`}
                    className="h-56 w-auto object-contain"
                  />
                  <span className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#6C6973]">
                    Conceptual Educational Line Illustration
                  </span>
                </div>
              )}
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#303039]">
              {selected.description}
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 border-t border-[#E0DACF] pt-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#91452F] mb-1.5">
                  General Prop References
                </p>
                <ul className="m-0 p-0 list-none space-y-1 text-xs text-[#303039]">
                  {selected.props.map((prop) => (
                    <li key={prop}>• {prop}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#91452F] mb-1.5">
                  Related Programmes
                </p>
                <ul className="m-0 p-0 list-none space-y-1 text-xs text-[#303039]">
                  {relatedProgs.map((rp) => (
                    <li key={rp.id}>• {rp.title}</li>
                  ))}
                </ul>
              </div>
            </div>

            <DemoNotice className="mt-5">{ASANA_GUIDANCE_NOTICE}</DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
