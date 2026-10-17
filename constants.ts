import { Station } from './types';

// Used only when the Radio Browser directory can't be reached. Every stream here
// was verified to play; the live directory replaces this list on normal loads.
export const FALLBACK_STATIONS: Station[] = [
  {
    id: 'us-kexp',
    name: 'KEXP 90.3',
    city: 'Seattle',
    country: 'USA',
    lat: 47.6062,
    lng: -122.3321,
    streamUrl: 'https://kexp-mp3-128.streamguys1.com/kexp128.mp3',
    type: 'mp3',
    tags: ['Indie', 'Alternative']
  },
  {
    id: 'us-wfmu',
    name: 'WFMU',
    city: 'Jersey City',
    country: 'USA',
    lat: 40.7178,
    lng: -74.0431,
    streamUrl: 'https://stream0.wfmu.org/freeform-128k',
    type: 'mp3',
    tags: ['Freeform', 'Eclectic']
  },
  {
    id: 'us-wnyc',
    name: 'WNYC FM',
    city: 'New York',
    country: 'USA',
    lat: 40.7128,
    lng: -74.0060,
    streamUrl: 'https://fm939.wnyc.org/wnycfm-web',
    type: 'mp3',
    tags: ['News', 'Talk']
  },
  {
    id: 'ar-metro',
    name: 'Metro 95.1',
    city: 'Buenos Aires',
    country: 'Argentina',
    lat: -34.6037,
    lng: -58.3816,
    streamUrl: 'https://playerservices.streamtheworld.com/api/livestream-redirect/METROFMAAC.aac',
    type: 'mp3',
    tags: ['Rock', 'Pop']
  },
  {
    id: 'cl-futuro',
    name: 'Futuro 88.9',
    city: 'Santiago',
    country: 'Chile',
    lat: -33.4489,
    lng: -70.6693,
    streamUrl: 'https://playerservices.streamtheworld.com/api/livestream-redirect/FUTURO_SC',
    type: 'mp3',
    tags: ['Rock', 'Alternative']
  },
  {
    id: 'fr-fip',
    name: 'FIP',
    city: 'Paris',
    country: 'France',
    lat: 48.8566,
    lng: 2.3522,
    streamUrl: 'https://icecast.radiofrance.fr/fip-midfi.mp3',
    type: 'mp3',
    tags: ['Eclectic', 'Jazz']
  },
  {
    id: 'fr-nova',
    name: 'Radio Nova',
    city: 'Paris',
    country: 'France',
    lat: 48.8666,
    lng: 2.3422,
    streamUrl: 'https://novazz.ice.infomaniak.ch/novazz-128.mp3',
    type: 'mp3',
    tags: ['Soul', 'Funk']
  },
  {
    id: 'fr-franceinfo',
    name: 'France Info',
    city: 'Paris',
    country: 'France',
    lat: 48.8466,
    lng: 2.3622,
    streamUrl: 'https://icecast.radiofrance.fr/franceinfo-midfi.mp3',
    type: 'mp3',
    tags: ['News', 'Talk']
  },
  {
    id: 'de-dlf',
    name: 'Deutschlandfunk',
    city: 'Cologne',
    country: 'Germany',
    lat: 50.9375,
    lng: 6.9603,
    streamUrl: 'https://st01.sslstream.dlf.de/dlf/01/128/mp3/stream.mp3',
    type: 'mp3',
    tags: ['News', 'Culture']
  },
  {
    id: 'de-radioeins',
    name: 'radioeins',
    city: 'Berlin',
    country: 'Germany',
    lat: 52.5200,
    lng: 13.4050,
    streamUrl: 'https://www.radioeins.de/livemp3',
    type: 'mp3',
    tags: ['Rock', 'Alternative']
  },
  {
    id: 'de-br-klassik',
    name: 'BR-Klassik',
    city: 'Munich',
    country: 'Germany',
    lat: 48.1351,
    lng: 11.5820,
    streamUrl: 'https://dispatcher.rndfnk.com/br/brklassik/live/mp3/mid',
    type: 'mp3',
    tags: ['Classical', 'Orchestra']
  },
  {
    id: 'nl-3fm',
    name: 'NPO 3FM',
    city: 'Amsterdam',
    country: 'Netherlands',
    lat: 52.3676,
    lng: 4.9041,
    streamUrl: 'https://icecast.omroep.nl/3fm-bb-mp3',
    type: 'mp3',
    tags: ['Pop', 'Alternative']
  },
  {
    id: 'nl-radio4',
    name: 'NPO Radio 4',
    city: 'Amsterdam',
    country: 'Netherlands',
    lat: 52.3776,
    lng: 4.8941,
    streamUrl: 'https://icecast.omroep.nl/radio4-bb-mp3',
    type: 'mp3',
    tags: ['Classical', 'Culture']
  },
  {
    id: 'be-stubru',
    name: 'Studio Brussel',
    city: 'Brussels',
    country: 'Belgium',
    lat: 50.8503,
    lng: 4.3517,
    streamUrl: 'https://icecast.vrtcdn.be/stubru-high.mp3',
    type: 'mp3',
    tags: ['Alternative', 'Rock']
  },
  {
    id: 'be-klara',
    name: 'Klara',
    city: 'Brussels',
    country: 'Belgium',
    lat: 50.8603,
    lng: 4.3417,
    streamUrl: 'https://icecast.vrtcdn.be/klara-high.mp3',
    type: 'mp3',
    tags: ['Classical', 'Jazz']
  },
  {
    id: 'ch-srf3',
    name: 'SRF 3',
    city: 'Zurich',
    country: 'Switzerland',
    lat: 47.3769,
    lng: 8.5417,
    streamUrl: 'https://stream.srg-ssr.ch/m/drs3/mp3_128',
    type: 'mp3',
    tags: ['Pop', 'Rock']
  },
  {
    id: 'ch-jazz',
    name: 'Radio Swiss Jazz',
    city: 'Bern',
    country: 'Switzerland',
    lat: 46.9480,
    lng: 7.4474,
    streamUrl: 'https://stream.srg-ssr.ch/m/rsj/mp3_128',
    type: 'mp3',
    tags: ['Jazz', 'Smooth']
  },
  {
    id: 'ch-classic',
    name: 'Radio Swiss Classic',
    city: 'Bern',
    country: 'Switzerland',
    lat: 46.9580,
    lng: 7.4374,
    streamUrl: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128',
    type: 'mp3',
    tags: ['Classical', 'Orchestra']
  },
  {
    id: 'at-fm4',
    name: 'FM4',
    city: 'Vienna',
    country: 'Austria',
    lat: 48.2082,
    lng: 16.3738,
    streamUrl: 'https://orf-live.ors-shoutcast.at/fm4-q2a',
    type: 'mp3',
    tags: ['Alternative', 'Electronic']
  },
  {
    id: 'at-oe1',
    name: 'Ö1',
    city: 'Vienna',
    country: 'Austria',
    lat: 48.1982,
    lng: 16.3838,
    streamUrl: 'https://orf-live.ors-shoutcast.at/oe1-q2a',
    type: 'mp3',
    tags: ['Classical', 'Culture']
  },
  {
    id: 'it-rai3',
    name: 'Rai Radio 3',
    city: 'Rome',
    country: 'Italy',
    lat: 41.9028,
    lng: 12.4964,
    streamUrl: 'https://icestreaming.rai.it/3.mp3',
    type: 'mp3',
    tags: ['Classical', 'Culture']
  },
  {
    id: 'pt-antena3',
    name: 'Antena 3',
    city: 'Lisbon',
    country: 'Portugal',
    lat: 38.7223,
    lng: -9.1393,
    streamUrl: 'https://radiocast.rtp.pt/antena380a.mp3',
    type: 'mp3',
    tags: ['Alternative', 'Rock']
  },
  {
    id: 'ie-rte-lyric',
    name: 'RTÉ Lyric FM',
    city: 'Dublin',
    country: 'Ireland',
    lat: 53.3498,
    lng: -6.2603,
    streamUrl: 'https://icecast2.rte.ie/lyric',
    type: 'mp3',
    tags: ['Classical', 'Arts']
  },
  {
    id: 'no-p3',
    name: 'NRK P3',
    city: 'Oslo',
    country: 'Norway',
    lat: 59.9139,
    lng: 10.7522,
    streamUrl: 'https://lyd.nrk.no/nrk_radio_p3_mp3_h',
    type: 'mp3',
    tags: ['Pop', 'Urban']
  },
  {
    id: 'no-jazz',
    name: 'NRK Jazz',
    city: 'Oslo',
    country: 'Norway',
    lat: 59.9239,
    lng: 10.7422,
    streamUrl: 'https://lyd.nrk.no/nrk_radio_jazz_mp3_h',
    type: 'mp3',
    tags: ['Jazz', 'Blues']
  },
  {
    id: 'se-p3',
    name: 'Sveriges Radio P3',
    city: 'Stockholm',
    country: 'Sweden',
    lat: 59.3293,
    lng: 18.0686,
    streamUrl: 'https://sverigesradio.se/topsy/direkt/164-hi-mp3',
    type: 'mp3',
    tags: ['Pop', 'Swedish']
  },
  {
    id: 'dk-p3',
    name: 'DR P3',
    city: 'Copenhagen',
    country: 'Denmark',
    lat: 55.6761,
    lng: 12.5683,
    streamUrl: 'https://live-icy.dr.dk/A/A05H.mp3',
    type: 'mp3',
    tags: ['Pop', 'Danish']
  },
  {
    id: 'cz-vltava',
    name: 'Vltava',
    city: 'Prague',
    country: 'Czech Republic',
    lat: 50.0755,
    lng: 14.4378,
    streamUrl: 'https://rozhlas.stream/vltava_mp3_128.mp3',
    type: 'mp3',
    tags: ['Classical', 'Culture']
  },
  {
    id: 'gr-cosmos',
    name: 'Kosmos FM',
    city: 'Athens',
    country: 'Greece',
    lat: 37.9838,
    lng: 23.7275,
    streamUrl: 'https://radiostreaming.ert.gr/ert-kosmos',
    type: 'mp3',
    tags: ['World', 'Jazz']
  }
];

export const GLOBE_RADIUS = 5;
export const CAMERA_Z_START = 12;
