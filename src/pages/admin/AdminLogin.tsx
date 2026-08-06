import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ta } from '../../i18n/adminTranslations';
import { useLocale } from '../../i18n/LocaleContext';
import { Locale } from '../../i18n/translations';
import { api, getToken, setToken } from '../../lib/api';

const locales: Locale[] = ['ru', 'kz', 'en'];

export default function AdminLogin() {
  const navigate = useNavigate();
  const { locale, setLocale } = useLocale();
  const dict = ta(locale);
  const [error, setError] = useState<string | null>(null);

  if (getToken()) {
    return <Navigate to="/admin" replace />;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = new FormData(event.currentTarget);

    try {
      const response = await api.login(String(form.get('email')), String(form.get('password')));
      setToken(response.accessToken);
      navigate('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : dict.login.defaultError);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gp-navy via-gp-ink to-black px-5 py-16 font-display">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-premium">
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gp-blue text-lg font-bold text-white">GP</span>
          <div className="flex h-9 items-center gap-1 rounded-full border border-slate-200 bg-white px-1">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  locale === code ? 'bg-gp-blue text-white shadow-sm' : 'text-slate-500 hover:text-gp-blue'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">GP CMS</p>
        <h1 className="mt-3 text-3xl font-semibold text-gp-ink">{dict.login.title}</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">{dict.login.subtitle}</p>
        <label className="mt-8 block">
          <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.login.emailLabel}</span>
          <input name="email" type="email" required className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-gp-blue focus:ring-2 focus:ring-gp-blue/20" />
        </label>
        <label className="mt-4 block">
          <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.login.passwordLabel}</span>
          <input name="password" type="password" required className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-gp-blue focus:ring-2 focus:ring-gp-blue/20" />
        </label>
        {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}
        <button className="mt-6 w-full rounded-full bg-gp-blue px-6 py-4 font-semibold text-white transition hover:bg-gp-navy">
          {dict.login.submit}
        </button>
      </form>
    </main>
  );
}
