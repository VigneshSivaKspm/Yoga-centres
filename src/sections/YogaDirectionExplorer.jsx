import { ArrowRight } from 'lucide-react';
import { YOGA_DIRECTIONS } from '../data/yogaDirections';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';

export default function YogaDirectionExplorer({ onSelectDirection }) {
  return (
    <section
      id="directions"
      aria-labelledby="directions-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeading
            label="WHERE WOULD YOU LIKE TO BEGIN?"
            title="Every Practice Has a Different Beginning."
            description="Choose a starting point that matches your current curiosity—each direction updates the Practice Circle or guides you to relevant yoga information."
          />
          <p className="font-editorial italic text-sm text-[#6C6973] max-w-xs">
            Selected directions are browsing entry points, not medical recommendations.
          </p>
        </div>

        {/* Asymmetric collection of circular & rectangular editorial frames */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {YOGA_DIRECTIONS.map((dir, index) => {
            const isCircle = dir.frameType === 'circle';
            return (
              <article
                key={dir.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(index * 70, 280)}
                className={`group flex flex-col justify-between border border-[#E0DACF] bg-[#FFFFFF] p-6 transition-all duration-300 hover:border-[#B7654D] ${
                  index % 2 === 1 ? 'lg:translate-y-4' : ''
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="editorial-label text-[#91452F] m-0">
                      Direction {dir.number}
                    </span>
                    <span className="h-px flex-1 mx-4 bg-[#E0DACF]" aria-hidden="true" />
                  </div>

                  <div className={`mb-6 flex justify-center`}>
                    {isCircle ? (
                      <div className="circular-portal w-48 h-48 border border-[#E0DACF]">
                        <ImageWithFallback assetKey={dir.imageKey} className="h-full w-full" />
                      </div>
                    ) : (
                      <div className="w-full overflow-hidden rounded-sm border border-[#E0DACF]">
                        <ImageWithFallback
                          assetKey={dir.imageKey}
                          aspectRatio="16 / 10"
                        />
                      </div>
                    )}
                  </div>

                  <h3 className="heading-supporting text-[#292B48]">{dir.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6C6973]">
                    {dir.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E0DACF]/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDirection(dir)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
                  >
                    <span>Update Practice Circle</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href={dir.targetSection}
                    className="text-xs font-medium text-[#6C6973] underline-offset-4 hover:text-[#292B48] hover:underline"
                  >
                    Read section
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
