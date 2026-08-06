import { useEffect } from 'react';
import { ContentItem } from '../types/cms';

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let tag = document.head.querySelector<HTMLMetaElement>(selector);

  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(property ? 'property' : 'name', name);
    document.head.appendChild(tag);
  }

  tag.content = content;
}

export function useSeo(item?: ContentItem | null, fallbackTitle = 'GP Group') {
  useEffect(() => {
    const title = item?.seo?.title || item?.title || fallbackTitle;
    const description =
      item?.seo?.description || item?.summary || 'GP Group - корпоративный портал, услуги, проекты, магазин и мобильные приложения.';
    const keywords = item?.seo?.keywords?.join(', ') || 'GP Group, приложения GP, озеленение, благоустройство, Казахстан';
    const image = item?.coverMedia?.url;

    document.title = title;
    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', 'website', true);

    if (image) {
      setMeta('og:image', image, true);
    }
  }, [fallbackTitle, item]);
}
