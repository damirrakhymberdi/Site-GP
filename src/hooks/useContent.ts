import { useEffect, useState } from 'react';
import { Locale } from '../i18n/translations';
import { api } from '../lib/api';
import { fallbackContent, fallbackItem } from '../lib/fallbackContent';
import { ContentItem, ContentType } from '../types/cms';

function hasMedia(item: ContentItem) {
  return Boolean(item.coverMedia || item.mediaItems?.length);
}

// Contact details (phone/WhatsApp/email/address/socials) are the same
// regardless of UI language, unlike page copy — so unlike other types, it's
// safe (and necessary) to borrow the whole `attributes` bag from `ru`, not
// just media.
const LOCALE_INDEPENDENT_ATTRIBUTE_TYPES = new Set<ContentType>(['contact']);

function needsAttributesMerge(item: ContentItem, type?: ContentType) {
  return Boolean(type && LOCALE_INDEPENDENT_ATTRIBUTE_TYPES.has(type)) && !Object.keys(item.attributes ?? {}).length;
}

function withRuFallback(item: ContentItem, type: ContentType | undefined, ruMatch?: ContentItem): ContentItem {
  if (!ruMatch) {
    return item;
  }

  const withMedia = hasMedia(item)
    ? item
    : {
        ...item,
        coverMedia: ruMatch.coverMedia,
        coverMediaId: ruMatch.coverMediaId,
        mediaItems: ruMatch.mediaItems,
        gallery: item.gallery?.length ? item.gallery : ruMatch.gallery,
        videoUrls: item.videoUrls?.length ? item.videoUrls : ruMatch.videoUrls,
      };

  return needsAttributesMerge(withMedia, type) ? { ...withMedia, attributes: ruMatch.attributes } : withMedia;
}

// A content type is often only partially seeded in the DB (e.g. 4 of 8
// services created so far) — treat DB rows as authoritative per-slug and fill
// in any slug the DB doesn't have yet from the fallback catalog, instead of
// discarding the whole fallback list the moment a single real row exists.
function mergeWithFallback(dbItems: ContentItem[], fallbackItems: ContentItem[]): ContentItem[] {
  const dbSlugs = new Set(dbItems.map((item) => item.slug));
  return [...dbItems, ...fallbackItems.filter((item) => !dbSlugs.has(item.slug))];
}

// Real seeded photos/videos generally only exist on `ru` records today; kz/en
// records (real or fallback) render as bare placeholders otherwise even though
// the same visual asset should apply regardless of language.
async function withRuMediaFallback(items: ContentItem[], type: ContentType | undefined, locale: Locale): Promise<ContentItem[]> {
  if (locale === 'ru' || !items.some((item) => !hasMedia(item) || needsAttributesMerge(item, type))) {
    return items;
  }

  try {
    const ruItems = await api.content(type, 'ru');
    const ruBySlug = new Map(ruItems.map((item) => [item.slug, item]));

    return items.map((item) => withRuFallback(item, type, ruBySlug.get(item.slug)));
  } catch {
    return items;
  }
}

export function useContent(type?: ContentType, locale: Locale = 'ru') {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);

    async function load() {
      try {
        const data = await api.content(type, locale);
        const merged = mergeWithFallback(data, fallbackContent(type, locale));
        const resolved = await withRuMediaFallback(merged, type, locale);

        if (!cancelled) {
          setItems(resolved);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setItems(fallbackContent(type, locale));
          setError((err as Error).message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [type, locale]);

  return { items, loading, error };
}

export function useContentItem(identifier: string | undefined, type?: ContentType, locale: Locale = 'ru') {
  const [item, setItem] = useState<ContentItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!identifier) {
      setItem(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    setLoading(true);

    async function load() {
      try {
        const data = await api.contentItem(identifier as string, type, locale);
        let resolved = data;

        if (locale !== 'ru' && (!hasMedia(resolved) || needsAttributesMerge(resolved, type))) {
          try {
            const ruMatch = await api.contentItem(identifier as string, type, 'ru');
            resolved = withRuFallback(resolved, type, ruMatch);
          } catch {
            // keep resolved as-is if the ru lookup fails
          }
        }

        if (!cancelled) {
          setItem(resolved);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setItem(fallbackItem(identifier as string, type, locale) ?? null);
          setError((err as Error).message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [identifier, type, locale]);

  return { item, loading, error };
}
