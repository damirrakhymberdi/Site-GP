import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  AtSign,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Languages,
  Mail,
  MapPin,
  MapPinned,
  Maximize2,
  Menu,
  MessageCircle,
  Music2,
  Phone,
  PlayCircle,
  Send,
  X,
} from 'lucide-react';
import { FormEvent, ReactNode, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdvantagesCarousel } from '../components/AdvantagesCarousel';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { FloatingContact } from '../components/FloatingContact';
import { HeroBackground } from '../components/HeroBackground';
import { MediaBlock } from '../components/MediaBlock';
import { StatCounter } from '../components/StatCounter';
import { TimelineSlider } from '../components/TimelineSlider';
import { serviceIcons } from '../data/siteContent';
import { useContent } from '../hooks/useContent';
import { useSeo } from '../hooks/useSeo';
import { useLocale, useTranslations } from '../i18n/LocaleContext';
import { ApplicationData, Locale, TranslationShape } from '../i18n/translations';
import { api } from '../lib/api';
import { bySlug, contactFields, sectionCopy, statListAttribute, stringListAttribute } from '../lib/contentSelectors';
import { ContentItem } from '../types/cms';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const localeCodes: [Locale, string][] = [
  ['ru', 'RU'],
  ['kz', 'KZ'],
  ['en', 'EN'],
];

function LocaleSwitcher({
  value,
  onChange,
  justify = 'start',
  compact = false,
}: {
  value: Locale;
  onChange: (value: Locale) => void;
  justify?: 'start' | 'center';
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center font-semibold ${compact ? 'text-[11px]' : 'text-sm'} ${justify === 'center' ? 'justify-center' : ''}`}>
      {localeCodes.map(([code, label], index) => (
        <div key={code} className="flex items-center">
          {index > 0 && <span className="text-slate-300">/</span>}
          <button
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={value === code}
            className={`rounded-full transition ${compact ? 'px-1.5 py-0.5' : 'px-2.5 py-2.5'} ${
              value === code ? 'text-gp-blue' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {label}
          </button>
        </div>
      ))}
    </div>
  );
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-gp-ink md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">{text}</p>
    </motion.div>
  );
}

export function CardLink({ item, prefix }: { item: ContentItem; prefix: string }) {
  const dict = useTranslations();
  const Icon = serviceIcons[item.slug];
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-premium">
      <div className="relative overflow-hidden rounded-[2rem] [&_img]:transition-transform [&_img]:duration-500 [&_video]:transition-transform [&_video]:duration-500 group-hover:[&_img]:scale-105 group-hover:[&_video]:scale-105">
        <MediaBlock item={item} label={dict.ui.cardMediaLabel(item.title)} />
        {Icon && (
          <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white bg-white/85 shadow-sm backdrop-blur">
            <Icon className="h-5 w-5 text-gp-forest" />
          </div>
        )}
      </div>
      <div className="p-7">
        <div className="mb-4 flex flex-wrap gap-2 text-sm text-slate-500">
          {item.city && <span>{item.city}</span>}
          {item.year && <span>{item.year}</span>}
          {item.area && <span>{item.area}</span>}
        </div>
        <h3 className="text-2xl font-semibold">{item.title}</h3>
        <p className="mt-4 text-sm leading-7 text-slate-500">{item.summary || item.body}</p>
        <Link className="-ml-2 mt-3 inline-flex items-center gap-2 rounded-lg px-2 py-3 text-sm font-semibold text-gp-blue" to={`${prefix}/${item.slug}`}>
          {dict.ui.cardMore} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectCard({ item }: { item: ContentItem }) {
  const dict = useTranslations();

  return (
    <Link
      to={`/projects/${item.slug}`}
      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/[0.07]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <div className="absolute inset-0 [&_img]:transition-transform [&_img]:duration-500 [&_video]:transition-transform [&_video]:duration-500 group-hover:[&_img]:scale-105 group-hover:[&_video]:scale-105">
          <MediaBlock item={item} label={dict.ui.cardMediaLabel(item.title)} fill />
        </div>
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {item.year && <span className="rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-gp-ink backdrop-blur-sm">{item.year}</span>}
          {item.area && <span className="rounded-lg bg-white/90 px-2.5 py-1 text-[11px] font-bold text-gp-blue backdrop-blur-sm">{item.area}</span>}
        </div>
      </div>
      <div className="p-5">
        {item.city && (
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3 w-3" /> {item.city}
          </div>
        )}
        <h3 className="mb-2 text-lg font-extrabold tracking-tight text-gp-ink">{item.title}</h3>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-500">{item.summary || item.body}</p>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gp-blue transition-all duration-200 group-hover:gap-2.5">
          {dict.ui.cardMore} <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
}

const GALLERY_SPANS = [
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
];

export function GalleryGrid({ items, mediaLabel }: { items: ContentItem[]; mediaLabel: (title: string) => string }) {
  const [lightboxItem, setLightboxItem] = useState<ContentItem | null>(null);
  const lightboxMedia = lightboxItem?.coverMedia;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3" style={{ gridAutoRows: '160px' }}>
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className={`group relative cursor-zoom-in overflow-hidden rounded-2xl bg-white/5 text-left ${GALLERY_SPANS[index % GALLERY_SPANS.length]}`}
          >
            <MediaBlock item={item} label={mediaLabel(item.title)} fill />
            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/25" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Maximize2 className="h-4 w-4 text-white" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={() => setLightboxItem(null)}>
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
          {lightboxMedia?.mimeType?.startsWith('video/') ? (
            <video className="max-h-[90vh] max-w-full rounded-xl object-contain" controls autoPlay onClick={(event) => event.stopPropagation()}>
              <source src={lightboxMedia.url} type={lightboxMedia.mimeType} />
            </video>
          ) : lightboxMedia?.url ? (
            <img
              src={lightboxMedia.url}
              alt={lightboxItem.title}
              className="max-h-[90vh] max-w-full rounded-xl object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          ) : (
            <p className="text-lg font-semibold text-white">{lightboxItem.title}</p>
          )}
        </div>
      )}
    </>
  );
}

function ServiceCard({ item, index, tall = false }: { item: ContentItem; index: number; tall?: boolean }) {
  const dict = useTranslations();

  return (
    <Link
      to={`/services/${item.slug}`}
      className={`group relative block h-full w-full overflow-hidden rounded-2xl bg-slate-800 ${tall ? 'min-h-[500px]' : 'min-h-[230px]'}`}
    >
      <MediaBlock item={item} label={dict.ui.cardMediaLabel(item.title)} fill />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <span className="absolute left-5 top-5 select-none text-xs font-black tracking-widest text-white/35">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="mb-2 translate-y-1 text-xl font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:translate-y-0">
          {item.title}
        </h3>
        <p className="mb-4 max-h-0 overflow-hidden text-sm leading-relaxed text-white/65 opacity-0 transition-all duration-300 ease-out group-hover:max-h-24 group-hover:opacity-100">
          {item.summary || item.body}
        </p>
        <span className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 text-xs font-bold text-white transition-colors duration-300 group-hover:border-white">
          {dict.ui.cardMore} <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>
    </Link>
  );
}

// Groups of 4 render as a tall-left / masonry layout; the first group and
// every group after it alternate between two variants for visual rhythm.
// Any leftover group (not a multiple of 4) falls back to a plain grid since
// the masonry pattern only makes sense for exactly 4 cells.
function ServiceGroup({ items, offset, variant }: { items: ContentItem[]; offset: number; variant: 'a' | 'b' }) {
  if (items.length === 4) {
    if (variant === 'a') {
      // Tall left (spans both rows) + two squares top-right + one wide card
      // spanning only the two right columns at the bottom.
      return (
        <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <div className="md:row-span-2">
            <ServiceCard item={items[0]} index={offset} tall />
          </div>
          <ServiceCard item={items[1]} index={offset + 1} />
          <ServiceCard item={items[2]} index={offset + 2} />
          <div className="md:col-span-2">
            <ServiceCard item={items[3]} index={offset + 3} />
          </div>
        </div>
      );
    }

    // Tall left (spans both rows) + two stacked cards on the right + one
    // wide card spanning the full width at the bottom.
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:row-span-2">
          <ServiceCard item={items[0]} index={offset} tall />
        </div>
        <ServiceCard item={items[1]} index={offset + 1} />
        <ServiceCard item={items[2]} index={offset + 2} />
        <div className="md:col-span-2">
          <ServiceCard item={items[3]} index={offset + 3} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <ServiceCard key={item.id} item={item} index={offset + index} />
      ))}
    </div>
  );
}

function chunk<T>(items: T[], size: number): T[][] {
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function ProductCard({ item, whatsapp, phone }: { item: ContentItem; whatsapp: string; phone: string }) {
  const dict = useTranslations();
  const productWhatsapp = item.attributes?.whatsapp ? String(item.attributes.whatsapp) : whatsapp;
  const productPhone = item.attributes?.phone ? String(item.attributes.phone) : phone;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-premium">
      <div className="relative overflow-hidden rounded-[2rem] [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105">
        <MediaBlock item={item} label={dict.ui.cardMediaLabel(item.title)} />
      </div>
      <div className="p-7">
        <h3 className="text-xl font-semibold">{item.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-500">{item.summary || item.body}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to={`/products/${item.slug}`} className="inline-flex items-center gap-2 rounded-full bg-gp-blue px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-gp-navy">
            {dict.ui.cardMore}
          </Link>
          {productWhatsapp && (
            <a
              href={`https://wa.me/${productWhatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gp-mint px-4 py-2.5 text-xs font-semibold text-gp-forest transition hover:bg-gp-mint/70"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </a>
          )}
          {productPhone && (
            <a
              href={`tel:${productPhone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-200"
            >
              <Phone className="h-3.5 w-3.5" /> {productPhone}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

type ContactMethod = 'whatsapp' | 'call' | 'email';

function FloatingField({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 pb-2 pt-5 text-sm text-white outline-none transition focus:border-gp-blue/60 focus:bg-white/[0.08] focus:shadow-[0_0_0_3px_rgba(15,95,187,0.18)]"
      />
      <label
        className={`pointer-events-none absolute left-4 font-normal transition-all duration-200 ${
          active ? 'top-1.5 text-[10px] uppercase tracking-wide text-gp-mint/90' : 'top-3.5 text-sm text-slate-400'
        }`}
      >
        {label}
      </label>
    </div>
  );
}

function FloatingTextarea({ name, label }: { name: string; label: string }) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <textarea
        name={name}
        rows={4}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 pb-2 pt-6 text-sm text-white outline-none transition focus:border-gp-blue/60 focus:bg-white/[0.08] focus:shadow-[0_0_0_3px_rgba(15,95,187,0.18)]"
      />
      <label
        className={`pointer-events-none absolute left-4 font-normal transition-all duration-200 ${
          active ? 'top-1.5 text-[10px] uppercase tracking-wide text-gp-mint/90' : 'top-3.5 text-sm text-slate-400'
        }`}
      >
        {label}
      </label>
    </div>
  );
}

function ContactForm() {
  const dict = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [method, setMethod] = useState<ContactMethod>('whatsapp');
  const [formKey, setFormKey] = useState(0);

  const methods: { value: ContactMethod; label: string; icon: typeof MessageCircle }[] = [
    { value: 'whatsapp', label: dict.ui.contactForm.methodWhatsapp, icon: MessageCircle },
    { value: 'call', label: dict.ui.contactForm.methodCall, icon: Phone },
    { value: 'email', label: dict.ui.contactForm.methodEmail, icon: Mail },
  ];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    const methodLabel = methods.find((item) => item.value === method)?.label ?? method;
    const rawMessage = String(form.get('message') || '');

    try {
      await api.createApplication({
        name: String(form.get('name') || ''),
        phone: String(form.get('phone') || ''),
        email: String(form.get('email') || ''),
        message: `[${methodLabel}] ${rawMessage}`.trim(),
        serviceType: String(form.get('serviceType') || ''),
        city: String(form.get('city') || ''),
      });

      setSubmitted(true);
    } catch {
      setError(dict.ui.contactForm.errorStatus);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-8 text-center text-white shadow-premium backdrop-blur-xl">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gp-blue/15">
          <CheckCircle2 className="h-8 w-8 text-gp-mint" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{dict.ui.contactForm.successStatus}</h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMethod('whatsapp');
            setFormKey((key) => key + 1);
          }}
          className="mt-2 text-sm font-semibold text-gp-mint underline underline-offset-4 transition hover:text-white"
        >
          {dict.ui.contactForm.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      key={formKey}
      onSubmit={submit}
      className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 text-white shadow-premium backdrop-blur-xl lg:p-7"
    >
      <span className="mb-3 block text-[11px] font-semibold uppercase tracking-widest text-slate-400">{dict.ui.contactForm.methodQuestion}</span>
      <div className="mb-5 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
        {methods.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setMethod(item.value)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
              method === item.value ? 'bg-gp-blue text-white shadow-[0_2px_12px_rgba(15,95,187,0.4)]' : 'text-slate-400 hover:text-white'
            }`}
          >
            <item.icon className="h-3.5 w-3.5" />
            {item.label}
          </button>
        ))}
      </div>

      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <FloatingField name="name" label={dict.ui.contactForm.name} required />
        {method === 'email' ? (
          <FloatingField name="email" type="email" label={dict.ui.contactForm.email} required />
        ) : (
          <FloatingField name="phone" type="tel" label={dict.ui.contactForm.phone} required />
        )}
      </div>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <FloatingField name="serviceType" label={dict.ui.contactForm.serviceType} />
        <FloatingField name="city" label={dict.ui.contactForm.city} />
      </div>
      <div className="mb-5">
        <FloatingTextarea name="message" label={dict.ui.contactForm.message} />
      </div>

      {error && <p className="mb-4 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-300">{error}</p>}

      <button
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gp-blue px-6 py-3.5 font-semibold text-white shadow-[0_4px_20px_rgba(15,95,187,0.35)] transition hover:bg-gp-navy hover:shadow-[0_4px_28px_rgba(15,95,187,0.5)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            {dict.ui.contactForm.submitting}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> {dict.ui.contactForm.submit}
          </>
        )}
      </button>
    </form>
  );
}

export default function PublicHome() {
  const { locale, setLocale } = useLocale();
  const dict = useTranslations();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);
  const banners = useContent('banner', locale);
  const pages = useContent('page', locale);
  const services = useContent('service', locale);
  const projects = useContent('project', locale);
  const gallery = useContent('gallery', locale);
  const applications = useContent('application', locale);
  const productCategories = useContent('product_category', locale);
  const products = useContent('product', locale);
  const news = useContent('news', locale);
  const testimonials = useContent('testimonial', locale);
  const contacts = useContent('contact', locale);
  const seo = useContent('seo', locale);
  const timelineItems = useContent('timeline_item', locale);
  const partners = useContent('partner', locale);
  const documents = useContent('document', locale);

  useSeo(seo.items[0], 'GP Group');

  const hero = bySlug(banners.items, 'home-hero') ?? banners.items[0];
  const aboutPage = bySlug(pages.items, 'about');
  const applicationsPage = bySlug(pages.items, 'applications');
  const heroStatsItems = statListAttribute(hero, 'stats', dict.data.heroStats);
  const aboutValues = stringListAttribute(aboutPage, 'values', dict.data.values);
  const applicationsFeatures = stringListAttribute(applicationsPage ?? applications.items[0], 'features', dict.data.appFeatures);
  const advantagesCopy = sectionCopy(pages.items, 'advantages', dict.sections.advantages);
  const aboutCopy = sectionCopy(pages.items, 'about', dict.sections.about);
  const servicesCopy = sectionCopy(pages.items, 'services', dict.sections.services);
  const projectsCopy = sectionCopy(pages.items, 'projects', dict.sections.projects);
  const galleryCopy = sectionCopy(pages.items, 'gallery', dict.sections.gallery);
  const shopCopy = sectionCopy(pages.items, 'shop', dict.sections.shop);
  const newsCopy = sectionCopy(pages.items, 'news', dict.sections.news);
  const contactsCopy = sectionCopy(pages.items, 'contacts', dict.sections.contacts);
  const applicationsCopy = sectionCopy(pages.items, 'applications', dict.sections.applications);
  const heroButtonText = stringAttribute(hero, 'button_text', dict.hero.buttonText);
  const heroButtonLink = stringAttribute(hero, 'button_link', '#проекты');
  const featuredProjects = featuredProjectsFrom(projects.items);
  const beforeAfterProject = projects.items.find((item) => item.attributes?.before_image_url && item.attributes?.after_image_url);
  const shopBanner = bySlug(banners.items, 'shop-banner');
  const popularProducts = popularProductsFrom(products.items);
  const contactCards = contactItems(contacts.items, dict);
  const applicationCards = mergeApplications(applications.items, dict);
  const floatingContactFields = contactFields(contacts.items, {
    whatsapp: dict.data.quickContacts.find((contact) => contact.label === 'WhatsApp')?.value,
  });

  return (
    <main className="min-h-screen bg-white font-display text-gp-ink">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="hidden border-b border-slate-200 bg-slate-50 md:block">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 lg:px-8">
            <p className="text-[11px] font-medium text-slate-500">{dict.header.tagline}</p>
            <LocaleSwitcher value={locale} onChange={setLocale} compact />
          </div>
        </div>
        <div className="border-b border-white/40 bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex h-[66px] max-w-7xl items-center gap-6 px-5 lg:px-8">
            <a href="/" className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gp-blue text-sm font-bold text-white shadow-md shadow-gp-blue/30">GP</span>
              <span className="hidden whitespace-nowrap sm:inline">
                <strong className="block text-[15px] font-black tracking-tight text-gp-navy">GP GROUP</strong>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">{dict.header.tagline}</span>
              </span>
            </a>
            <nav className="hidden flex-1 items-center gap-1 text-[13px] font-semibold text-slate-500 lg:flex">
              {dict.nav.map(([label, href]) => (
                <a key={href} className="whitespace-nowrap rounded-lg px-3 py-2 transition hover:bg-slate-100 hover:text-gp-navy" href={href}>
                  {label}
                </a>
              ))}
            </nav>
            <a
              href="#contacts"
              className="ml-auto hidden shrink-0 whitespace-nowrap rounded-xl bg-gp-blue px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-gp-blue/20 transition hover:bg-gp-navy active:scale-95 sm:flex"
            >
              {dict.header.cta}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? dict.header.closeMenu : dict.header.openMenu}
              aria-expanded={mobileMenuOpen}
              className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gp-navy transition hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
              >
                <nav className="flex flex-col gap-0.5 px-4 pb-2 pt-2">
                  {dict.nav.map(([label, href]) => (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-xl px-3 py-2.5 text-sm font-semibold text-gp-ink transition hover:bg-slate-50"
                    >
                      {label}
                    </a>
                  ))}
                </nav>
                <div className="flex items-center gap-2 border-t border-slate-100 px-4 py-3">
                  <LocaleSwitcher value={locale} onChange={setLocale} />
                  <a
                    href="#contacts"
                    onClick={() => setMobileMenuOpen(false)}
                    className="ml-auto rounded-xl bg-gp-blue px-4 py-2 text-xs font-bold text-white"
                  >
                    {dict.header.cta}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <section id="hero" ref={heroSectionRef} className="relative overflow-hidden pt-32">
        <HeroBackground hero={hero} sectionRef={heroSectionRef} />
        <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-10 text-center lg:px-8 lg:pb-32">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7 }}>
            <p className="mb-6 inline-flex rounded-full border border-white/40 bg-white/15 px-4 py-2 text-sm font-semibold text-white shadow-sm backdrop-blur">
              {hero?.category || dict.hero.badge}
            </p>
            <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-[-0.05em] text-white md:text-7xl">
              {hero?.title || dict.hero.title}
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-blue-50/90">
              {hero?.summary || hero?.body || dict.hero.summary}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a href={heroButtonLink} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-gp-navy shadow-xl transition hover:bg-gp-sky">
                {heroButtonText} <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#contacts" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20">
                {dict.header.cta}
              </a>
            </div>
          </motion.div>
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-5 px-5 pb-16 sm:grid-cols-3 lg:grid-cols-5 lg:px-8">
          {heroStatsItems.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      <section id="преимущества" className="bg-gp-mint/30 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader {...advantagesCopy} />
          <AdvantagesCarousel advantages={dict.data.advantages} />
        </div>
      </section>

      <section id="о-компании" className="bg-gp-sky/30 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader {...aboutCopy} />
          {timelineItems.items.length ? (
            <TimelineSlider items={timelineItems.items} mediaLabel={dict.ui.cardMediaLabel} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {aboutValues.map((value) => (
                <div key={value} className="rounded-[1.5rem] border border-slate-100 bg-white p-6 shadow-sm">
                  <CheckCircle2 className="mb-5 h-7 w-7 text-gp-green" />
                  <p className="font-semibold leading-7">{value}</p>
                </div>
              ))}
            </div>
          )}

          {documents.items.length ? (
            <div className="mt-12">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">{dict.ui.documentsLabel}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {documents.items.map((doc) => (
                  <MediaBlock key={doc.id} item={doc} label={doc.title} />
                ))}
              </div>
            </div>
          ) : null}

          {partners.items.length ? (
            <div className="mt-12">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">{dict.ui.partnersLabel}</p>
              <div className="flex flex-wrap items-center gap-6">
                {partners.items.map((partner) => {
                  const link = partner.attributes?.link ? String(partner.attributes.link) : '';
                  const logo = (
                    <div className="flex h-16 w-40 items-center justify-center rounded-2xl border border-slate-100 bg-white px-5 shadow-sm">
                      {partner.coverMedia?.url ? (
                        <img src={partner.coverMedia.url} alt={partner.title} className="max-h-10 max-w-full object-contain" />
                      ) : (
                        <span className="text-sm font-semibold text-slate-400">{partner.title}</span>
                      )}
                    </div>
                  );
                  return link ? (
                    <a key={partner.id} href={link} target="_blank" rel="noreferrer">
                      {logo}
                    </a>
                  ) : (
                    <div key={partner.id}>{logo}</div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section id="услуги" className="bg-slate-50 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gp-forest">{servicesCopy.eyebrow}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-gp-ink md:text-4xl">{servicesCopy.title}</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500 md:text-right">{servicesCopy.text}</p>
          </Reveal>
          <div className="grid gap-4">
            {chunk(services.items, 4).map((group, groupIndex) => (
              <ServiceGroup
                key={group[0]?.id ?? groupIndex}
                items={group}
                offset={groupIndex * 4}
                variant={groupIndex % 2 === 0 ? 'a' : 'b'}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="проекты" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gp-forest">{projectsCopy.eyebrow}</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-gp-ink md:text-4xl">{projectsCopy.title}</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500 md:text-right">{projectsCopy.text}</p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredProjects.map((item) => <ProjectCard key={item.id} item={item} />)}
          </div>
          {beforeAfterProject ? (
            <div className="mt-10">
              <BeforeAfterSlider
                beforeUrl={String(beforeAfterProject.attributes?.before_image_url ?? '')}
                afterUrl={String(beforeAfterProject.attributes?.after_image_url ?? '')}
                beforeLabel={dict.detail.beforeAfter.before}
                afterLabel={dict.detail.beforeAfter.after}
              />
            </div>
          ) : null}
          <div className="mt-10 flex justify-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-slate-200 px-7 py-3 text-sm font-bold text-gp-ink transition-all duration-200 hover:border-gp-blue/40 hover:text-gp-blue"
            >
              {dict.ui.viewAllProjects} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section id="галерея" className="bg-gp-navy px-5 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gp-mint">{galleryCopy.eyebrow}</p>
              <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{galleryCopy.title}</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-blue-100 md:text-right">{galleryCopy.text}</p>
          </Reveal>
          <GalleryGrid
            items={gallery.items.length ? gallery.items : dict.data.galleryCategories.map((title) => ({ id: title, title, slug: title, type: 'gallery', status: 'published', locale }) as ContentItem)}
            mediaLabel={dict.ui.galleryCategoryLabel}
          />
        </div>
      </section>

      <section id="приложения" className="bg-slate-50 px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-gp-forest">{applicationsCopy.eyebrow}</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-gp-ink md:text-4xl">{applicationsCopy.title}</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">{applicationsCopy.text}</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {applicationsFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gp-mint">
                    <CheckCircle2 className="h-3 w-3 text-gp-forest" />
                  </span>
                  <span className="text-sm font-semibold text-gp-ink">{feature}</span>
                </div>
              ))}
            </div>
            {applicationCards[0] && (
              <Link
                to={`/applications/${applicationCards[0].slug}`}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gp-blue px-6 py-3 text-sm font-bold text-white shadow-md shadow-gp-blue/20 transition-all duration-200 hover:bg-gp-navy active:scale-95"
              >
                {dict.ui.cardMore} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </Reveal>
          <div className="flex flex-wrap items-end justify-center gap-6">
            {applicationCards.map((app, index) => (
              <div key={app.id || index} className={index % 2 === 0 ? '-translate-y-4' : 'translate-y-4'}>
                <PhoneMockup app={app} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="магазин" className="bg-gp-sand/40 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader {...shopCopy} />
          {shopBanner && (
            <div className="mb-10 rounded-[2rem] bg-gradient-to-r from-gp-navy to-gp-blue p-7 text-white shadow-premium">
              <p className="text-lg font-semibold leading-7">{shopBanner.title}</p>
              {(shopBanner.summary || shopBanner.body) && <p className="mt-2 text-sm text-blue-100">{shopBanner.summary || shopBanner.body}</p>}
            </div>
          )}
          {productCategories.items.length ? (
            <div className="mb-10 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
              {productCategories.items.map((item) => <CardLink key={item.id} item={item} prefix="/products" />)}
            </div>
          ) : null}
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
            {popularProducts.map((item) => (
              <ProductCard key={item.id} item={item} whatsapp={floatingContactFields.whatsapp} phone={floatingContactFields.phone} />
            ))}
          </div>
        </div>
      </section>

      <section id="новости" className="bg-slate-50 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader {...newsCopy} />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-sm">
              {news.items.map((item) => (
                <Link key={item.id} to={`/news/${item.slug}`} className="block border-b border-slate-100 py-5 last:border-b-0">
                  <p className="text-sm text-gp-forest">{dict.ui.newsCardLabel}</p>
                  <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                </Link>
              ))}
            </div>
            <div className="grid gap-4">
              {testimonials.items.map((item) => (
                <div key={item.id} className="rounded-[2rem] bg-white p-7 shadow-sm">
                  {item.videoUrls?.[0] ? (
                    <video className="mb-4 h-52 w-full rounded-2xl bg-slate-900 object-cover" controls preload="metadata" poster={item.coverMedia?.url}>
                      <source src={item.videoUrls[0]} />
                    </video>
                  ) : (
                    <p className="text-lg leading-8 text-slate-600">“{item.summary || item.body}”</p>
                  )}
                  <p className="mt-5 font-semibold">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contacts" className="relative overflow-hidden bg-gp-ink px-5 py-24 text-white lg:px-8">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full opacity-[0.12]"
            style={{ background: 'radial-gradient(circle, #0f5fbb 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-40 right-0 h-[420px] w-[420px] rounded-full opacity-[0.1]"
            style={{ background: 'radial-gradient(circle, #16a163 0%, transparent 70%)' }}
          />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-gp-mint">{contactsCopy.eyebrow}</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{contactsCopy.title}</h2>
            <p className="mt-5 leading-8 text-slate-300">{contactsCopy.text}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {(contactCards.length
                ? contactCards
                : dict.data.quickContacts.map((contact) => ({ key: '', label: contact.label, value: contact.value, href: undefined as string | undefined }))
              ).map((contact) => {
                const Icon = contactIcons[contact.key] ?? MessageCircle;
                const content = (
                  <>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gp-blue/15 text-gp-mint transition-colors group-hover:bg-gp-blue/25">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="mb-0.5 block text-[10px] font-medium uppercase tracking-widest text-slate-400">{contact.label}</span>
                      <span className="block truncate text-sm font-semibold text-white">{contact.value}</span>
                    </span>
                    {contact.href && (
                      <ChevronRight className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-500 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    )}
                  </>
                );

                return contact.href ? (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4 transition-all duration-200 hover:border-gp-blue/30 hover:bg-gp-blue/[0.06]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={contact.label} className="group flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-slate-100 px-5 pb-24 pt-10 lg:px-8 lg:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>{dict.ui.footer.text}</p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2"><Languages className="h-4 w-4" /> {dict.ui.footer.localesConnected}</span>
            <span className="inline-flex items-center gap-2"><Globe2 className="h-4 w-4" /> {dict.ui.footer.seoFast}</span>
            <Link to="/career" className="font-semibold text-gp-blue hover:underline">{dict.career.eyebrow}</Link>
          </div>
        </div>
      </footer>
      <FloatingContact
        phone={floatingContactFields.phone}
        whatsapp={floatingContactFields.whatsapp}
        whatsappLabel={dict.ui.floatingContact.whatsappLabel}
        phoneLabel={dict.ui.floatingContact.phoneLabel}
      />
    </main>
  );
}

function featuredProjectsFrom(items: ContentItem[]) {
  const featured = items
    .filter((item) => String(item.attributes?.is_featured) === 'true')
    .sort((a, b) => Number(a.attributes?.featured_order ?? 0) - Number(b.attributes?.featured_order ?? 0));

  return featured.length ? featured : items.slice(0, 3);
}

function popularProductsFrom(items: ContentItem[]) {
  const popular = items.filter((item) => String(item.attributes?.is_popular) === 'true');

  return popular.length ? popular : items;
}

function stringAttribute(item: ContentItem | undefined, key: string, fallback: string) {
  const value = item?.attributes?.[key];

  return value === undefined || value === null || value === '' ? fallback : String(value);
}

const contactIcons: Record<string, typeof Phone> = {
  phone: Phone,
  email: Mail,
  address: MapPin,
  whatsapp: MessageCircle,
  instagram: AtSign,
  telegram: Send,
  tiktok: Music2,
  youtube: PlayCircle,
  two_gis_link: MapPinned,
};

function contactHref(key: string, value: string) {
  switch (key) {
    case 'phone':
      return `tel:${value.replace(/\s/g, '')}`;
    case 'email':
      return `mailto:${value}`;
    case 'whatsapp':
      return `https://wa.me/${value.replace(/\D/g, '')}`;
    case 'telegram':
      return value.startsWith('http') ? value : `https://t.me/${value.replace('@', '')}`;
    case 'tiktok':
      return value.startsWith('http') ? value : `https://tiktok.com/@${value.replace('@', '')}`;
    case 'instagram':
      return value.startsWith('http') ? value : `https://instagram.com/${value.replace('@', '')}`;
    case 'youtube':
    case 'two_gis_link':
      return value.startsWith('http') ? value : undefined;
    default:
      return undefined;
  }
}

function contactItems(items: ContentItem[], dict: TranslationShape) {
  if (!items.length) {
    return [];
  }

  const first = items[0];
  const attrs = first.attributes ?? {};
  const cards = [
    { key: 'phone', label: dict.ui.contactLabels.phone, value: attrs.phone },
    { key: 'email', label: dict.ui.contactLabels.email, value: attrs.email },
    { key: 'address', label: dict.ui.contactLabels.address, value: attrs.address },
    { key: 'whatsapp', label: dict.ui.contactLabels.whatsapp, value: attrs.whatsapp },
    { key: 'instagram', label: dict.ui.contactLabels.instagram, value: attrs.instagram },
    { key: 'telegram', label: dict.ui.contactLabels.telegram, value: attrs.telegram },
    { key: 'tiktok', label: dict.ui.contactLabels.tiktok, value: attrs.tiktok },
    { key: 'youtube', label: dict.ui.contactLabels.youtube, value: attrs.youtube },
    { key: 'two_gis_link', label: dict.ui.contactLabels.twoGis, value: attrs.two_gis_link },
  ]
    .filter((item) => item.value)
    .map((item) => ({ key: item.key, label: item.label, value: String(item.value), href: contactHref(item.key, String(item.value)) }));

  if (cards.length) {
    return cards;
  }

  return items.map((item) => ({ key: item.slug, label: item.title, value: item.summary || item.body || '', href: undefined as string | undefined }));
}

function PhoneMockup({ app }: { app: ContentItem }) {
  const dict = useTranslations();
  const screenshots = app.mediaItems?.map((item) => item.mediaFile).filter(Boolean) ?? [];
  const firstScreenshot = screenshots[0] || app.coverMedia;
  const features = stringListAttribute(app, 'features', []);
  const qrCode = app.attributes?.qr_code ? String(app.attributes.qr_code) : '';
  const storeLinks = (['app_store_link', 'google_play_link', 'web_link'] as const)
    .map((key) => ({ key, value: app.attributes?.[key] ? String(app.attributes[key]) : '' }))
    .filter((link) => link.value);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-56 rounded-[2.5rem] bg-gp-ink p-2 shadow-2xl shadow-black/20">
        <div className="absolute left-1/2 top-3.5 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/60" />
        {firstScreenshot?.url ? (
          <div className="min-h-[380px] overflow-hidden rounded-[2rem]">
            {firstScreenshot.mimeType.startsWith('video/') ? (
              <video className="h-[380px] w-full object-cover" controls>
                <source src={firstScreenshot.url} type={firstScreenshot.mimeType} />
              </video>
            ) : (
              <img src={firstScreenshot.url} alt={firstScreenshot.alt || app.title} className="h-[380px] w-full object-cover" />
            )}
          </div>
        ) : (
          <div className="flex min-h-[380px] flex-col rounded-[2rem] bg-gradient-to-b from-gp-mint to-gp-sky px-5 pb-6 pt-8">
            <span className="mb-3 text-[9px] font-black uppercase tracking-[0.2em] text-gp-forest">
              {app.category || dict.ui.phoneMockup.defaultCategory}
            </span>
            <h3 className="mb-2 text-xl font-extrabold tracking-tight text-gp-ink">{app.title}</h3>
            <p className="mb-5 text-xs leading-relaxed text-slate-600">{app.summary || app.body}</p>
            <div className="mt-auto flex flex-col gap-2">
              {features.slice(0, 4).map((feature) => (
                <div key={feature} className="rounded-xl bg-black/[0.06] px-3 py-2 text-xs font-semibold text-gp-ink">
                  {feature}
                </div>
              ))}
              <Link
                to={`/applications/${app.slug}`}
                className="mt-2 rounded-xl bg-gp-green py-2.5 text-center text-xs font-extrabold text-white transition-opacity hover:opacity-90"
              >
                {dict.ui.cardMore}
              </Link>
            </div>
          </div>
        )}
      </div>
      {(storeLinks.length > 0 || qrCode) && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {storeLinks.map((link) => (
            <a key={link.key} href={link.value} className="rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-gp-ink shadow-sm">
              {link.key === 'app_store_link' ? 'App Store' : link.key === 'google_play_link' ? 'Google Play' : 'Web'}
            </a>
          ))}
          {qrCode && <img src={qrCode} alt={dict.ui.phoneMockup.qrLabel} className="h-8 w-8 rounded bg-white p-0.5 shadow-sm" />}
        </div>
      )}
    </div>
  );
}

function fallbackApplications(dict: TranslationShape): ContentItem[] {
  return dict.data.applications.map((app: ApplicationData, index: number) => ({
    id: `fallback-application-${app.slug}`,
    type: 'application',
    status: 'published',
    title: app.title,
    slug: app.slug,
    locale: 'ru',
    category: app.category,
    summary: app.summary,
    body: app.body,
    attributes: {
      features: app.features,
      status: 'active',
      order_index: index + 1,
    },
  }));
}

function mergeApplications(items: ContentItem[], dict: TranslationShape) {
  const bySlugMap = new Map(fallbackApplications(dict).map((item) => [item.slug, item]));

  for (const item of items) {
    bySlugMap.set(item.slug, item);
  }

  return [...bySlugMap.values()].sort((a, b) => Number(a.attributes?.order_index ?? 0) - Number(b.attributes?.order_index ?? 0));
}
