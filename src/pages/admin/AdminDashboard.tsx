import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Building2,
  Check,
  FileText,
  FolderKanban,
  FolderOpen,
  Handshake,
  HelpCircle,
  History,
  Home,
  Image as ImageIcon,
  Inbox,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Newspaper,
  Pencil,
  Phone,
  Search,
  ShoppingBag,
  Smartphone,
  Tags,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fallbackContent } from '../../lib/fallbackContent';
import { api, clearToken } from '../../lib/api';
import { AdminTranslationShape, ta } from '../../i18n/adminTranslations';
import { useLocale } from '../../i18n/LocaleContext';
import { Locale } from '../../i18n/translations';
import { Application, ApplicationStatus, ContentItem, ContentStatus, ContentType, MediaFile } from '../../types/cms';

const statuses: ContentStatus[] = ['draft', 'published', 'archived'];
const applicationStatuses: ApplicationStatus[] = ['new', 'in_progress', 'done', 'rejected'];
const locales: Locale[] = ['ru', 'kz', 'en'];

const inputClass =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-gp-ink outline-none transition focus:border-gp-blue focus:ring-2 focus:ring-gp-blue/20';

type AdminSection = {
  id: string;
  type?: ContentType;
  singleton?: {
    slug: string;
    title: string;
  };
};

const sectionConfigs: AdminSection[] = [
  { id: 'home', type: 'banner', singleton: { slug: 'home-hero', title: 'GP' } },
  { id: 'about', type: 'page', singleton: { slug: 'about', title: 'GP' } },
  { id: 'texts', type: 'page' },
  { id: 'services', type: 'service' },
  { id: 'projects', type: 'project' },
  { id: 'gallery', type: 'gallery' },
  { id: 'apps', type: 'application' },
  { id: 'shopCategories', type: 'product_category' },
  { id: 'shop', type: 'product' },
  { id: 'news', type: 'news' },
  { id: 'reviews', type: 'testimonial' },
  { id: 'jobs', type: 'vacancy' },
  { id: 'contacts', type: 'contact' },
  { id: 'seo', type: 'seo' },
  { id: 'timeline', type: 'timeline_item' },
  { id: 'faq', type: 'faq' },
  { id: 'documents', type: 'document' },
  { id: 'partners', type: 'partner' },
  { id: 'cities', type: 'city' },
  { id: 'media' },
  { id: 'applications' },
];

const sectionIcons: Record<string, typeof Home> = {
  home: Home,
  about: Building2,
  texts: FileText,
  services: Wrench,
  projects: FolderKanban,
  gallery: ImageIcon,
  apps: Smartphone,
  shopCategories: Tags,
  shop: ShoppingBag,
  news: Newspaper,
  reviews: MessageSquare,
  jobs: Briefcase,
  contacts: Phone,
  seo: Search,
  timeline: History,
  faq: HelpCircle,
  documents: Award,
  partners: Handshake,
  cities: MapPin,
  media: FolderOpen,
  applications: Inbox,
};

const pagePresetSlugs = ['services', 'projects', 'gallery', 'applications', 'shop', 'news', 'contacts'];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll(' ', '-')
    .replace(/[^a-zа-я0-9-]/gi, '')
    .replace(/-+/g, '-');
}

type Message = { type: 'success' | 'error'; text: string };

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { locale, setLocale } = useLocale();
  const dict = ta(locale);
  const sections = useMemo(
    () => sectionConfigs.map((section) => ({ ...section, ...dict.sections[section.id] })),
    [dict],
  );
  const [items, setItems] = useState<ContentItem[]>([]);
  const [siteItems, setSiteItems] = useState<ContentItem[]>([]);
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selected, setSelected] = useState<ContentItem | null>(null);
  const [activeSectionId, setActiveSectionId] = useState('home');
  const [coverMediaId, setCoverMediaId] = useState('');
  const [galleryMediaIds, setGalleryMediaIds] = useState<string[]>([]);
  const [message, setMessage] = useState<Message | null>(null);
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeSection = sections.find((section) => section.id === activeSectionId) ?? sections[0];
  const selectedGalleryIds = useMemo(() => new Set(galleryMediaIds), [galleryMediaIds]);
  const sectionItems = activeSection.type ? items.filter((item) => item.type === activeSection.type) : items;
  const effectiveSiteItems = activeSection.type ? siteItemsForSection(activeSection, siteItems) : [];
  const wrongSlugItems =
    activeSection.singleton && activeSection.type
      ? items.filter((item) => item.slug === activeSection.singleton?.slug && item.type !== activeSection.type)
      : [];

  async function load() {
    setLoading(true);
    const [contentData, mediaData, applicationData] = await Promise.all([
      api.cmsContent({ locale }),
      api.media(),
      api.applications(),
    ]);

    setItems(contentData);
    setMedia(mediaData);
    setApplications(applicationData);
    setLoading(false);
  }

  useEffect(() => {
    load().catch((err: Error) => setMessage({ type: 'error', text: err.message }));
  }, [locale]);

  useEffect(() => {
    if (!activeSection.type) {
      setSiteItems([]);
      return;
    }

    let cancelled = false;
    setSiteItems([]);

    api
      .content(activeSection.type, locale)
      .then((data) => {
        if (!cancelled) {
          setSiteItems(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSiteItems([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeSection.type, locale]);

  useEffect(() => {
    setCoverMediaId(selected?.coverMediaId ?? '');
    setGalleryMediaIds(selected?.mediaItems?.map((item) => item.mediaFileId) ?? []);
  }, [selected]);

  function logout() {
    clearToken();
    navigate('/admin/login');
  }

  function selectSection(id: string) {
    setActiveSectionId(id);
    setSelected(null);
    setMobileMenuOpen(false);
  }

  function createForSection(presetSlug?: string, presetTitle?: string) {
    if (!activeSection.type) {
      return;
    }

    const singleton = activeSection.singleton;
    const existingSingleton = singleton
      ? items.find((item) => item.type === activeSection.type && item.slug === singleton.slug && item.locale === locale)
      : undefined;

    if (existingSingleton) {
      setSelected(existingSingleton);
      return;
    }

    setSelected({
      id: '',
      type: activeSection.type,
      status: 'published',
      title: presetTitle ?? activeSection.label ?? '',
      slug: presetSlug ?? singleton?.slug ?? '',
      locale,
      summary: '',
      body: '',
      attributes: defaultAttributes(activeSection.id),
      seo: {},
    });
  }

  function editSiteItem(item: ContentItem) {
    const existing = items.find((cmsItem) => cmsItem.id === item.id || (cmsItem.type === item.type && cmsItem.slug === item.slug && cmsItem.locale === locale));

    if (existing) {
      setSelected(existing);
      return;
    }

    setSelected({
      ...item,
      id: '',
      status: 'published',
      locale,
      attributes: item.attributes ?? defaultAttributes(activeSection.id),
      seo: item.seo ?? {},
    });
  }

  async function submitContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') || '');
    const payload = {
      type: String(form.get('type') || activeSection.type) as ContentType,
      status: String(form.get('status')) as ContentStatus,
      title,
      slug: String(form.get('slug') || slugify(title)),
      summary: String(form.get('summary') || ''),
      body: String(form.get('body') || ''),
      locale: String(form.get('locale') || 'ru'),
      city: String(form.get('city') || ''),
      year: String(form.get('year') || ''),
      area: String(form.get('area') || ''),
      category: String(form.get('category') || ''),
      coverMediaId: coverMediaId || undefined,
      workItems: String(form.get('workItems') || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      attributes: buildAttributes(activeSection.id, form),
      seo: buildSeo(activeSection.id, form),
      galleryMedia: galleryMediaIds.map((mediaFileId, index) => ({
        mediaFileId,
        sortOrder: index,
        type: media.find((item) => item.id === mediaFileId)?.mimeType.startsWith('video/') ? 'video' : 'image',
      })),
    };

    if (selected?.id) {
      await api.updateContent(selected.id, payload);
      setMessage({ type: 'success', text: dict.messages.contentUpdated });
    } else {
      await api.createContent(payload);
      setMessage({ type: 'success', text: dict.messages.contentCreated });
    }

    setSelected(null);
    await load();
  }

  async function deleteContent(id: string) {
    if (!confirm(dict.messages.confirmDelete)) {
      return;
    }

    await api.deleteContent(id);
    setSelected(null);
    await load();
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await api.uploadMedia(form);
    event.currentTarget.reset();
    setMessage({ type: 'success', text: dict.messages.fileUploaded });
    await load();
  }

  async function updateApplication(id: string, status: ApplicationStatus) {
    await api.updateApplication(id, { status });
    await load();
  }

  return (
    <main className="min-h-screen bg-slate-100 font-display text-gp-ink">
      <header className="sticky top-0 z-50 border-b border-gp-sky bg-white/95 shadow-premium backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? dict.header.closeMenu : dict.header.openMenu}
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-gp-navy lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gp-blue text-sm font-bold text-white sm:flex">GP</span>
            <div>
              <h1 className="text-lg font-semibold leading-tight text-gp-ink">{dict.header.title}</h1>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{dict.header.brand}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-10 items-center gap-1 rounded-full border border-slate-200 bg-white px-1">
              {locales.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                    locale === code ? 'bg-gp-blue text-white shadow-sm' : 'text-slate-500 hover:text-gp-blue'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button onClick={logout} className="flex h-10 items-center gap-2 rounded-full border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <LogOut className="h-4 w-4" /> {dict.header.logout}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="admin-mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[45] bg-white lg:hidden"
          >
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="max-h-full overflow-y-auto px-6 pb-8 pt-24"
            >
              <nav className="flex flex-col gap-1">
                {sections.map((section) => {
                  const Icon = sectionIcons[section.id];
                  return (
                    <button
                      key={section.id}
                      onClick={() => selectSection(section.id)}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                        activeSectionId === section.id ? 'bg-gp-blue text-white shadow-premium' : 'text-gp-navy hover:bg-gp-sky/50'
                      }`}
                    >
                      {Icon && <Icon className="h-4 w-4 shrink-0" />}
                      {section.label}
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="hidden h-fit rounded-[2rem] bg-white p-4 shadow-premium lg:block">
          {sections.map((section) => {
            const Icon = sectionIcons[section.id];
            return (
              <button
                key={section.id}
                onClick={() => selectSection(section.id)}
                className={`mb-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                  activeSectionId === section.id ? 'bg-gp-blue text-white shadow-premium' : 'text-gp-navy hover:bg-gp-sky/50'
                }`}
              >
                {Icon && <Icon className="h-4 w-4 shrink-0" />}
                {section.label}
              </button>
            );
          })}
        </aside>

        <div>
        {message && (
          <p className={`mb-5 rounded-2xl border px-5 py-3 text-sm font-semibold shadow-sm ${
            message.type === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-gp-green/20 bg-gp-mint text-gp-forest'
          }`}>
            {message.text}
          </p>
        )}
        {loading && (
          <p className="mb-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-500 shadow-sm">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-gp-blue border-t-transparent" />
            {dict.editor.loading}
          </p>
        )}

        {activeSection.type && (
          <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
            <section className="rounded-[2rem] bg-white p-6 shadow-premium">
              <div className="mb-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gp-forest">{activeSection.label}</p>
                <h2 className="mt-2 text-2xl font-semibold">{activeSection.description}</h2>
              </div>
              {wrongSlugItems.length > 0 && (
                <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <p className="font-semibold">{dict.editor.syncBreakTitle}</p>
                  <p className="mt-1">
                    {dict.editor.syncBreakBody(
                      activeSection.singleton?.slug ?? '',
                      wrongSlugItems.map((item) => `${dict.typeLabels[item.type]} (${item.status})`).join(', '),
                    )}
                  </p>
                </div>
              )}
              <div className="mb-6 rounded-[1.5rem] border border-gp-blue/10 bg-gp-sky p-5">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gp-blue">{dict.editor.siteDataTitle}</p>
                    <p className="mt-1 text-sm text-slate-600">{dict.editor.siteDataSubtitle}</p>
                  </div>
                </div>
                <div className="grid gap-3">
                  {effectiveSiteItems.map((item) => (
                    <div key={`${item.type}-${item.slug}-${item.id}`} className="rounded-2xl bg-white p-4 shadow-sm">
                      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                          <p className="font-semibold">{item.title}</p>
                          <p className="text-sm text-slate-500">
                            {item.slug} · {sourceLabel(item, dict)}
                          </p>
                          <p className="mt-2 text-sm text-slate-600">{item.summary || item.body || dict.editor.noDescription}</p>
                        </div>
                        <button onClick={() => editSiteItem(item)} className="shrink-0 rounded-full bg-gp-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-gp-navy">
                          {dict.editor.editThisData}
                        </button>
                      </div>
                    </div>
                  ))}
                  {!effectiveSiteItems.length && (
                    <div className="flex flex-col items-center gap-2 rounded-2xl bg-white p-6 text-center text-sm text-slate-500">
                      <Inbox className="h-6 w-6 text-slate-300" />
                      {dict.editor.emptySiteData}
                    </div>
                  )}
                </div>
              </div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{dict.editor.allRecords}</p>
              <div className="mb-5 flex flex-wrap gap-3">
                <button onClick={() => createForSection()} className="rounded-full bg-gp-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-gp-navy">
                  {activeSection.singleton ? dict.editor.editSingleton : dict.editor.createRecord}
                </button>
                {activeSection.id === 'texts' && pagePresetSlugs.map((slug) => (
                  <button key={slug} onClick={() => createForSection(slug, dict.pagePresets[slug])} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
                    {dict.pagePresets[slug]}
                  </button>
                ))}
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-100">
                {sectionItems.map((item) => (
                  <div key={item.id} className="grid gap-3 border-b border-slate-100 p-4 transition last:border-b-0 hover:bg-gp-sky/40 md:grid-cols-[1fr_auto_auto] md:items-center">
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                        <span>{dict.typeLabels[item.type]}</span>
                        <span>·</span>
                        <span>{item.slug}</span>
                        <StatusPill status={item.status} dict={dict} />
                      </div>
                    </div>
                    <button onClick={() => setSelected(item)} className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-gp-blue transition hover:bg-gp-sky">
                      <Pencil className="h-4 w-4" /> {dict.editor.edit}
                    </button>
                    <button onClick={() => deleteContent(item.id)} className="flex items-center justify-center gap-2 rounded-full border border-red-200/70 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-700">
                      <Trash2 className="h-4 w-4" /> {dict.editor.delete}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{dict.editor.editableVersion}</p>
            <ContentForm
              key={selected?.id ?? 'new'}
              selected={selected}
              sectionId={activeSection.id}
              activeType={activeSection.type}
              coverMediaId={coverMediaId}
              setCoverMediaId={setCoverMediaId}
              galleryMediaIds={galleryMediaIds}
              selectedGalleryIds={selectedGalleryIds}
              setGalleryMediaIds={setGalleryMediaIds}
              media={media}
              onSubmit={submitContent}
              dict={dict}
            />
            </div>
          </div>
        )}

        {activeSection.id === 'media' && (
          <section className="rounded-[2rem] bg-white p-6 shadow-premium">
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gp-forest">{dict.media.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-semibold">{dict.media.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{dict.media.subtitle}</p>
            </div>
            <form onSubmit={upload} className="mb-6 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
              <input name="file" type="file" accept="image/*,video/*,.pdf,.doc,.docx" required className={inputClass} />
              <input name="alt" placeholder={dict.media.altPlaceholder} className={inputClass} />
              <select name="folder" className={inputClass}>
                <option value="images">{dict.media.folderPhoto}</option>
                <option value="videos">{dict.media.folderVideo}</option>
                <option value="documents">{dict.media.folderDocs}</option>
              </select>
              <button className="rounded-full bg-gp-blue px-6 py-3 font-semibold text-white transition hover:bg-gp-navy">{dict.media.upload}</button>
            </form>
            <div className="grid gap-4 md:grid-cols-4">
              {media.map((file) => (
                <div key={file.id} className="rounded-2xl border border-slate-100 p-4 shadow-sm transition hover:shadow-premium">
                  {file.mimeType.startsWith('image/') ? (
                    <img src={file.url} alt={file.alt || file.originalName} className="h-32 w-full rounded-xl object-cover" />
                  ) : file.mimeType.startsWith('video/') ? (
                    <video className="h-32 w-full rounded-xl object-cover" controls src={file.url} />
                  ) : (
                    <div className="flex h-32 items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">{file.mimeType}</div>
                  )}
                  <p className="mt-3 truncate text-sm font-semibold">{file.originalName}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSection.id === 'applications' && (
          <section className="rounded-[2rem] bg-white p-6 shadow-premium">
            <div className="mb-5">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gp-forest">{dict.applications.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-semibold">{dict.applications.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{dict.applications.subtitle}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-100">
              {applications.map((application) => (
                <div key={application.id} className="grid gap-3 border-b border-slate-100 p-4 transition last:border-b-0 hover:bg-gp-sky/40 lg:grid-cols-[1fr_180px]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold">{application.name} · {application.phone}</p>
                      <ApplicationStatusPill status={application.status} dict={dict} />
                    </div>
                    <p className="text-sm text-slate-500">{application.email} · {application.city} · {application.serviceType}</p>
                    <p className="mt-2 text-sm text-slate-600">{application.message}</p>
                  </div>
                  <select value={application.status} onChange={(event) => updateApplication(application.id, event.target.value as ApplicationStatus)} className={`h-fit ${inputClass}`}>
                    {applicationStatuses.map((status) => <option key={status} value={status}>{dict.applicationStatusLabels[status]}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </section>
        )}
        </div>
      </div>
    </main>
  );
}

function StatusPill({ status, dict }: { status: ContentStatus; dict: AdminTranslationShape }) {
  const styles: Record<ContentStatus, string> = {
    draft: 'bg-slate-100 text-slate-500',
    published: 'bg-gp-mint text-gp-forest',
    archived: 'bg-slate-200 text-slate-500',
  };

  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>{dict.statusLabels[status]}</span>;
}

function ApplicationStatusPill({ status, dict }: { status: ApplicationStatus; dict: AdminTranslationShape }) {
  const styles: Record<ApplicationStatus, string> = {
    new: 'bg-gp-sky text-gp-blue',
    in_progress: 'bg-amber-50 text-amber-600',
    done: 'bg-gp-mint text-gp-forest',
    rejected: 'bg-red-50 text-red-600',
  };

  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>{dict.applicationStatusLabels[status]}</span>;
}

function ContentForm({
  selected,
  sectionId,
  activeType,
  coverMediaId,
  setCoverMediaId,
  galleryMediaIds,
  selectedGalleryIds,
  setGalleryMediaIds,
  media,
  onSubmit,
  dict,
}: {
  selected: ContentItem | null;
  sectionId: string;
  activeType: ContentType;
  coverMediaId: string;
  setCoverMediaId: (value: string) => void;
  galleryMediaIds: string[];
  selectedGalleryIds: Set<string>;
  setGalleryMediaIds: (value: string[]) => void;
  media: MediaFile[];
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  dict: AdminTranslationShape;
}) {
  function toggleGallery(id: string) {
    setGalleryMediaIds(selectedGalleryIds.has(id) ? galleryMediaIds.filter((item) => item !== id) : [...galleryMediaIds, id]);
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[2rem] bg-white p-6 shadow-premium">
      <h2 className="mb-5 text-xl font-semibold">{selected ? dict.form.editing : dict.form.newItem}</h2>
      <div className="grid gap-4">
        <input type="hidden" name="type" value={selected?.type ?? activeType} />
        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
          {dict.form.sectionPrefix}{dict.typeLabels[selected?.type ?? activeType]}
        </div>
        <select name="status" defaultValue={selected?.status ?? 'published'} className={inputClass}>
          {statuses.map((status) => <option key={status} value={status}>{dict.statusLabels[status]}</option>)}
        </select>
        <p className="rounded-2xl bg-gp-mint px-4 py-3 text-xs font-semibold text-gp-forest">
          {dict.form.publishedNotice}
        </p>
        <input name="locale" defaultValue={selected?.locale ?? 'ru'} className={inputClass} />
        <Field name="title" label={fieldLabel(dict, sectionId, 'title')} required defaultValue={selected?.title} />
        <Field name="slug" label={dict.form.slugLabel} defaultValue={selected?.slug} />
        <TextField name="summary" label={fieldLabel(dict, sectionId, 'summary')} defaultValue={selected?.summary} />
        <TextField name="body" label={fieldLabel(dict, sectionId, 'body')} defaultValue={selected?.body} rows="large" />
        <Field name="workItems" label={dict.form.fields.workItemsList} defaultValue={selected?.workItems?.join(', ')} />

        {sectionId === 'home' && (
          <div className="grid gap-3 md:grid-cols-2">
            <Field name="projects_count" label={dict.form.fields.home.projectsCount} defaultValue={attributeValue(selected, 'projects_count')} />
            <Field name="specialists_count" label={dict.form.fields.home.specialistsCount} defaultValue={attributeValue(selected, 'specialists_count')} />
            <Field name="landscaping_area" label={dict.form.fields.home.landscapingArea} defaultValue={attributeValue(selected, 'landscaping_area')} />
            <Field name="button_text" label={dict.form.fields.home.buttonText} defaultValue={attributeValue(selected, 'button_text')} />
            <Field name="button_link" label={dict.form.fields.home.buttonLink} defaultValue={attributeValue(selected, 'button_link')} />
            <Field name="video_background" label={dict.form.fields.home.videoBackground} defaultValue={attributeValue(selected, 'video_background')} />
          </div>
        )}

        {sectionId === 'about' && (
          <div className="grid gap-3">
            <TextField name="mission" label={dict.form.fields.about.mission} defaultValue={attributeValue(selected, 'mission')} />
            <TextField name="vision" label={dict.form.fields.about.vision} defaultValue={attributeValue(selected, 'vision')} />
            <TextField name="history_text" label={dict.form.fields.about.historyText} defaultValue={attributeValue(selected, 'history_text')} rows="large" />
          </div>
        )}

        {sectionId === 'projects' && (
          <>
            <div className="grid gap-3 md:grid-cols-2">
              <Field name="city" label={dict.form.fields.projects.city} defaultValue={selected?.city} />
              <Field name="year" label={dict.form.fields.projects.year} defaultValue={selected?.year} />
              <Field name="area" label={dict.form.fields.projects.area} defaultValue={selected?.area} />
              <Field name="category" label={dict.form.fields.projects.category} defaultValue={selected?.category} />
            </div>
            <BooleanSelect name="is_featured" label={dict.form.fields.projects.isFeatured} defaultValue={attributeValue(selected, 'is_featured', 'false')} dict={dict} />
            <Field name="featured_order" label={dict.form.fields.projects.featuredOrder} defaultValue={attributeValue(selected, 'featured_order')} />
            <div className="grid gap-3 md:grid-cols-2">
              <Field name="before_image_url" label={dict.form.fields.projects.beforeImage} defaultValue={attributeValue(selected, 'before_image_url')} />
              <Field name="after_image_url" label={dict.form.fields.projects.afterImage} defaultValue={attributeValue(selected, 'after_image_url')} />
            </div>
          </>
        )}

        {['services', 'gallery', 'shopCategories', 'shop'].includes(sectionId) && (
          <div className="grid gap-3 md:grid-cols-2">
            {sectionId === 'gallery' && <Field name="category" label={dict.form.fields.shared.category} defaultValue={selected?.category} />}
            {sectionId === 'shop' && <Field name="price" label={dict.form.fields.shared.price} defaultValue={attributeValue(selected, 'price')} />}
            {sectionId === 'shop' && <Field name="category_id" label={dict.form.fields.shared.categoryId} defaultValue={attributeValue(selected, 'category_id')} />}
            {sectionId === 'shop' && <BooleanSelect name="is_popular" label={dict.form.fields.shared.isPopular} defaultValue={attributeValue(selected, 'is_popular', 'false')} dict={dict} />}
            {sectionId !== 'gallery' && <BooleanSelect name="is_active" label={dict.form.fields.shared.isActive} defaultValue={attributeValue(selected, 'is_active', 'true')} dict={dict} />}
            <Field name="order_index" label={dict.form.fields.shared.orderIndex} defaultValue={attributeValue(selected, 'order_index')} />
          </div>
        )}

        {sectionId === 'apps' && (
          <div className="grid gap-3">
            <Field name="category" label={dict.form.fields.apps.category} defaultValue={selected?.category} />
            <Field name="features" label={dict.form.fields.apps.features} defaultValue={stringListAttributeValue(selected, 'features')} />
            <Field name="app_store_link" label={dict.form.fields.apps.appStoreLink} defaultValue={attributeValue(selected, 'app_store_link')} />
            <Field name="google_play_link" label={dict.form.fields.apps.googlePlayLink} defaultValue={attributeValue(selected, 'google_play_link')} />
            <Field name="web_link" label={dict.form.fields.apps.webLink} defaultValue={attributeValue(selected, 'web_link')} />
            <Field name="qr_code" label={dict.form.fields.apps.qrCode} defaultValue={attributeValue(selected, 'qr_code')} />
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.form.fields.apps.status}</span>
              <select name="app_status" defaultValue={attributeValue(selected, 'status', 'active')} className={inputClass}>
                <option value="active">{dict.form.fields.apps.statusActive}</option>
                <option value="development">{dict.form.fields.apps.statusDevelopment}</option>
              </select>
            </label>
            <Field name="order_index" label={dict.form.fields.apps.orderIndex} defaultValue={attributeValue(selected, 'order_index')} />
          </div>
        )}

        {sectionId === 'contacts' && (
          <div className="grid gap-3 md:grid-cols-2">
            <Field name="phone" label={dict.form.fields.contacts.phone} defaultValue={attributeValue(selected, 'phone')} />
            <Field name="email" label={dict.form.fields.contacts.email} defaultValue={attributeValue(selected, 'email')} />
            <Field name="address" label={dict.form.fields.contacts.address} defaultValue={attributeValue(selected, 'address')} />
            <Field name="map_link" label={dict.form.fields.contacts.mapLink} defaultValue={attributeValue(selected, 'map_link')} />
            <Field name="instagram" label={dict.form.fields.contacts.instagram} defaultValue={attributeValue(selected, 'instagram')} />
            <Field name="whatsapp" label={dict.form.fields.contacts.whatsapp} defaultValue={attributeValue(selected, 'whatsapp')} />
            <Field name="telegram" label={dict.form.fields.contacts.telegram} defaultValue={attributeValue(selected, 'telegram')} />
            <Field name="tiktok" label={dict.form.fields.contacts.tiktok} defaultValue={attributeValue(selected, 'tiktok')} />
            <Field name="youtube" label={dict.form.fields.contacts.youtube} defaultValue={attributeValue(selected, 'youtube')} />
            <Field name="two_gis_link" label={dict.form.fields.contacts.twoGisLink} defaultValue={attributeValue(selected, 'two_gis_link')} />
          </div>
        )}

        {sectionId === 'news' && (
          <BooleanSelect name="is_published" label={dict.form.fields.news.isPublished} defaultValue={attributeValue(selected, 'is_published', 'true')} dict={dict} />
        )}

        {sectionId === 'timeline' && (
          <div className="grid gap-3">
            <Field name="achievements" label={dict.form.fields.timeline.achievements} defaultValue={stringListAttributeValue(selected, 'achievements')} />
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.form.fields.timeline.template}</span>
              <select name="template" defaultValue={attributeValue(selected, 'template', 'media-left')} className={inputClass}>
                <option value="media-left">media-left</option>
                <option value="media-right">media-right</option>
              </select>
            </label>
          </div>
        )}

        {sectionId === 'partners' && (
          <Field name="link" label={dict.form.fields.partners.link} defaultValue={attributeValue(selected, 'link')} />
        )}

        {sectionId === 'cities' && (
          <div className="grid gap-3 md:grid-cols-2">
            <Field name="lat" label={dict.form.fields.cities.lat} defaultValue={attributeValue(selected, 'lat')} />
            <Field name="lng" label={dict.form.fields.cities.lng} defaultValue={attributeValue(selected, 'lng')} />
            <Field name="category" label={dict.form.fields.cities.region} defaultValue={selected?.category} />
          </div>
        )}

        <input type="hidden" name="attributes" value={JSON.stringify(selected?.attributes ?? {})} />
        {sectionId === 'seo' ? (
          <div className="grid gap-3">
            <Field name="seo_title" label={dict.form.fields.seo.title} defaultValue={selected?.seo?.title} />
            <TextField name="seo_description" label={dict.form.fields.seo.description} defaultValue={selected?.seo?.description} />
            <Field name="seo_keywords" label={dict.form.fields.seo.keywords} defaultValue={selected?.seo?.keywords?.join(', ')} />
          </div>
        ) : (
          <input type="hidden" name="seo" value={JSON.stringify(selected?.seo ?? {})} />
        )}

        <div>
          <p className="mb-3 text-sm font-semibold text-slate-500">{dict.form.mainMedia}</p>
          <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
            <button
              type="button"
              onClick={() => setCoverMediaId('')}
              className={`flex h-20 items-center justify-center rounded-xl border-2 text-xs font-semibold transition ${
                coverMediaId === '' ? 'border-gp-blue bg-gp-sky text-gp-blue' : 'border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-300'
              }`}
            >
              {dict.form.noMainMedia}
            </button>
            {media.map((file) => (
              <button
                type="button"
                key={file.id}
                onClick={() => setCoverMediaId(file.id)}
                title={file.originalName}
                className={`relative h-20 overflow-hidden rounded-xl ring-2 transition ${
                  coverMediaId === file.id ? 'ring-gp-blue' : 'ring-transparent hover:ring-slate-300'
                }`}
              >
                {file.mimeType.startsWith('image/') ? (
                  <img src={file.url} alt={file.alt || file.originalName} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-slate-100 px-1 text-center text-[10px] text-slate-500">{file.originalName}</div>
                )}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold text-slate-500">{dict.form.gallery}</p>
          <div className="grid max-h-64 grid-cols-3 gap-2 overflow-auto rounded-2xl border border-slate-200 p-3 md:grid-cols-4">
            {media.map((file) => {
              const isSelected = selectedGalleryIds.has(file.id);
              return (
                <button
                  type="button"
                  key={file.id}
                  onClick={() => toggleGallery(file.id)}
                  title={file.originalName}
                  className={`relative h-20 overflow-hidden rounded-xl ring-2 transition ${
                    isSelected ? 'ring-gp-blue' : 'ring-transparent hover:ring-slate-300'
                  }`}
                >
                  {file.mimeType.startsWith('image/') ? (
                    <img src={file.url} alt={file.alt || file.originalName} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-slate-100 px-1 text-center text-[10px] text-slate-500">{file.originalName}</div>
                  )}
                  {isSelected && (
                    <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gp-blue text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <button className="rounded-full bg-gp-blue px-6 py-4 font-semibold text-white transition hover:bg-gp-navy">{dict.form.save}</button>
      </div>
    </form>
  );
}

function parseJson(value: string) {
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}

function siteItemsForSection(section: AdminSection, publicItems: ContentItem[]) {
  if (!section.type) {
    return [];
  }

  if (publicItems.length) {
    return publicItems;
  }

  const fallback = fallbackForSection(section);

  return fallback.length ? fallback : fallbackContent(section.type);
}

function fallbackForSection(section: AdminSection): ContentItem[] {
  const base = {
    id: `site-fallback-${section.id}`,
    type: section.type ?? 'page',
    status: 'published',
    locale: 'ru',
    slug: section.singleton?.slug ?? section.id,
  } satisfies Partial<ContentItem>;

  if (section.id === 'home') {
    return [
      {
        ...base,
        type: 'banner',
        title: 'GP Group создает технологичную зеленую среду для городов и бизнеса',
        summary: 'Услуги, реализованные проекты, мобильные приложения, магазин и цифровой сервис в единой CMS-системе.',
        category: 'Корпоративный портал премиального уровня',
        attributes: {
          projects_count: '120+',
          specialists_count: '65+',
          landscaping_area: '450 000 м²',
          button_text: 'Наши проекты',
          button_link: '#проекты',
        },
      } as ContentItem,
    ];
  }

  if (section.id === 'about') {
    return [
      {
        ...base,
        type: 'page',
        title: 'Надежная сервисная экосистема для объектов любого масштаба',
        summary: 'История, миссия, ценности, команда, сертификаты, партнеры и подход к работе управляются через CMS.',
        category: 'О компании',
        attributes: {
          mission: '',
          vision: '',
          history_text: '',
        },
      } as ContentItem,
    ];
  }

  if (section.id === 'contacts') {
    return [
      {
        ...base,
        type: 'contact',
        title: 'Контакты',
        summary: 'Контактные данные и форма заявки подключены к backend.',
        attributes: {
          phone: '+7 700 000 00 00',
          email: 'info@gpservice.kz',
          address: 'Казахстан',
        },
      } as ContentItem,
    ];
  }

  return [];
}

function sourceLabel(item: ContentItem, dict: AdminTranslationShape) {
  return item.id.startsWith('site-fallback-') || item.id.startsWith('fallback-') ? dict.editor.fallbackSource : dict.editor.dbSource;
}

function buildAttributes(sectionId: string, form: FormData) {
  const base = parseJson(String(form.get('attributes') || '{}'));
  const fieldsBySection: Record<string, string[]> = {
    home: ['projects_count', 'specialists_count', 'landscaping_area', 'button_text', 'button_link', 'video_background'],
    about: ['mission', 'vision', 'history_text'],
    services: ['order_index', 'is_active'],
    projects: ['is_featured', 'featured_order', 'before_image_url', 'after_image_url'],
    gallery: ['order_index'],
    apps: ['features', 'app_store_link', 'google_play_link', 'web_link', 'qr_code', 'status', 'order_index'],
    shopCategories: ['order_index', 'is_active'],
    shop: ['price', 'category_id', 'is_popular', 'is_active', 'order_index'],
    news: ['is_published'],
    contacts: ['phone', 'email', 'address', 'map_link', 'instagram', 'whatsapp', 'telegram', 'tiktok', 'youtube', 'two_gis_link'],
    timeline: ['achievements', 'template'],
    partners: ['link'],
    cities: ['lat', 'lng'],
  };

  const commaListFields = new Set(['features', 'achievements']);

  for (const field of fieldsBySection[sectionId] ?? []) {
    const formField = field === 'status' && sectionId === 'apps' ? 'app_status' : field;
    const value = form.get(formField);

    if (value !== null && String(value).trim() !== '') {
      base[field] = commaListFields.has(field)
        ? String(value)
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
        : normalizeAttributeValue(String(value));
    }
  }

  if (sectionId === 'home') {
    base.stats = [
      { value: String(base.projects_count ?? ''), label: 'проектов' },
      { value: String(base.specialists_count ?? ''), label: 'специалистов' },
      { value: String(base.landscaping_area ?? ''), label: 'озеленения' },
    ].filter((item) => item.value);
  }

  return base;
}

function buildSeo(sectionId: string, form: FormData) {
  if (sectionId !== 'seo') {
    return parseJson(String(form.get('seo') || '{}'));
  }

  return {
    title: String(form.get('seo_title') || ''),
    description: String(form.get('seo_description') || ''),
    keywords: String(form.get('seo_keywords') || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean),
  };
}

function defaultAttributes(sectionId: string) {
  if (sectionId === 'home') {
    return {
      projects_count: '',
      specialists_count: '',
      landscaping_area: '',
      other_stats: [],
      button_text: 'Наши проекты',
      button_link: '#проекты',
    };
  }

  if (sectionId === 'services' || sectionId === 'shopCategories' || sectionId === 'shop') {
    return {
      order_index: 0,
      is_active: true,
    };
  }

  if (sectionId === 'apps') {
    return {
      status: 'active',
      order_index: 0,
    };
  }

  return {};
}

function normalizeAttributeValue(value: string) {
  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  if (value !== '' && !Number.isNaN(Number(value))) {
    return Number(value);
  }

  return value;
}

function attributeValue(item: ContentItem | null, key: string, fallback = '') {
  const value = item?.attributes?.[key];

  if (value === undefined || value === null) {
    return fallback;
  }

  return String(value);
}

function stringListAttributeValue(item: ContentItem | null, key: string) {
  const value = item?.attributes?.[key];

  return Array.isArray(value) ? value.map(String).join(', ') : '';
}

function fieldLabel(dict: AdminTranslationShape, sectionId: string, field: 'title' | 'summary' | 'body') {
  const perSection: Record<string, Partial<{ title: string; summary: string; body: string }>> = {
    home: dict.form.fields.home,
    about: dict.form.fields.about,
    apps: dict.form.fields.apps,
    shop: dict.form.fields.shop,
    shopCategories: dict.form.fields.shopCategories,
    news: dict.form.fields.news,
    timeline: dict.form.fields.timeline,
    faq: dict.form.fields.faq,
  };

  return (
    perSection[sectionId]?.[field] ??
    (field === 'title' ? dict.form.fields.titleDefault : field === 'summary' ? dict.form.fields.summaryDefault : dict.form.fields.bodyDefault)
  );
}

function Field({
  name,
  label,
  defaultValue,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-slate-500">{label}</span>
      <input
        name={name}
        required={required}
        defaultValue={defaultValue}
        className={inputClass}
      />
    </label>
  );
}

function TextField({
  name,
  label,
  defaultValue,
  rows = 'base',
}: {
  name: string;
  label: string;
  defaultValue?: string;
  rows?: 'base' | 'large';
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-slate-500">{label}</span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        className={`${rows === 'large' ? 'min-h-32' : 'min-h-20'} ${inputClass}`}
      />
    </label>
  );
}

function BooleanSelect({
  name,
  label,
  defaultValue,
  dict,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  dict: AdminTranslationShape;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-semibold text-slate-500">{label}</span>
      <select name={name} defaultValue={defaultValue ?? 'true'} className={inputClass}>
        <option value="true">{dict.form.fields.booleanYes}</option>
        <option value="false">{dict.form.fields.booleanNo}</option>
      </select>
    </label>
  );
}
