import { GAMES, SITE } from './data/games';
import { useFavorites } from './hooks/useFavorites';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collection } from './components/Collection';
import { FavoriteRow } from './components/Cards';

export default function App() {
  const { favorites, toggle, isFavorite } = useFavorites();
  const favGames = GAMES.filter((g) => favorites.includes(g.id));

  return (
    <div className="min-h-screen font-sans">
      <a
        href="#koleksiyon"
        className="sr-only z-[100] rounded-full bg-amber px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        İçeriğe geç
      </a>
      <Header favCount={favGames.length} />
      <main>
        <Hero isFavorite={isFavorite} onToggleFavorite={toggle} />
        <Collection isFavorite={isFavorite} onToggleFavorite={toggle} />

        {/* Favoriler */}
        <section
          id="favoriler"
          aria-labelledby="favoriler-baslik"
          className="mx-auto max-w-[88rem] px-5 pb-24 pt-8 sm:px-8 sm:pb-32"
        >
          <div className="mb-8 flex items-end justify-between gap-4 border-t border-white/10 pt-16">
            <div>
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-amber">
                <span aria-hidden className="h-px w-10 bg-amber/70" />
                Senin seçkin
              </p>
              <h2
                id="favoriler-baslik"
                className="font-display text-5xl font-bold leading-[0.9] text-bone sm:text-7xl"
              >
                Favoriler
              </h2>
            </div>
            {favGames.length > 0 && (
              <p className="text-sm tabular-nums text-mute" aria-live="polite">
                {favGames.length} oyun
              </p>
            )}
          </div>

          {favGames.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-ink-900/60 px-6 py-14 text-center">
              <p className="font-display text-3xl font-semibold text-bone">Henüz favori oyun yok</p>
              <p className="mx-auto mt-3 max-w-md text-mute">
                Bir oyunun kartındaki kalp simgesine dokun; oyun burada listelensin ve bu cihazda saklansın.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {favGames.map((g) => (
                <FavoriteRow key={g.id} game={g} onToggleFavorite={toggle} />
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-white/[0.07] bg-ink-900/60">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-4 px-5 py-10 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="font-display text-xl font-semibold tracking-[0.22em] text-bone">{SITE.wordmark}</p>
          <p>Bağımsız oyun koleksiyonu. Oyunlar yeni sekmede açılır.</p>
          <a href="#kesfet" className="font-semibold text-amber transition-colors hover:text-[#ffbb58]">
            Başa dön ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
