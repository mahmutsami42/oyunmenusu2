import { useState } from 'react';
import type { Game } from '../data/games';

interface Props {
  game: Game;
  className?: string;
  /** Görsel yoksa kapak yedeğinde büyük kısaltmayı göster */
  large?: boolean;
  eager?: boolean;
  /** Yakınlaştırma efektine izin ver (kart hover) */
  zoom?: boolean;
}

/** Oyun görseli; görsel yoksa ya da yüklenemezse tutarlı bir tipografik kapak yedeği gösterir. */
export function GameArt({ game, className = '', large = false, eager = false, zoom = false }: Props) {
  const [failed, setFailed] = useState(false);
  const { mood } = game;

  if (game.image && !failed) {
    return (
      <img
        src={game.image}
        alt={game.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        style={{
          objectPosition: game.focus ?? '50% 50%',
          filter: game.lift ? `brightness(${game.lift}) contrast(1.06)` : undefined,
        }}
        className={`h-full w-full object-cover ${
          zoom
            ? 'transition-transform duration-700 ease-out group-hover:scale-[1.045] group-focus-within:scale-[1.045] motion-reduce:transform-none'
            : ''
        } ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${game.title} için tipografik kapak (oyun içi görüntü bulunmuyor)`}
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 78% 8%, ${mood.from} 0%, ${mood.via} 48%, ${mood.to} 100%)`,
      }}
    >
      {/* ince ızgara dokusu */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(70% 70% at 70% 30%, #000, transparent)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 70% 30%, #000, transparent)',
        }}
      />
      {/* yumuşak vurgu ışığı */}
      <div
        aria-hidden
        className="absolute -right-[10%] -top-[25%] aspect-square w-[70%] rounded-full opacity-40 blur-3xl"
        style={{ background: mood.accent }}
      />
      {/* halka motifi */}
      <svg
        aria-hidden
        viewBox="0 0 200 200"
        className={`absolute right-[6%] top-1/2 -translate-y-1/2 ${large ? 'w-[46%]' : 'w-[58%]'} ${
          zoom ? 'transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none' : ''
        }`}
        fill="none"
        stroke={mood.accent}
      >
        <circle cx="100" cy="100" r="92" strokeOpacity=".28" strokeWidth=".6" />
        <circle cx="100" cy="100" r="68" strokeOpacity=".2" strokeWidth=".6" strokeDasharray="2 5" />
        <circle cx="100" cy="100" r="44" strokeOpacity=".35" strokeWidth=".6" />
        <path d="M100 4v34M100 162v34M4 100h34M162 100h34" strokeOpacity=".5" strokeWidth=".8" />
      </svg>
      <span
        aria-hidden
        className={`absolute bottom-[-0.12em] left-[0.06em] select-none font-display font-bold leading-none tracking-tight ${
          large ? 'text-[clamp(8rem,22vw,22rem)]' : 'text-[clamp(5rem,13vw,9rem)]'
        }`}
        style={{ color: 'transparent', WebkitTextStroke: `1.5px ${mood.accent}`, opacity: 0.38 }}
      >
        {game.monogram}
      </span>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, transparent 55%, rgba(0,0,0,.45))' }}
      />
    </div>
  );
}
