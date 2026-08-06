import { ArrowLeft, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { MediaBlock } from '../components/MediaBlock';
import { useContent } from '../hooks/useContent';
import { useLocale, useTranslations } from '../i18n/LocaleContext';
import { api } from '../lib/api';

function ResumeForm({ vacancyTitle }: { vacancyTitle?: string }) {
  const dict = useTranslations();
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setError(null);
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    const resume = form.get('resume');

    try {
      await api.createApplication({
        name: String(form.get('name') || ''),
        phone: String(form.get('phone') || ''),
        email: String(form.get('email') || ''),
        message: `[${dict.career.resumeTag}${vacancyTitle ? `: ${vacancyTitle}` : ''}] ${String(form.get('message') || '')}`.trim(),
        resume: resume instanceof File && resume.size > 0 ? resume : undefined,
      });

      event.currentTarget.reset();
      setStatus(dict.career.form.successStatus);
    } catch {
      setError(dict.career.form.errorStatus);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-premium lg:p-7">
      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.career.form.name}</span>
        <input name="name" required className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-gp-blue" />
      </label>
      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.career.form.phone}</span>
        <input name="phone" required className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-gp-blue" />
      </label>
      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.career.form.email}</span>
        <input name="email" type="email" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-gp-blue" />
      </label>
      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.career.form.resume}</span>
        <input name="resume" type="file" accept=".pdf,.doc,.docx" className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition file:mr-3 file:rounded-full file:border-0 file:bg-gp-sky file:px-4 file:py-2 file:text-sm file:font-semibold file:text-gp-blue" />
      </label>
      <label className="mb-5 block">
        <span className="mb-2 block text-sm font-semibold text-slate-500">{dict.career.form.message}</span>
        <textarea name="message" className="min-h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-gp-blue" />
      </label>
      {status && <p className="mb-4 rounded-2xl bg-gp-mint px-4 py-3 text-sm font-semibold text-gp-forest">{status}</p>}
      {error && <p className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}
      <button disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gp-blue px-7 py-4 font-semibold text-white transition hover:bg-gp-navy disabled:opacity-60">
        {submitting ? dict.career.form.submitting : dict.career.form.submit} <Send className="h-5 w-5" />
      </button>
    </form>
  );
}

export default function CareerPage() {
  const { locale } = useLocale();
  const dict = useTranslations();
  const vacancies = useContent('vacancy', locale);
  const [activeVacancy, setActiveVacancy] = useState<string | undefined>(undefined);

  return (
    <main className="min-h-screen bg-white font-display text-gp-ink">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold text-gp-blue">
            <ArrowLeft className="h-4 w-4" /> {dict.detail.back}
          </Link>
          <span className="rounded-full bg-gp-sky px-4 py-2 text-sm font-semibold text-gp-blue">{dict.career.eyebrow}</span>
        </div>
      </header>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-gp-forest">{dict.career.eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{dict.career.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{dict.career.text}</p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_400px]">
            <div className="grid gap-5">
              {vacancies.items.length ? (
                vacancies.items.map((item) => (
                  <div key={item.id} className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-xl font-semibold">{item.title}</h2>
                      {item.city && <span className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-600">{item.city}</span>}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-500">{item.summary || item.body}</p>
                    <button
                      type="button"
                      onClick={() => setActiveVacancy(item.title)}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-gp-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gp-navy"
                    >
                      {dict.career.applyButton}
                    </button>
                  </div>
                ))
              ) : (
                <div className="rounded-[2rem] border border-slate-100 bg-slate-50 p-8 text-center">
                  <MediaBlock label={dict.career.emptyLabel} />
                  <p className="mt-4 text-slate-500">{dict.career.emptyState}</p>
                </div>
              )}
            </div>

            <div>
              <h2 className="mb-4 text-xl font-semibold">
                {activeVacancy ? `${dict.career.form.title}: ${activeVacancy}` : dict.career.form.title}
              </h2>
              <ResumeForm vacancyTitle={activeVacancy} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
