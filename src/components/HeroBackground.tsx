import { motion, useScroll, useTransform } from 'framer-motion';
import { RefObject, useEffect, useState } from 'react';
import { ContentItem } from '../types/cms';

export function HeroBackground({ hero, sectionRef }: { hero?: ContentItem; sectionRef: RefObject<HTMLElement | null> }) {
  const videoBackground = hero?.attributes?.video_background ? String(hero.attributes.video_background) : '';
  const cover = hero?.coverMedia;
  const coverIsVideo = cover?.mimeType?.startsWith('video/');
  const videoUrl = videoBackground || (coverIsVideo ? cover?.url : '');
  const imageUrl = !videoUrl && cover?.url && !coverIsVideo ? cover.url : '';

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const listener = () => setReducedMotion(query.matches);
    query.addEventListener('change', listener);
    return () => query.removeEventListener('change', listener);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion ? '0%' : '18%']);

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-gp-navy via-gp-blue to-gp-forest">
      <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
        {videoUrl ? (
          <video className="h-full w-full object-cover" autoPlay loop muted playsInline poster={imageUrl || undefined}>
            <source src={videoUrl} />
          </video>
        ) : imageUrl ? (
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
        ) : null}
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-gp-ink/95 via-gp-ink/55 to-gp-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-gp-navy/40 via-transparent to-gp-forest/30" />
    </div>
  );
}
