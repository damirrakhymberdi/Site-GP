import { ContentItem } from '../types/cms';

export type SectionCopy = {
  eyebrow: string;
  title: string;
  text: string;
};

export function bySlug(items: ContentItem[], slug: string) {
  return items.find((item) => item.slug === slug);
}

// Every key any admin section writes via `fieldsBySection` in AdminDashboard.tsx —
// these are control/config fields, not visitor-facing specs, so the public
// "Характеристики" panel on DetailPage.tsx must never display them.
const internalAttributeKeys = new Set([
  'projects_count',
  'specialists_count',
  'landscaping_area',
  'button_text',
  'button_link',
  'video_background',
  'stats',
  'mission',
  'vision',
  'history_text',
  'order_index',
  'is_active',
  'is_featured',
  'featured_order',
  'before_image_url',
  'after_image_url',
  'features',
  'app_store_link',
  'google_play_link',
  'web_link',
  'qr_code',
  'status',
  'price',
  'category_id',
  'is_popular',
  'is_published',
  'phone',
  'email',
  'address',
  'map_link',
  'instagram',
  'whatsapp',
  'telegram',
  'tiktok',
  'youtube',
  'two_gis_link',
  'achievements',
  'template',
  'link',
  'lat',
  'lng',
  'role',
]);

export function visibleAttributes(item: ContentItem | null | undefined) {
  return Object.entries(item?.attributes ?? {}).filter(([key]) => !internalAttributeKeys.has(key));
}

export function sectionCopy(items: ContentItem[], slug: string, fallback: SectionCopy): SectionCopy {
  const item = bySlug(items, slug);

  return {
    eyebrow: item?.category || fallback.eyebrow,
    title: item?.title || fallback.title,
    text: item?.summary || item?.body || fallback.text,
  };
}

export type ContactFields = {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  telegram: string;
  tiktok: string;
  youtube: string;
  two_gis_link: string;
};

export function contactFields(items: ContentItem[], fallback: Partial<ContactFields> = {}): ContactFields {
  const attrs = items[0]?.attributes ?? {};
  const pick = (key: keyof ContactFields) => {
    const value = attrs[key];
    return value === undefined || value === null || value === '' ? fallback[key] ?? '' : String(value);
  };

  return {
    phone: pick('phone'),
    whatsapp: pick('whatsapp'),
    email: pick('email'),
    address: pick('address'),
    instagram: pick('instagram'),
    telegram: pick('telegram'),
    tiktok: pick('tiktok'),
    youtube: pick('youtube'),
    two_gis_link: pick('two_gis_link'),
  };
}

export function stringListAttribute(item: ContentItem | undefined, key: string, fallback: string[]) {
  const value = item?.attributes?.[key];

  if (Array.isArray(value)) {
    return value.map(String).filter(Boolean);
  }

  return fallback;
}

export function statListAttribute(
  item: ContentItem | undefined,
  key: string,
  fallback: Array<{ value: string; label: string }>,
) {
  const value = item?.attributes?.[key];

  if (!Array.isArray(value)) {
    return fallback;
  }

  return value
    .map((entry) => {
      if (!entry || typeof entry !== 'object') {
        return null;
      }

      const record = entry as Record<string, unknown>;

      return {
        value: String(record.value ?? ''),
        label: String(record.label ?? ''),
      };
    })
    .filter((entry): entry is { value: string; label: string } => Boolean(entry?.value && entry.label));
}
