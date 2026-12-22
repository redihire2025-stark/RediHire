import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ecosystemProducts, upcomingProducts } from '../data/homeContent';

// Short hero copy and colours per product. Names, logos and links come from homeContent.
const tiles: Record<string, { tag: string; line: string; text: string; solid: string; tint: string }> = {
  RhirePro: { tag: 'Hiring', line: 'Recruitment platform — post jobs, find talent', text: 'text-red-200', solid: 'bg-red-700', tint: '' },
  TalentLens: { tag: 'Careers', line: 'Resume score and job match', text: 'text-violet-700', solid: 'bg-violet-700', tint: 'bg-violet-50' },
  RediOps: { tag: 'Operations', line: 'Product and server health', text: 'text-amber-800', solid: 'bg-amber-800', tint: 'bg-amber-50' },
  'Lutii Studios': { tag: 'Games', line: 'Game development', text: 'text-fuchsia-700', solid: 'bg-fuchsia-700', tint: 'bg-fuchsia-50' },
  EatUp: { tag: 'Food', line: 'Food delivery, made simple', text: 'text-orange-700', solid: 'bg-orange-700', tint: 'bg-orange-50' },
  'Claim Sense AI': { tag: 'Coming Soon', line: 'AI claims review', text: 'text-blue-700', solid: 'bg-blue-700', tint: 'bg-blue-50' },
  'R Learn': { tag: '75% Live', line: 'Skill updating for professionals', text: 'text-indigo-700', solid: 'bg-indigo-700', tint: 'bg-indigo-50' },
};
const order = Object.keys(tiles);

// Desktop only: phones keep the hero exactly as it was, without product cards.
const HeroBento: React.FC = () => {
  const reduceMotion = useReducedMotion();
  const all = [...ecosystemProducts, ...upcomingProducts];
  const products = order.map((name) => all.find((p) => p.name === name)!).filter(Boolean);

  // One card at a time lifts and shines; the visitor's pointer or keyboard takes over.
  const [spot, setSpot] = useState(-1);
  const [held, setHeld] = useState<number | null>(null);
  useEffect(() => {
    if (reduceMotion || held !== null) return;
    const timer = window.setInterval(() => setSpot((i) => (i + 1) % order.length), 2200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, held]);

  // Tilt the card towards the pointer and move a soft light with it.
  const follow = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    card.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    card.style.setProperty('--mx', `${x * 100}%`);
    card.style.setProperty('--my', `${y * 100}%`);
  };
  const release = (card: HTMLAnchorElement) => {
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    setHeld(null);
  };

  return (
    <div className="hidden lg:grid flex-1 min-w-0 max-w-[760px] mx-auto grid-cols-2 grid-rows-4 gap-3 h-[568px]">
      {products.map((product, index) => {
        const tile = tiles[product.name];
        const main = index === 0;
        const badge = 'badge' in product;
        const on = !reduceMotion && (held === index || (held === null && spot === index));
        return (
          <motion.div
            key={product.name}
            initial={reduceMotion ? false : { opacity: 0, y: 36, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 * index }}
            className={`min-w-0 min-h-0 ${main ? 'row-span-2' : ''}`}
          >
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHeld(index)}
              onMouseMove={follow}
              onMouseLeave={(e) => release(e.currentTarget)}
              onFocus={() => setHeld(index)}
              onBlur={(e) => release(e.currentTarget)}
              style={{
                transform: `perspective(800px) translateY(${on ? -6 : 0}px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))`,
              }}
              className={`group relative flex h-full overflow-hidden rounded-3xl transition duration-300 ${on ? 'shadow-xl' : ''} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 ${
                main
                  ? 'flex-col justify-between p-6 text-white bg-gradient-to-br from-red-600 via-red-900 to-neutral-950'
                  : `items-center gap-3 p-3 xl:gap-3.5 xl:p-4 text-gray-900 border border-gray-900/10 ${tile.tint}`
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 motion-safe:group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,${main ? 0.18 : 0.7}), transparent 55%)`,
                }}
              />
              {on && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-160%' }}
                  animate={{ x: '260%' }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                  className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-transparent ${
                    main ? 'via-white/25' : 'via-white/80'
                  }`}
                />
              )}
              <motion.span
                aria-hidden="true"
                animate={{ scale: on ? 1.3 : 1 }}
                transition={{ duration: 0.5 }}
                className={`pointer-events-none absolute rounded-full ${
                  main ? '-right-24 -top-24 w-64 h-64 border-[34px] border-white/10' : `-right-12 -bottom-14 w-32 h-32 opacity-10 ${tile.solid}`
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white transition-transform duration-300 ${on ? 'rotate-45 scale-110' : ''} ${
                  main ? 'text-red-700' : tile.text
                }`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.35 * index }}
                className={`relative flex shrink-0 items-center justify-center rounded-2xl bg-white shadow-md ${
                  main ? 'h-[76px] w-28' : 'h-14 w-[72px] xl:h-[68px] xl:w-[92px]'
                }`}
              >
                <img
                  src={product.logo}
                  alt=""
                  className="max-h-[80%] max-w-[82%] object-contain"
                  loading={main ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </motion.span>
              <span className={`relative flex min-w-0 flex-col items-start ${main ? 'gap-2' : 'gap-0.5'}`}>
                <span
                  className={
                    badge
                      ? `rounded-full px-2 py-0.5 text-[11px] font-semibold text-white ${tile.solid}`
                      : `text-xs font-semibold ${tile.text}`
                  }
                >
                  {tile.tag}
                </span>
                <span className={`font-heading font-bold leading-tight ${main ? 'text-3xl' : 'text-[15px] xl:text-[17px]'}`}>
                  {product.name}
                </span>
                <span className={main ? 'text-sm text-white/90' : 'text-xs leading-snug text-gray-600'}>{tile.line}</span>
              </span>
            </a>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HeroBento;
