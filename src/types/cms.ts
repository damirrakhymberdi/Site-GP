export type ContentType =
  | 'banner'
  | 'page'
  | 'service'
  | 'project'
  | 'gallery'
  | 'application'
  | 'product_category'
  | 'product'
  | 'news'
  | 'testimonial'
  | 'vacancy'
  | 'contact'
  | 'seo'
  | 'timeline_item'
  | 'faq'
  | 'document'
  | 'partner'
  | 'city';

export type ContentStatus = 'draft' | 'published' | 'archived';

export type MediaFile = {
  id: string;
  originalName: string;
  mimeType: string;
  size: number;
  storageKey: string;
  url: string;
  alt?: string;
  folder?: string;
  createdAt: string;
};

export type ContentMedia = {
  id: string;
  contentItemId: string;
  mediaFileId: string;
  sortOrder: number;
  type: 'image' | 'video' | 'document';
  mediaFile?: MediaFile;
};

export type ContentItem = {
  id: string;
  type: ContentType;
  status: ContentStatus;
  title: string;
  slug: string;
  summary?: string;
  body?: string;
  locale: string;
  city?: string;
  year?: string;
  area?: string;
  category?: string;
  coverMediaId?: string;
  coverMedia?: MediaFile;
  gallery?: string[];
  videoUrls?: string[];
  workItems?: string[];
  mediaItems?: ContentMedia[];
  attributes?: Record<string, unknown>;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ApplicationStatus = 'new' | 'in_progress' | 'done' | 'rejected';

export type Application = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  serviceType?: string;
  city?: string;
  status: ApplicationStatus;
  source: string;
  createdAt: string;
  updatedAt: string;
};

export type LoginResponse = {
  accessToken: string;
  user: {
    id: string;
    email: string;
    role: 'admin';
  };
};
