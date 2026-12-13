import type { Game } from '../data/games';
import { GAMES, GAME_INDEX, pad } from '../data/games';
import { GameArt } from './GameArt';
import { FavButton, PlayLink } from './Buttons';

interface CardProps {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const FavMark = ({ show }: { show: boolean }) =>
  show ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-amber">
      Favori
    </span>
  ) : null;

/** Zombi Serisi — büyük, dikey sinematik kart */
export function SeriesCard({ game, isFavorite, onToggleFavorite }: CardProps) {
  const n = GAME_INDEX[game.id] + 1;
  const seriesNo = GAMES.filter((g) => g.group === 'zombi').indexOf(game) + 1;
  return (
    <article
      className="group relative isolate aspect-[4/5] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-blood/50 focus-within:border-blood/60 sm:w-[26rem] lg:aspect-[5/6] lg:w-[30rem]"
    >
      <div className="absolute inset-0 -z-10">
        <GameArt game={game} zoom />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-0"
        style={{
          background:
            'linear-gradient(0deg, rgba(7,8,12,.97) 0%, rgba(7,8,12,.7) 30%, rgba(7,8,12,0) 62%), linear-gradient(180deg, rgba(7,8,12,.55), transparent 26%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        style={{ background: 'radial-gradient(80% 50% at 50% 110%, rgba(201,69,63,.28), transparent 70%)' }}
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <div className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-white/80">
          <span className="font-display text-xl tracking-normal text-blood">{pad(seriesNo)}</span>
          <span aria-hidden className="h-px w-6 bg-white/40" />
          <span>Zombi Serisi</span>
        </div>
        <FavButton game={game} active={isFavorite} onToggle={onToggleFavorite} />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
        <div className="mb-3 flex items-center gap-2">
          {game.tag && (
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-amber">{game.tag}</span>
          )}
          <FavMark show={isFavorite} />
        </div>
        <h3 className="font-display text-[2.6rem] font-bold leading-[0.92] text-bone sm:text-5xl">
          {game.title}
        </h3>
        <div className="mt-5 flex items-center justify-between gap-3">
          <PlayLink game={game} variant="ghost" />
          <span aria-hidden className="text-xs tabular-nums tracking-widest text-white/40">
            {pad(n)}
          </span>
        </div>
      </div>
    </article>
  );
}

export type Span = 'lg' | 'md' | 'sm' | 'wide';

export const SPAN_CLASS: Record<Span, string> = {
  lg: 'md:col-span-2 lg:col-span-7',
  md: 'lg:col-span-5',
  sm: 'lg:col-span-4',
  wide: 'md:col-span-2 lg:col-span-12',
};

/** Diğer Oyunlar — editoryal kart (boyut span'a göre değişir) */
export function EditorialCard({ game, isFavorite, onToggleFavorite, span }: CardProps & { span: Span }) {
  const n = GAME_INDEX[game.id] + 1;
  const wide = span === 'wide';
  const imageBox =
    span === 'lg'
      ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[26rem]'
      : span === 'md'
        ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[18rem]'
        : span === 'sm'
          ? 'aspect-[16/10]'
          : 'aspect-[16/10] lg:aspect-[21/8]';

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-850 transition-colors duration-300 hover:border-white/25 focus-within:border-white/30 ${SPAN_CLASS[span]}`}
    >
      <div className={`relative flex-1 overflow-hidden ${imageBox}`}>
        <div className="absolute inset-0">
          <GameArt game={game} zoom large={span === 'lg' || wide} />
        </div>
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'linear-gradient(0deg, rgba(15,18,26,.9) 0%, transparent 42%)' }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
          style={{ background: `radial-gradient(70% 60% at 50% 120%, ${game.mood.accent}40, transparent 70%)` }}
        />
        <FavButton game={game} active={isFavorite} onToggle={onToggleFavorite} className="absolute right-4 top-4" />
        <span
          aria-hidden
          className="absolute left-4 top-4 font-display text-lg font-semibold tracking-widest text-white/80 drop-shadow"
        >
          {pad(n)}
        </span>
      </div>

      <div className="flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="min-w-0">
          <div className="mb-2 flex items-center gap-2.5">
            <span aria-hidden className="h-[3px] w-7 rounded-full" style={{ background: game.mood.accent }} />
            <FavMark show={isFavorite} />
          </div>
          <h3
            className={`font-display font-bold leading-[0.95] text-bone [text-wrap:balance] ${
              span === 'lg' || wide ? 'text-4xl sm:text-5xl' : span === 'md' ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-[1.7rem]'
            }`}
          >
            {game.title}
          </h3>
        </div>
        <PlayLink game={game} className="shrink-0" />
      </div>
    </article>
  );
}

/** Favoriler — kompakt yatay kart */
export function FavoriteRow({ game, onToggleFavorite }: { game: Game; onToggleFavorite: (id: string) => void }) {
  return (
    <li className="group flex items-center gap-4 rounded-xl border border-white/10 bg-ink-850 p-3 transition-colors hover:border-white/25 focus-within:border-white/30">
      <div className="h-16 w-28 shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-36">
        <GameArt game={game} zoom />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-xl font-bold leading-tight text-bone sm:text-2xl">
          {game.title}
        </h3>
        <div className="mt-2">
          <PlayLink game={game} className="!px-4 !py-1.5 text-[0.8rem]" />
        </div>
      </div>
      <FavButton game={game} active onToggle={onToggleFavorite} />
    </li>
  );
}
