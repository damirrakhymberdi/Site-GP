import { ArrowLeft, CheckCircle2, ChevronDown, FileText } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { MediaBlock } from '../components/MediaBlock';
import { useContent, useContentItem } from '../hooks/useContent';
import { useSeo } from '../hooks/useSeo';
import { useLocale, useTranslations } from '../i18n/LocaleContext';
import { visibleAttributes } from '../lib/contentSelectors';
import { GalleryGrid, Reveal } from './PublicHome';
import { ContentItem, ContentType } from '../types/cms';

export default function DetailPage({ type }: { type: ContentType }) {
  const { slug } = useParams();
  const { locale } = useLocale();
  const dict = useTranslations();
  const labels = dict.detail.labels;
  const { item, loading, error } = useContentItem(slug, type, locale);
  const allReviews = useContent('testimonial', locale);
  const allFaq = useContent('faq', locale);
  const allDocuments = useContent('document', locale);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useSeo(item, labels[type]);

  if (loading) {
    return <div className="min-h-screen bg-white px-5 py-24 text-center text-slate-500">{dict.detail.loading}</div>;
  }

  if (!item) {
    return (
      <main className="min-h-screen bg-white px-5 py-24">
        <div className="mx-auto max-w-3xl rounded-4xl border border-slate-100 p-8 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">{labels[type]}</p>
          <h1 className="mt-4 text-3xl font-semibold">{dict.detail.notFound}</h1>
          {error && <p className="mt-4 text-sm text-slate-500">{dict.detail.apiError} {error}</p>}
          <Link className="mt-7 inline-flex items-center gap-2 rounded-full bg-gp-blue px-6 py-3 font-semibold text-white" to="/">
            <ArrowLeft className="h-4 w-4" /> {dict.detail.backHome}
          </Link>
        </div>
      </main>
    );
  }

  const gallery = [...(item.mediaItems ?? [])].sort((a, b) => a.sortOrder - b.sortOrder);
  const galleryItems: ContentItem[] = gallery.map((media) => ({
    ...item,
    id: media.id,
    coverMedia: media.mediaFile,
    title: media.mediaFile?.alt || media.mediaFile?.originalName || item.title,
  }));
  const attributes = visibleAttributes(item);
  const beforeUrl = item.attributes?.before_image_url ? String(item.attributes.before_image_url) : undefined;
  const afterUrl = item.attributes?.after_image_url ? String(item.attributes.after_image_url) : undefined;
  const relatedReviews = type === 'service' ? allReviews.items.filter((review) => review.category === item.slug) : [];
  const relatedFaq = type === 'service' ? allFaq.items.filter((entry) => entry.category === item.slug) : [];
  const relatedDocuments = type === 'service' ? allDocuments.items.filter((doc) => doc.category === item.slug) : [];

  return (
    <main className="min-h-screen bg-white font-display text-gp-ink">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold text-gp-blue">
            <ArrowLeft className="h-4 w-4" /> {dict.detail.back}
          </Link>
          <span className="rounded-full bg-gp-sky px-4 py-2 text-sm font-semibold text-gp-blue">{labels[type]}</span>
        </div>
      </header>

      <section className="px-5 py-16 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[0.22em] text-gp-forest">{item.category || labels[type]}</p>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-gp-ink md:text-5xl">{item.title}</h1>
            {item.summary && <p className="mb-7 max-w-sm text-sm leading-relaxed text-slate-500">{item.summary}</p>}
            {(item.city || item.year || item.area) && (
              <div className="mb-7 flex flex-wrap gap-2">
                {item.city && <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">{item.city}</span>}
                {item.year && <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">{item.year}</span>}
                {item.area && <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">{item.area}</span>}
              </div>
            )}
            {item.workItems?.length ? (
              <div className="flex flex-col gap-2.5">
                {item.workItems.map((work) => (
                  <div key={work} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gp-mint">
                      <CheckCircle2 className="h-3 w-3 text-gp-forest" />
                    </span>
                    <span className="text-sm font-semibold text-gp-ink">{work}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-xl shadow-black/10">
            <MediaBlock item={item} label={dict.detail.mainMediaLabel(item.title)} fill />
          </div>
        </Reveal>
      </section>

      <section className="px-5 pb-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 md:col-span-2">
            <h2 className="mb-3 text-base font-extrabold text-gp-ink">{dict.detail.description}</h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-500">{item.body || item.summary || dict.detail.descriptionEmpty}</p>

            {beforeUrl && afterUrl ? (
              <div className="mt-8">
                <h3 className="mb-4 text-sm font-extrabold text-gp-ink">{dict.detail.beforeAfter.before} / {dict.detail.beforeAfter.after}</h3>
                <BeforeAfterSlider
                  beforeUrl={beforeUrl}
                  afterUrl={afterUrl}
                  beforeLabel={dict.detail.beforeAfter.before}
                  afterLabel={dict.detail.beforeAfter.after}
                />
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6">
            <h2 className="mb-5 text-base font-extrabold text-gp-ink">{dict.detail.attributes}</h2>
            {attributes.length ? (
              <div className="flex flex-col gap-4">
                {attributes.map(([key, value]) => (
                  <div key={key}>
                    <p className="mb-0.5 text-[10px] uppercase tracking-wider text-slate-400">{key}</p>
                    <p className="text-sm font-bold text-gp-ink">{String(value)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">{dict.detail.attributesEmpty}</p>
            )}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          <div className={relatedDocuments.length > 0 ? 'md:col-span-2' : 'md:col-span-3'}>
            <h2 className="mb-5 text-base font-extrabold text-gp-ink">{dict.detail.gallery}</h2>
            {galleryItems.length ? (
              <GalleryGrid items={galleryItems} mediaLabel={() => item.title} />
            ) : (
              <p className="text-sm text-slate-500">{dict.detail.galleryEmpty}</p>
            )}
          </div>

          {relatedDocuments.length > 0 && (
            <div>
              <h2 className="mb-5 text-base font-extrabold text-gp-ink">{dict.detail.documentsTitle}</h2>
              <div className="flex flex-col gap-2">
                {relatedDocuments.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.coverMedia?.url ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 transition-colors hover:border-gp-blue/30"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gp-sky transition-colors group-hover:bg-gp-blue">
                      <FileText className="h-4 w-4 text-gp-blue transition-colors group-hover:text-white" />
                    </span>
                    <p className="text-xs font-semibold leading-relaxed text-gp-ink">{doc.title}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {type === 'service' && (relatedReviews.length > 0 || relatedFaq.length > 0) && (
        <section className="bg-slate-50 px-5 py-16 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10">
            {relatedReviews.length > 0 && (
              <div>
                <h2 className="mb-5 text-base font-extrabold text-gp-ink">{dict.detail.reviewsTitle}</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  {relatedReviews.map((review) => (
                    <div key={review.id} className="rounded-2xl border border-slate-100 bg-white p-6">
                      <p className="text-sm leading-relaxed text-slate-500">&ldquo;{review.summary || review.body}&rdquo;</p>
                      <p className="mt-4 text-sm font-bold text-gp-ink">{review.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {relatedFaq.length > 0 && (
              <div>
                <h2 className="mb-5 text-base font-extrabold text-gp-ink">{dict.detail.faqTitle}</h2>
                <div className="grid gap-3">
                  {relatedFaq.map((entry) => {
                    const isOpen = openFaq === entry.id;
                    return (
                      <div key={entry.id} className="rounded-2xl border border-slate-100 bg-white">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : entry.id)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-gp-ink"
                        >
                          {entry.title}
                          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && <p className="px-6 pb-4 text-sm leading-relaxed text-slate-500">{entry.summary || entry.body}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
