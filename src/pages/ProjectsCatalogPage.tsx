import { ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { KazakhstanMap } from '../components/KazakhstanMap';
import { useContent } from '../hooks/useContent';
import { useLocale, useTranslations } from '../i18n/LocaleContext';
import { ProjectCard, Reveal } from './PublicHome';

export default function ProjectsCatalogPage() {
  const { locale } = useLocale();
  const dict = useTranslations();
  const projects = useContent('project', locale);
  const cities = useContent('city', locale);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const categories = useMemo(
    () => [...new Set(projects.items.map((item) => item.category).filter(Boolean) as string[])],
    [projects.items],
  );

  const filteredProjects = projects.items
    .filter((item) => !activeCategory || item.category === activeCategory)
    .filter((item) => !selectedCity || item.city === selectedCity);

  return (
    <main className="min-h-screen bg-white font-display text-gp-ink">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Link to="/" className="flex items-center gap-3 font-semibold text-gp-blue">
            <ArrowLeft className="h-4 w-4" /> {dict.detail.back}
          </Link>
          <span className="rounded-full bg-gp-sky px-4 py-2 text-sm font-semibold text-gp-blue">{dict.sections.projects.title}</span>
        </div>
      </header>

      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-gp-forest">{dict.sections.projects.eyebrow}</p>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h1 className="text-3xl font-extrabold tracking-tight text-gp-ink md:text-4xl">{dict.sections.projects.title}</h1>
              <p className="max-w-xs text-sm leading-relaxed text-slate-500 md:text-right">{dict.sections.projects.text}</p>
            </div>
          </Reveal>

          <div className="mb-8">
            <KazakhstanMap
              cities={cities.items}
              projects={projects.items}
              selectedCity={selectedCity}
              onSelectCity={setSelectedCity}
            />
          </div>

          {categories.length ? (
            <div className="mb-8 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition-all duration-150 ${
                  activeCategory === null
                    ? 'border-gp-blue bg-gp-blue text-white shadow-md shadow-gp-blue/20'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-gp-blue/30 hover:text-gp-ink'
                }`}
              >
                {dict.ui.projectFilterAll}
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl border-2 px-4 py-2 text-sm font-bold transition-all duration-150 ${
                    activeCategory === category
                      ? 'border-gp-blue bg-gp-blue text-white shadow-md shadow-gp-blue/20'
                      : 'border-slate-200 bg-white text-slate-500 hover:border-gp-blue/30 hover:text-gp-ink'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          ) : null}

          {selectedCity && (
            <button
              type="button"
              onClick={() => setSelectedCity(null)}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-gp-mint px-4 py-2 text-sm font-semibold text-gp-forest"
            >
              {selectedCity} ✕
            </button>
          )}

          <div className="grid gap-5 md:grid-cols-3">
            {filteredProjects.map((item) => (
              <ProjectCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
