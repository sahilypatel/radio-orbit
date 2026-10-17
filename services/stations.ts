import { Station } from '../types';
import { FALLBACK_STATIONS } from '../constants';

// Radio Browser (radio-browser.info) is a free, community-run station directory
// that health-checks every stream daily and allows cross-origin requests.
const MIRRORS = [
  'https://de1.api.radio-browser.info',
  'https://de2.api.radio-browser.info',
  'https://all.api.radio-browser.info',
];

const QUERY =
  '/json/stations/search?has_geo_info=true&hidebroken=true&is_https=true' +
  '&order=clickcount&reverse=true&limit=1500';

const CACHE_KEY = 'radio-orbit:stations:v2';
const CACHE_TTL = 6 * 60 * 60 * 1000;

interface RadioBrowserStation {
  stationuuid: string;
  name: string;
  url_resolved: string;
  homepage: string;
  favicon: string;
  tags: string;
  country: string;
  countrycode: string;
  state: string;
  codec: string;
  hls: number;
  lastcheckok: number;
  geo_lat: number | null;
  geo_long: number | null;
}

const countryNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

const countryName = (code: string, fallback: string) => {
  try {
    return (code && countryNames?.of(code.toUpperCase())) || fallback;
  } catch {
    return fallback;
  }
};

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

// Many stations share a city's centroid; fan duplicates out so each dot stays clickable.
const spreadOverlapping = (stations: Station[]) => {
  const seen = new Map<string, number>();
  return stations.map((station) => {
    const key = `${station.lat.toFixed(2)},${station.lng.toFixed(2)}`;
    const n = seen.get(key) ?? 0;
    seen.set(key, n + 1);
    if (n === 0) return station;
    const angle = n * 2.399; // golden angle keeps the spiral even
    const radius = 0.18 * Math.sqrt(n);
    return {
      ...station,
      lat: station.lat + radius * Math.sin(angle),
      lng: station.lng + radius * Math.cos(angle),
    };
  });
};

const toStation = (s: RadioBrowserStation): Station | null => {
  const url = s.url_resolved?.trim();
  if (!url || !url.startsWith('https://')) return null;
  if (/\.(m3u|pls|asx|xspf)(\?|$)/i.test(url)) return null;
  if (s.codec === 'FLV') return null;
  if (s.geo_lat == null || s.geo_long == null) return null;

  const name = clean(s.name);
  if (!name) return null;

  return {
    id: s.stationuuid,
    uuid: s.stationuuid,
    name,
    city: clean(s.state || ''),
    country: countryName(s.countrycode, clean(s.country)),
    lat: s.geo_lat,
    lng: s.geo_long,
    streamUrl: url,
    type: s.hls ? 'hls' : 'mp3',
    tags: s.tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t && t.length <= 16)
      .slice(0, 3),
    favicon: s.favicon?.startsWith('https://') ? s.favicon : undefined,
    homepage: s.homepage || undefined,
  };
};

const normalize = (raw: RadioBrowserStation[]): Station[] => {
  const unique = new Map<string, Station>();
  for (const item of raw) {
    const station = toStation(item);
    if (!station) continue;
    const key = `${station.name.toLowerCase()}|${item.countrycode}`;
    if (!unique.has(key)) unique.set(key, station);
  }
  return spreadOverlapping([...unique.values()]);
};

const readCache = (): Station[] | null => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.at < CACHE_TTL && cached.stations?.length) {
      return cached.stations;
    }
  } catch {
    // ignore corrupt cache
  }
  return null;
};

const writeCache = (stations: Station[]) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), stations }));
  } catch {
    // storage full or disabled
  }
};

export const loadStations = async (): Promise<{ stations: Station[]; live: boolean }> => {
  const cached = readCache();
  if (cached) return { stations: cached, live: true };

  for (const mirror of MIRRORS) {
    try {
      const response = await fetch(mirror + QUERY, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) continue;
      const stations = normalize(await response.json());
      if (stations.length < 50) continue;
      writeCache(stations);
      return { stations, live: true };
    } catch {
      // try the next mirror
    }
  }

  return { stations: FALLBACK_STATIONS, live: false };
};

// Lets Radio Browser rank stations by real listens; failures don't matter.
export const reportPlay = (station: Station) => {
  if (!station.uuid) return;
  fetch(`${MIRRORS[0]}/json/url/${station.uuid}`).catch(() => {});
};
