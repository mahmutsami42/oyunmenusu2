import { useMemo, useRef, useState } from 'react';
import { GAMES, GROUP_LABEL } from '../data/games';
import type { Game } from '../data/games';
import { EditorialCard, SeriesCard } from './Cards';
import type { Span } from './Cards';

type Filter = 'hepsi' | 'zombi' | 'diger';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'hepsi', label: 'Tümü' },
  { id: 'zombi', label: 'Zombi Serisi' },
  { id: 'diger', label: 'Diğer Oyunlar' },
];

/** Türkçe karakterleri sadeleştirerek arama (ör. "salgini" → "Salgını") */
const norm = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/\s+/g, ' ')
    .trim();

/** Asimetrik satır düzeni: 12 sütunluk ızgarada kart genişlikleri */
const PATTERNS: Span[][] = [
  ['lg', 'md'],
  ['sm', 'sm', 'sm'],
  ['md', 'lg'],
];

function layoutSpans(count: number): Span[] {
  const out: Span[] = [];
  let remaining = count;
  let p = 0;
  while (remaining > 0) {
    const pattern = PATTERNS[p % PATTERNS.length];
    if (remaining >= pattern.length) {
      out.push(...pattern);
      remaining -= pattern.length;
    } else if (remaining === 1) {
      out.push('wide');
      remaining = 0;
    } else if (remaining === 2) {
      out.push('lg', 'md');
      remaining = 0;
    } else {
      out.push('sm', 'sm', 'sm');
      remaining = 0;
    }
    p++;
  }
  return out.slice(0, count);
}

interface Props {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

export function Collection({ isFavorite, onToggleFavorite }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('hepsi');
  const rail = useRef<HTMLDivElement>(null);

  const matches = (g: Game) => {
    const q = norm(query);
    return !q || norm(g.title).includes(q);
  };

  const series = useMemo(
    () => GAMES.filter((g) => g.group === 'zombi' && filter !== 'diger' && matches(g)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, filter],
  );
  const others = useMemo(
    () => GAMES.filter((g) => g.group === 'diger' && filter !== 'zombi' && matches(g)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query, filter],
  );
  const total = series.length + others.length;
  const spans = layoutSpans(others.length);

  const scrollRail = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector('article');
    const step = (card?.getBoundingClientRect().width ?? 400) + 24;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const reset = () => {
    setQuery('');
    setFilter('hepsi');
  };

  return (
    <div id="koleksiyon">
      {/* Arama ve filtreler */}
      <section aria-labelledby="koleksiyon-baslik" className="mx-auto max-w-[88rem] px-5 pb-6 pt-20 sm:px-8 sm:pt-28">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan">Koleksiyon</p>
            <h2
              id="koleksiyon-baslik"
              className="font-display text-5xl font-bold leading-[0.9] text-bone sm:text-7xl"
            >
              Tüm Oyunlar
            </h2>
          </div>

          <div className="flex w-full flex-col gap-4 lg:max-w-xl">
            <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
              <label htmlFor="ara" className="sr-only">
                Oyunlarda ara
              </label>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mute"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="ara"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Oyunlarda ara..."
                autoComplete="off"
                className="w-full rounded-full border border-white/12 bg-ink-850 py-3.5 pl-12 pr-12 text-[0.95rem] text-bone placeholder:text-mute/80 transition-colors focus:border-cyan focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-cyan/40 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Aramayı temizle"
                  className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-mute transition-colors hover:bg-white/10 hover:text-bone"
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              )}
            </form>

            <div role="group" aria-label="Oyun filtreleri" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={active}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'border-amber bg-amber text-ink-950'
                        : 'border-white/15 text-mute hover:border-white/40 hover:text-bone'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <p aria-live="polite" className="mt-6 text-sm text-mute">
          {total > 0 ? `${total} oyun gösteriliyor` : 'Eşleşen oyun bulunamadı'}
        </p>
      </section>

      {/* Boş durum */}
      {total === 0 && (
        <section aria-label="Sonuç bulunamadı" className="mx-auto max-w-[88rem] px-5 pb-24 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850 px-6 py-20 text-center">
            <div
              aria-hidden
              className="absolute inset-0 opacity-60"
              style={{ background: 'radial-gradient(50% 80% at 50% 0%, rgba(92,200,215,.12), transparent 70%)' }}
            />
            <svg aria-hidden viewBox="0 0 64 64" className="relative mx-auto h-14 w-14 text-mute" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="28" cy="28" r="16" />
              <path d="m40 40 14 14M22 22l12 12M34 22 22 34" />
            </svg>
            <h3 className="relative mt-6 font-display text-4xl font-bold text-bone">Oyun bulunamadı</h3>
            <p className="relative mx-auto mt-3 max-w-md text-mute">
              {query
                ? `“${query}” aramasıyla eşleşen bir oyun yok. Farklı bir sözcük deneyebilir ya da filtreleri temizleyebilirsin.`
                : 'Seçili filtreyle eşleşen bir oyun yok. Filtreleri temizleyip tekrar deneyebilirsin.'}
            </p>
            <button
              type="button"
              onClick={reset}
              className="relative mt-8 rounded-full bg-amber px-6 py-3 text-sm font-bold text-ink-950 transition-colors hover:bg-[#ffbb58]"
            >
              Filtreleri Temizle
            </button>
          </div>
        </section>
      )}

      {/* Zombi Serisi */}
      {series.length > 0 && (
        <section
          id="zombi-serisi"
          aria-labelledby="zombi-baslik"
          className="relative isolate overflow-hidden border-y border-blood/15 py-20 sm:py-28"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(70% 60% at 0% 0%, rgba(201,69,63,.16), transparent 65%), radial-gradient(50% 50% at 100% 100%, rgba(201,69,63,.08), transparent 70%), linear-gradient(180deg, #0a0709, #0b0b10)',
            }}
          />
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>
                <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-blood">
                  <span aria-hidden className="h-px w-10 bg-blood/70" />
                  Seri
                </p>
                <h2
                  id="zombi-baslik"
                  className="font-display text-6xl font-bold leading-[0.88] text-bone sm:text-8xl"
                >
                  {GROUP_LABEL.zombi}
                </h2>
              </div>
              <div className="hidden gap-2 sm:flex">
                {[-1, 1].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => scrollRail(d as 1 | -1)}
                    aria-label={d === -1 ? 'Önceki oyunlar' : 'Sonraki oyunlar'}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-bone transition-colors hover:border-blood hover:bg-blood/15"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={d === -1 ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            ref={rail}
            role="region"
            aria-label="Zombi Serisi oyunları, yatay kaydırılabilir"
            tabIndex={0}
            className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-2 sm:px-8 xl:px-[max(2rem,calc((100vw-88rem)/2+2rem))]"
            style={{ scrollPaddingInline: 'max(1.25rem, calc((100vw - 88rem) / 2 + 2rem))' }}
          >
            {series.map((g) => (
              <SeriesCard key={g.id} game={g} isFavorite={isFavorite(g.id)} onToggleFavorite={onToggleFavorite} />
            ))}
          </div>
        </section>
      )}

      {/* Diğer Oyunlar */}
      {others.length > 0 && (
        <section
          id="diger-oyunlar"
          aria-labelledby="diger-baslik"
          className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan">
              <span aria-hidden className="h-px w-10 bg-cyan/70" />
              Seçki
            </p>
            <h2
              id="diger-baslik"
              className="font-display text-6xl font-bold leading-[0.88] text-bone sm:text-8xl"
            >
              {GROUP_LABEL.diger}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
            {others.map((g, i) => (
              <EditorialCard
                key={g.id}
                game={g}
                span={spans[i]}
                isFavorite={isFavorite(g.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
