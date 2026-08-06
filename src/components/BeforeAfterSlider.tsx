import { useRef, useState } from 'react';

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  beforeLabel,
  afterLabel,
}: {
  beforeUrl?: string;
  afterUrl?: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  if (!beforeUrl || !afterUrl) {
    return null;
  }

  function updateFromClientX(clientX: number) {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, ratio)));
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] w-full select-none overflow-hidden rounded-[2rem] shadow-premium md:h-[420px]"
      onMouseDown={(event) => {
        dragging.current = true;
        updateFromClientX(event.clientX);
      }}
      onMouseMove={(event) => {
        if (dragging.current) updateFromClientX(event.clientX);
      }}
      onMouseUp={() => {
        dragging.current = false;
      }}
      onMouseLeave={() => {
        dragging.current = false;
      }}
      onTouchStart={(event) => updateFromClientX(event.touches[0].clientX)}
      onTouchMove={(event) => updateFromClientX(event.touches[0].clientX)}
    >
      <img src={afterUrl} alt={afterLabel} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img src={beforeUrl} alt={beforeLabel} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      </div>
      <div className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-white shadow-lg" style={{ left: `${position}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gp-blue shadow-premium">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 2 2 8l4 6M10 2l4 6-4 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-gp-ink/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">{beforeLabel}</span>
      <span className="absolute right-4 top-4 rounded-full bg-gp-ink/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">{afterLabel}</span>
    </div>
  );
}
