import ziSalgini from '../assets/games/zombi-salgini.jpg';
import ziBonus from '../assets/games/zombi-salgini-2-bonus.jpg';
import fps from '../assets/games/fps-game-3d.jpg';
import minibus from '../assets/games/minibus-sim-3d.jpg';
import kirik from '../assets/games/kirik-yorunge-3d.jpg';
import netKafe from '../assets/games/net-kafe.jpg';
import teslimat from '../assets/games/tehlikeli-teslimat.jpg';

/**
 * Site ayarları — vurgu adını buradan değiştirebilirsiniz.
 */
export const SITE = {
  wordmark: 'OYUNLARIM',
  storageKey: 'oyunlarim:favoriler',
};

export type Group = 'zombi' | 'diger';

export interface GameMood {
  /** Kapak yedeği ve kart tonu için renkler */
  from: string;
  via: string;
  to: string;
  /** Vurgu rengi (numara, çizgi, vb.) */
  accent: string;
}

export interface Game {
  id: string;
  title: string;
  url: string;
  group: Group;
  /** Boş bırakılırsa tipografik kapak yedeği gösterilir */
  image?: string;
  /** Türkçe alternatif metin */
  alt: string;
  /** Kapak yedeği için kısaltma */
  monogram: string;
  /** İsteğe bağlı kısa etiket (yalnızca doğrulanmış bilgi) */
  tag?: string;
  /** Hero / karttaki görsel odak noktası */
  focus?: string;
  /** Çok karanlık görseller için hafif parlaklık artışı (CSS filtre) */
  lift?: number;
  mood: GameMood;
}

export const GROUP_LABEL: Record<Group, string> = {
  zombi: 'Zombi Serisi',
  diger: 'Diğer Oyunlar',
};

export const GAMES: Game[] = [
  {
    id: 'zombi-salgini',
    title: 'Zombi Salgını',
    url: 'https://zombisalgini.vercel.app',
    group: 'zombi',
    image: ziSalgini,
    alt: 'Zombi Salgını oyunundan ekran görüntüsü: gece vakti bir alışveriş merkezinin dış cephesi, sokak lambaları ve yol konileri',
    monogram: 'ZS',
    tag: '3D • AÇIK DÜNYA',
    focus: '50% 60%',
    lift: 1.45,
    mood: { from: '#2a0d0f', via: '#14090b', to: '#07080c', accent: '#d2504a' },
  },
  {
    id: 'zombi-salgini-2',
    title: 'Zombi Salgını 2',
    url: 'https://zombisalgini2.vercel.app',
    group: 'zombi',
    alt: 'Zombi Salgını 2 için tipografik kapak',
    monogram: 'ZS2',
    mood: { from: '#2b0f12', via: '#10080b', to: '#06070b', accent: '#c9453f' },
  },
  {
    id: 'zombi-salgini-2-bonus',
    title: 'Zombi Salgını 2 Bonus',
    url: 'https://zombisalgini2bonus.vercel.app',
    group: 'zombi',
    image: ziBonus,
    alt: 'Zombi Salgını 2 Bonus oyunundan ekran görüntüsü: loş ışıklı, bomboş bir alışveriş merkezi koridoru',
    monogram: 'ZB',
    focus: '50% 55%',
    lift: 1.3,
    mood: { from: '#1f1218', via: '#0f0a0e', to: '#06070b', accent: '#c75a52' },
  },
  {
    id: 'fps-game-3d',
    title: 'FPS Game 3D',
    url: 'https://fpsgame3d.vercel.app',
    group: 'diger',
    image: fps,
    alt: 'FPS Game 3D oyunundan ekran görüntüsü: çölde ahşap sandıklarla dolu bir harita ve elde tutulan bir tüfek',
    monogram: 'FPS',
    focus: '50% 55%',
    mood: { from: '#3a2a14', via: '#171109', to: '#07080c', accent: '#f0a73c' },
  },
  {
    id: 'minibus-sim-3d',
    title: 'Minibüs Sim 3D',
    url: 'https://minibussim3d.vercel.app',
    group: 'diger',
    image: minibus,
    alt: 'Minibüs Sim 3D oyunundan ekran görüntüsü: şehir caddesinde, yaya geçidinin yanında ilerleyen beyaz bir minibüs',
    monogram: 'MS',
    focus: '55% 55%',
    mood: { from: '#1c2c3a', via: '#0d1620', to: '#07080c', accent: '#5cc8d7' },
  },
  {
    id: 'kirik-yorunge-3d',
    title: 'Kırık Yörünge 3D',
    url: 'https://kirikyorunge3d.vercel.app',
    group: 'diger',
    image: kirik,
    alt: 'Kırık Yörünge 3D oyunundan ekran görüntüsü: yıldızlı uzayda süzülen küçük adalar ve parlayan turuncu bir güneş',
    monogram: 'KY',
    focus: '60% 50%',
    mood: { from: '#2b1a3a', via: '#120d1e', to: '#06070b', accent: '#e58a4a' },
  },
  {
    id: 'son-nobet-gercek-3d',
    title: 'Son Nöbet Gerçek 3D',
    url: 'https://sonnobetgercek3d.vercel.app',
    group: 'diger',
    alt: 'Son Nöbet Gerçek 3D için tipografik kapak',
    monogram: 'SN',
    mood: { from: '#142a2e', via: '#0b1519', to: '#06070b', accent: '#5cc8d7' },
  },
  {
    id: 'esikkorkuunb',
    title: 'esikkorkuunb',
    url: 'https://esikkorkuunb.vercel.app',
    group: 'diger',
    alt: 'esikkorkuunb için tipografik kapak',
    monogram: 'EK',
    mood: { from: '#1a1a22', via: '#0e0e14', to: '#06070b', accent: '#b9b4a6' },
  },
  {
    id: 'karantina-3d',
    title: 'Karantina 3D',
    url: 'https://karantina3d.vercel.app',
    group: 'diger',
    alt: 'Karantina 3D için tipografik kapak',
    monogram: 'K3',
    mood: { from: '#11302a', via: '#0a1a18', to: '#06070b', accent: '#4fd1a5' },
  },
  {
    id: 'net-kafe',
    title: 'Net Kafe / İnternet Kafe',
    url: 'https://net-kafe-internetkafe.vercel.app',
    group: 'diger',
    image: netKafe,
    alt: 'Net Kafe / İnternet Kafe oyunundan ekran görüntüsü: renkli binalar arasında, pembe neon tabelalı bir internet kafenin bulunduğu cadde',
    monogram: 'NK',
    focus: '45% 50%',
    mood: { from: '#3a1636', via: '#170b1a', to: '#06070b', accent: '#ef6fb4' },
  },
  {
    id: 'tehlikeli-teslimat',
    title: 'Tehlikeli Teslimat',
    url: 'https://tehlikeliteslimat.vercel.app',
    group: 'diger',
    image: teslimat,
    alt: 'Tehlikeli Teslimat oyunundan ekran görüntüsü: sisli bir köy yolunda duran paslı, kırmızı bir yük kamyonu',
    monogram: 'TT',
    focus: '60% 55%',
    mood: { from: '#3a2412', via: '#17100a', to: '#07080c', accent: '#f0a73c' },
  },
];

export const GAME_INDEX: Record<string, number> = Object.fromEntries(
  GAMES.map((g, i) => [g.id, i]),
);

export const pad = (n: number) => String(n).padStart(2, '0');
