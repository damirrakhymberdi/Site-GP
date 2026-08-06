import { CheckCircle2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MediaBlock } from './MediaBlock';
import { ContentItem } from '../types/cms';

const AUTOPLAY_MS = 5000;
const FADE_MS = 300;

export function TimelineSlider({ items, mediaLabel }: { items: ContentItem[]; mediaLabel: (title: string) => string }) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function goTo(index: number) {
    if (animating || index === active || count <= 1) {
      return;
    }

    setAnimating(true);
    setTimeout(() => {
      setActive(index);
      setAnimating(false);
    }, FADE_MS);
  }

  useEffect(() => {
    if (count <= 1) {
      return undefined;
    }

    timerRef.current = setTimeout(() => {
      goTo((active + 1) % count);
    }, AUTOPLAY_MS);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, animating, count]);

  if (!count) {
    return null;
  }

  const item = items[active];
  const achievements = Array.isArray(item.attributes?.achievements) ? (item.attributes!.achievements as string[]) : [];
  const mediaLeft = item.attributes?.template === 'media-left';
  const period = item.summary || item.year;

  return (
    <div>
      <div
        className="grid gap-8 transition-all duration-300 md:grid-cols-2 md:gap-14 md:items-center"
        style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(10px)' : 'translateY(0)' }}
      >
        <div className={mediaLeft ? 'md:order-1' : 'md:order-2'}>
          <div className="relative overflow-hidden rounded-[2rem]">
            <MediaBlock item={item} label={mediaLabel(item.title)} tall />
            {period && (
              <div className="absolute left-5 top-5 rounded-xl bg-white/90 px-4 py-2 backdrop-blur-sm">
                <span className="text-2xl font-black tracking-tight text-gp-blue">{period}</span>
              </div>
            )}
          </div>
        </div>
        <div className={`flex flex-col gap-5 ${mediaLeft ? 'md:order-2' : 'md:order-1'}`}>
          <div>
            {period && <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gp-forest">{period}</p>}
            <h3 className="mb-3 text-2xl font-extrabold leading-tight tracking-tight text-gp-ink md:text-3xl">{item.title}</h3>
            <p className="text-sm leading-relaxed text-slate-500">{item.body}</p>
          </div>
          {achievements.length ? (
            <div className="flex flex-col gap-2.5">
              {achievements.map((achievement) => (
                <div key={achievement} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gp-sky">
                    <CheckCircle2 className="h-3 w-3 text-gp-blue" />
                  </span>
                  <span className="text-sm font-semibold text-gp-ink">{achievement}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {count > 1 && (
        <>
          <div className="mt-12 flex items-center justify-center gap-2">
            {items.map((slideItem, index) => (
              <button key={slideItem.id} type="button" onClick={() => goTo(index)} aria-label={slideItem.title}>
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    index === active ? 'w-7 bg-gp-blue' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="mx-auto mt-4 h-px max-w-xs overflow-hidden rounded-full bg-slate-200">
            <div
              key={active}
              className="h-full rounded-full bg-gp-blue"
              style={!animating ? { animation: `timeline-progress ${AUTOPLAY_MS}ms linear` } : { width: 0 }}
            />
          </div>
        </>
      )}
    </div>
  );
}
