import { SITE } from '../data/games';

const NAV = [
  { href: '#kesfet', label: 'Keşfet' },
  { href: '#koleksiyon', label: 'Tüm Oyunlar' },
  { href: '#favoriler', label: 'Favoriler', badge: true },
];

export function Header({ favCount }: { favCount: number }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-ink-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#kesfet"
          aria-label={`${SITE.wordmark} — sayfanın başına git`}
          className="group flex items-center gap-2.5"
        >
          <span aria-hidden className="relative hidden h-3.5 sm:block w-3.5 rotate-45 border border-amber">
            <span className="absolute inset-[2px] bg-amber transition-transform duration-300 group-hover:scale-75" />
          </span>
          <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[0.16em] sm:text-[1.65rem] sm:tracking-[0.22em] text-bone">
            {SITE.wordmark}
          </span>
        </a>

        <nav aria-label="Ana gezinme">
          <ul className="flex items-center gap-0 sm:gap-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-flex items-center gap-1.5 rounded-full px-1.5 py-2 text-[0.75rem] font-medium text-mute transition-colors hover:text-bone sm:px-4 sm:text-sm"
                >
                  {item.label}
                  {item.badge && favCount > 0 && (
                    <span
                      aria-label={`${favCount} favori oyun`}
                      className="inline-flex h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-amber/90 px-1 text-[0.65rem] font-bold text-ink-950"
                    >
                      {favCount}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
