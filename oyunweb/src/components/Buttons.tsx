import type { Game } from '../data/games';

export const PlayIcon = ({ className = 'h-4 w-4' }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M7 4.8v14.4a1 1 0 0 0 1.54.84l11.3-7.2a1 1 0 0 0 0-1.68L8.54 3.96A1 1 0 0 0 7 4.8Z" />
  </svg>
);

export const ExternalIcon = ({ className = 'h-3.5 w-3.5' }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const HeartIcon = ({ filled, className = 'h-[18px] w-[18px]' }: { filled: boolean; className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 20.4s-7.6-4.55-9.3-9.4C1.6 7.8 3.4 4.8 6.6 4.8c2 0 3.5 1.1 5.4 3.2 1.9-2.1 3.4-3.2 5.4-3.2 3.2 0 5 3 3.9 6.2-1.7 4.85-9.3 9.4-9.3 9.4Z" />
  </svg>
);

interface FavProps {
  game: Game;
  active: boolean;
  onToggle: (id: string) => void;
  className?: string;
}

/** Favori düğmesi */
export function FavButton({ game, active, onToggle, className = '' }: FavProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(game.id)}
      aria-pressed={active}
      aria-label={active ? `${game.title} oyununu favorilerden çıkar` : `${game.title} oyununu favorilere ekle`}
      title={active ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200 ${
        active
          ? 'border-amber/60 bg-amber/20 text-amber'
          : 'border-white/15 bg-black/40 text-white/80 hover:border-white/40 hover:text-white'
      } ${className}`}
    >
      <HeartIcon filled={active} />
    </button>
  );
}

interface PlayProps {
  game: Game;
  label?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  className?: string;
}

/** Oyun bağlantısı — her zaman yeni sekmede güvenli şekilde açılır. */
export function PlayLink({ game, label = 'Oyunu Oyna', variant = 'outline', className = '' }: PlayProps) {
  const styles = {
    solid:
      'bg-amber text-ink-950 hover:bg-[#ffbb58] shadow-[0_8px_30px_-8px_rgba(240,167,60,0.6)]',
    outline:
      'border border-white/20 text-bone hover:border-amber hover:bg-amber hover:text-ink-950',
    ghost: 'bg-white/10 text-bone backdrop-blur-md hover:bg-amber hover:text-ink-950',
  }[variant];
  return (
    <a
      href={game.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${game.title} (yeni sekmede açılır)`}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-200 ${styles} ${className}`}
    >
      <PlayIcon />
      {label}
    </a>
  );
}
