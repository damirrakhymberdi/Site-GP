import { ImageIcon } from 'lucide-react';
import { ContentItem } from '../types/cms';

export function MediaBlock({ item, label, tall = false, fill = false }: { item?: ContentItem; label: string; tall?: boolean; fill?: boolean }) {
  const media = item?.coverMedia;
  const sizeClass = fill ? 'absolute inset-0 h-full w-full' : `w-full ${tall ? 'h-[420px]' : 'h-[240px]'}`;
  const roundedClass = fill ? '' : 'rounded-[2rem]';

  if (media?.mimeType?.startsWith('video/')) {
    return (
      <video className={`${sizeClass} ${roundedClass} object-cover`} controls preload="metadata">
        <source src={media.url} type={media.mimeType} />
      </video>
    );
  }

  if (media?.url) {
    return <img src={media.url} alt={media.alt || item?.title || label} className={`${sizeClass} ${roundedClass} object-cover`} />;
  }

  const patternId = `leaf-pattern-${(item?.id ?? label).toString().replace(/[^a-zA-Z0-9_-]/g, '-')}`;

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative flex items-center justify-center overflow-hidden border border-white/70 bg-gradient-to-br from-gp-sky via-white to-gp-mint shadow-premium ${roundedClass} ${
        fill ? 'absolute inset-0 h-full w-full' : tall ? 'min-h-[420px] w-full' : 'min-h-[240px] w-full'
      }`}
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
        <defs>
          <pattern id={patternId} width="42" height="42" patternUnits="userSpaceOnUse">
            <g className="text-gp-forest/[0.16]">
              <path
                d="M21 4c8 4 12 12 8 21-4 8-13 11-21 7 2-9 4-19 13-28z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      <ImageIcon className="relative h-9 w-9 text-gp-forest/60" strokeWidth={1.5} />
    </div>
  );
}
