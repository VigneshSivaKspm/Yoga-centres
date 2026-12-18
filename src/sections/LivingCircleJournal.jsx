import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journalArticles';
import { SectionHeading } from '../components/SectionHeading';
import ImageWithFallback from '../components/ImageWithFallback';
import InformationDialog from '../components/InformationDialog';
import DemoNotice from '../components/DemoNotice';

export default function LivingCircleJournal() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const featured = JOURNAL_ARTICLES[0];
  const rest = JOURNAL_ARTICLES.slice(1);

  return (
    <section
      id="journal"
      aria-labelledby="journal-heading"
      className="leo-section bg-[#FAF8F2] border-b border-[#E0DACF]"
    >
      <div className="leo-container">
        <SectionHeading
          label="THE LIVING CIRCLE JOURNAL"
          title="Thoughtful Reading for Your Yoga Journey."
          description="Twelve original editorial essays exploring beginner orientation, yoga philosophy, props, meditation awareness and everyday mindfulness."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 items-start">
          {/* Dominant Featured Essay */}
          <article
            data-aos="fade-up"
            className="lg:col-span-6 rounded-2xl border border-[#E0DACF] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey={featured.imageKey} aspectRatio="16 / 10" />
            </div>
            <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#91452F]">
              <span>Featured Essay {featured.number} · {featured.category}</span>
              <span className="text-[#6C6973]">{featured.readTime}</span>
            </div>
            <h3 className="mt-2 heading-secondary text-[#292B48]">{featured.title}</h3>
            <p className="mt-3 font-editorial italic text-base leading-relaxed text-[#303039]">
              {featured.excerpt}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#6C6973]">
              {featured.content[0]}
            </p>
            <button
              type="button"
              onClick={() => setSelectedArticle(featured)}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#292B48] hover:text-[#91452F] cursor-pointer"
            >
              <BookOpen className="h-4 w-4 text-[#91452F]" strokeWidth={1.6} aria-hidden="true" />
              <span>Read Full Essay</span>
            </button>
          </article>

          {/* Numbered Journal Directory */}
          <div className="lg:col-span-6 divide-y divide-[#E0DACF] rounded-2xl border border-[#E0DACF] bg-[#F0E9DB]/50 px-5 sm:px-6">
            {rest.map((art) => (
              <article key={art.id} className="py-4 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#91452F]">
                    <span>{art.number}</span>
                    <span>·</span>
                    <span>{art.category}</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl text-[#292B48]">{art.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#6C6973]">{art.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(art)}
                  className="mt-1 shrink-0 rounded-full border border-[#E0DACF] bg-[#FAF8F2] px-3.5 py-1.5 text-xs font-semibold text-[#292B48] hover:border-[#91452F] hover:text-[#91452F] cursor-pointer"
                >
                  Read
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      <InformationDialog
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        subtitle={
          selectedArticle
            ? `Living Circle Journal ${selectedArticle.number} · ${selectedArticle.category}`
            : ''
        }
        title={selectedArticle?.title || ''}
      >
        {selectedArticle && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-xl border border-[#E0DACF]">
              <ImageWithFallback assetKey={selectedArticle.imageKey} aspectRatio="16 / 9" />
            </div>
            <p className="font-editorial italic text-lg text-[#292B48]">
              {selectedArticle.excerpt}
            </p>
            <div className="space-y-4 text-base leading-relaxed text-[#303039]">
              {selectedArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <DemoNotice>
              Original editorial reading created for the LEO Yoga demonstration. Not medical advice or a substitute for personalised guidance.
            </DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
