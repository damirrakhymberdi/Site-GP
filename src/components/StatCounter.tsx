import { useEffect, useRef, useState } from 'react';

function parseStat(value: string) {
  const match = value.match(/^([\d\s]+)(.*)$/);
  if (!match) {
    return { number: null as number | null, suffix: value };
  }
  const suffix = match[2].trim();
  const needsSpace = /^[a-zA-Zа-яА-ЯёЁ]/.test(suffix);
  return { number: Number(match[1].replace(/\s/g, '')), suffix: needsSpace ? ` ${suffix}` : suffix };
}

export function StatCounter({ value, label }: { value: string; label: string }) {
  const { number, suffix } = parseStat(value);
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(number === null ? value : '0');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || number === null) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [number]);

  useEffect(() => {
    if (!started || number === null) return;
    const duration = 1200;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(number * eased).toLocaleString('ru-RU'));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, number]);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[1.5rem] border border-white bg-white/75 p-6 shadow-sm backdrop-blur"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gp-forest" />
      <p className="text-4xl font-bold tracking-tight text-gp-ink md:text-5xl">
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-sm leading-5 text-slate-500">{label}</p>
    </div>
  );
}
