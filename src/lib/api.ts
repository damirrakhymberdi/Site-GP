import { Application, ContentItem, ContentStatus, ContentType, LoginResponse, MediaFile } from '../types/cms';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';
const TOKEN_KEY = 'gp_admin_token';

type QueryParams = Record<string, string | undefined>;

function buildUrl(path: string, params?: QueryParams) {
  const url = new URL(`${API_URL}${path}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

async function request<T>(path: string, options: RequestInit = {}, params?: QueryParams): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers);

  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(buildUrl(path, params), {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export const api = {
  content(type?: ContentType, locale = 'ru') {
    return request<ContentItem[]>('/content', {}, { type, locale });
  },
  contentItem(identifier: string, type?: ContentType, locale = 'ru') {
    return request<ContentItem>(`/content/${identifier}`, {}, { type, locale });
  },
  login(email: string, password: string) {
    return request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
  cmsContent(filters: { type?: ContentType; status?: ContentStatus; locale?: string } = {}) {
    return request<ContentItem[]>('/cms/content', {}, filters);
  },
  createContent(payload: Partial<ContentItem> & { title: string; slug: string; type: ContentType }) {
    return request<ContentItem>('/cms/content', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  updateContent(id: string, payload: Partial<ContentItem> & { galleryMedia?: unknown[] }) {
    return request<ContentItem>(`/cms/content/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  deleteContent(id: string) {
    return request<{ removed: boolean; id: string }>(`/cms/content/${id}`, {
      method: 'DELETE',
    });
  },
  media() {
    return request<MediaFile[]>('/media');
  },
  uploadMedia(formData: FormData) {
    return request<MediaFile>('/media/upload', {
      method: 'POST',
      body: formData,
    });
  },
  createApplication(payload: {
    name: string;
    phone: string;
    email?: string;
    message?: string;
    serviceType?: string;
    city?: string;
    resume?: File;
  }) {
    const { resume, ...rest } = payload;

    if (resume) {
      const form = new FormData();
      Object.entries({ ...rest, source: 'website' }).forEach(([key, value]) => {
        if (value !== undefined) form.append(key, String(value));
      });
      form.append('resume', resume);

      return request<Application>('/applications', {
        method: 'POST',
        body: form,
      });
    }

    return request<Application>('/applications', {
      method: 'POST',
      body: JSON.stringify({ ...rest, source: 'website' }),
    });
  },
  applications() {
    return request<Application[]>('/cms/applications');
  },
  updateApplication(id: string, payload: Partial<Application>) {
    return request<Application>(`/cms/applications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
};
