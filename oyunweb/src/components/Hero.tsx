import { useState } from 'react';
import { GAMES, GROUP_LABEL, pad } from '../data/games';
import { GameArt } from './GameArt';
import { FavButton, PlayLink } from './Buttons';

interface Props {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function Hero({ isFavorite, onToggleFavorite }: Props) {
  const [activeId, setActiveId] = useState(GAMES[0].id);
  const game = GAMES.find((g) => g.id === activeId) ?? GAMES[0];
  const index = GAMES.indexOf(game);

  const scrollToCollection = () => {
    document.getElementById('koleksiyon')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="kesfet"
      aria-labelledby="hero-baslik"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-end overflow-hidden"
    >
      {/* Arka plan: seçili oyunun görseli */}
      <div key={game.id} className="absolute inset-0 -z-20 animate-fade-in">
        <GameArt game={game} large eager className="scale-[1.03]" />
      </div>
      {/* Okunabilirlik için gradyanlar */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,8,12,.94) 0%, rgba(7,8,12,.72) 38%, rgba(7,8,12,.15) 78%, rgba(7,8,12,.35) 100%), linear-gradient(0deg, #07080c 2%, rgba(7,8,12,.55) 32%, rgba(7,8,12,0) 62%), linear-gradient(180deg, rgba(7,8,12,.55), transparent 22%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70 mix-blend-soft-light"
        style={{ background: `radial-gradient(60% 70% at 85% 20%, ${game.mood.accent}55, transparent 70%)` }}
      />

      <div className="mx-auto w-full max-w-[88rem] px-5 pb-6 pt-24 sm:px-8 sm:pb-8 lg:pt-32">
        <div key={`txt-${game.id}`} className="max-w-3xl animate-rise">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-amber sm:text-[0.8rem]">
            <span aria-hidden className="h-px w-10 bg-amber/70" />
            {game.tag ?? GROUP_LABEL[game.group].toLocaleUpperCase('tr')}
          </p>
          <h1
            id="hero-baslik"
            className="font-display text-[clamp(3.4rem,11vw,9.5rem)] font-bold leading-[0.88] tracking-[0.01em] text-bone [text-wrap:balance]"
          >
            {game.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PlayLink game={game} label="Oyuna Başla" variant="solid" className="!px-7 !py-3.5 text-base" />
            <button
              type="button"
              onClick={scrollToCollection}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3.5 text-base font-semibold text-bone backdrop-blur-md transition-colors hover:border-cyan hover:text-cyan"
            >
              Tüm Oyunları Keşfet
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </button>
            <FavButton
              game={game}
              active={isFavorite(game.id)}
              onToggle={onToggleFavorite}
              className="!h-[3.1rem] !w-[3.1rem]"
            />
          </div>
        </div>

        {/* Oyun seçici */}
        <div className="mt-10 border-t border-white/10 pt-5 sm:mt-14">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-mute">
              Öne çıkan oyunu seç
            </h2>
            <p aria-live="polite" className="text-xs tabular-nums text-mute">
              <span className="text-bone">{pad(index + 1)}</span> / {pad(GAMES.length)}
            </p>
          </div>
          <ul
            aria-label="Öne çıkarılacak oyunlar"
            className="hide-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
          >
            {GAMES.map((g, i) => {
              const active = g.id === game.id;
              return (
                <li key={g.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveId(g.id)}
                    aria-pressed={active}
                    aria-label={`${g.title} oyununu öne çıkar`}
                    title={g.title}
                    className={`group/sel relative block h-[3.6rem] w-24 overflow-hidden rounded-md border transition-all duration-300 sm:h-16 sm:w-28 ${
                      active
                        ? 'border-amber opacity-100'
                        : 'border-white/10 opacity-60 hover:border-white/40 hover:opacity-100'
                    }`}
                  >
                    <GameArt game={g} className="!scale-100" />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-1 left-1.5 text-[0.65rem] font-bold tabular-nums tracking-wider text-white/90"
                    >
                      {pad(i + 1)}
                    </span>
                    {active && <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-amber" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
