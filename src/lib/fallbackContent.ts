import { Locale, t } from '../i18n/translations';
import { ContentItem, ContentType } from '../types/cms';

function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll(' ', '-')
    .replace(/[^a-zа-я0-9-]/gi, '')
    .replace(/-+/g, '-');
}

export function fallbackContent(type?: ContentType, locale: Locale = 'ru'): ContentItem[] {
  const dict = t(locale);

  const items: ContentItem[] = [
    // Blank text so PublicHome's `hero?.title || dict.hero.title`-style fallbacks
    // still render the translated copy — this record exists purely so `useContent`'s
    // ru-locale media fallback has a non-empty item to attach a cover photo/video to.
    {
      id: 'fallback-banner-home-hero',
      type: 'banner' as const,
      status: 'published' as const,
      title: '',
      slug: 'home-hero',
      summary: '',
      body: '',
      locale,
    },
    // Same reasoning as the hero banner above: phone/WhatsApp/email/address are
    // the same regardless of UI language, but real data is only seeded for `ru` —
    // this blank record exists so `useContent`'s ru fallback has something to merge
    // `attributes` into for kz/en.
    {
      id: 'fallback-contact-contacts',
      type: 'contact' as const,
      status: 'published' as const,
      title: '',
      slug: 'contacts',
      summary: '',
      body: '',
      locale,
    },
    ...dict.data.services.map((service) => ({
      id: `fallback-service-${service.slug}`,
      type: 'service' as const,
      status: 'published' as const,
      title: service.title,
      slug: service.slug,
      summary: service.description,
      body: service.description,
      locale,
      seo: {
        title: `${service.title} | GP Group`,
        description: service.description,
      },
    })),
    ...dict.data.projects.map((project) => ({
      id: `fallback-project-${slugify(project.title)}`,
      type: 'project' as const,
      status: 'published' as const,
      title: project.title,
      slug: slugify(project.title),
      summary: project.description,
      body: project.description,
      locale,
      city: project.city,
      year: project.year,
      area: project.area,
      category: project.category,
      workItems: project.works,
      attributes: {
        duration: project.duration,
      },
      seo: {
        title: `${project.title} | GP Group`,
        description: project.description,
      },
    })),
    ...dict.data.news.map((item) => ({
      id: `fallback-news-${slugify(item)}`,
      type: 'news' as const,
      status: 'published' as const,
      title: item,
      slug: slugify(item),
      summary: item,
      body: item,
      locale,
    })),
    ...dict.data.testimonials.map((testimonial) => ({
      id: `fallback-testimonial-${slugify(testimonial.name)}`,
      type: 'testimonial' as const,
      status: 'published' as const,
      title: testimonial.name,
      slug: slugify(testimonial.name),
      summary: testimonial.text,
      body: testimonial.text,
      locale,
      attributes: {
        role: testimonial.role,
      },
    })),
    ...dict.data.applications.map((app, index) => ({
      id: `fallback-application-${app.slug}`,
      type: 'application' as const,
      status: 'published' as const,
      title: app.title,
      slug: app.slug,
      summary: app.summary,
      body: app.body,
      locale,
      category: app.category,
      attributes: {
        features: app.features,
        status: 'active',
        order_index: index + 1,
      },
    })),
    ...dict.data.timeline.map((slide, index) => ({
      id: `fallback-timeline-${slugify(slide.period)}-${index}`,
      type: 'timeline_item' as const,
      status: 'published' as const,
      title: slide.title,
      slug: `${slugify(slide.period)}-${index}`,
      summary: slide.period,
      body: slide.text,
      locale,
      attributes: {
        achievements: slide.achievements,
        template: index % 2 === 0 ? 'media-left' : 'media-right',
      },
    })),
    ...dict.data.faq.map((entry, index) => ({
      id: `fallback-faq-${slugify(entry.question)}-${index}`,
      type: 'faq' as const,
      status: 'published' as const,
      title: entry.question,
      slug: `${slugify(entry.question)}-${index}`,
      summary: entry.answer,
      body: entry.answer,
      locale,
      category: entry.category,
    })),
    ...dict.data.documents.map((doc, index) => ({
      id: `fallback-document-${slugify(doc.title)}-${index}`,
      type: 'document' as const,
      status: 'published' as const,
      title: doc.title,
      slug: `${slugify(doc.title)}-${index}`,
      locale,
      category: doc.category,
    })),
    ...dict.data.partners.map((partner, index) => ({
      id: `fallback-partner-${slugify(partner.name)}-${index}`,
      type: 'partner' as const,
      status: 'published' as const,
      title: partner.name,
      slug: `${slugify(partner.name)}-${index}`,
      locale,
      attributes: {
        link: partner.link,
      },
    })),
  ];

  return type ? items.filter((item) => item.type === type) : items;
}

export function fallbackItem(slug: string, type?: ContentType, locale: Locale = 'ru') {
  return fallbackContent(type, locale).find((item) => item.slug === slug || item.id === slug);
}
