interface Advantage {
  title: string;
  description: string;
}

function AdvantageCard({ advantage, index }: { advantage: Advantage; index: number }) {
  return (
    <div className="relative flex h-full w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white p-7 shadow-sm sm:w-[320px] md:w-auto">
      <span className="pointer-events-none absolute right-6 top-6 text-4xl font-bold leading-none text-slate-100">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="relative mb-3 max-w-[75%] text-lg font-semibold leading-6 text-gp-ink">{advantage.title}</h3>
      <p className="relative text-sm leading-6 text-slate-500">{advantage.description}</p>
    </div>
  );
}

export function AdvantagesCarousel({ advantages }: { advantages: Advantage[] }) {
  return (
    <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:auto-rows-fr md:snap-none md:overflow-visible md:pb-0 lg:grid-cols-3">
      {advantages.map((advantage, index) => (
        <AdvantageCard key={advantage.title} advantage={advantage} index={index} />
      ))}
    </div>
  );
}
