
import { Station } from './types';

export const STATIONS: Station[] = [
  // --- NORTH AMERICA ---
  {
    id: 'us-kexp',
    name: 'KEXP 90.3',
    city: 'Seattle',
    country: 'USA',
    lat: 47.6062,
    lng: -122.3321,
    streamUrl: 'https://live.kexp.org/kexp128.mp3',
    type: 'mp3',
    tags: ['Indie', 'Alternative']
  },
  {
    id: 'us-kcrw',
    name: 'KCRW Eclectic',
    city: 'Santa Monica',
    country: 'USA',
    lat: 34.0195,
    lng: -118.4912,
    streamUrl: 'https://kcrw.streamguys1.com/kcrw_192k_mp3_e24',
    type: 'mp3',
    tags: ['Eclectic', 'Culture']
  },
  {
    id: 'us-somafm',
    name: 'SomaFM Groove Salad',
    city: 'San Francisco',
    country: 'USA',
    lat: 37.7749,
    lng: -122.4194,
    streamUrl: 'https://ice6.somafm.com/groovesalad-128-mp3',
    type: 'mp3',
    tags: ['Ambient', 'Chill']
  },
  {
    id: 'mx-ibero',
    name: 'Ibero 90.9',
    city: 'Mexico City',
    country: 'Mexico',
    lat: 19.4326,
    lng: -99.1332,
    streamUrl: 'https://s2.mexside.net/8002/stream',
    type: 'mp3',
    tags: ['Alternative', 'Rock']
  },

  // --- SOUTH AMERICA ---
  {
    id: 'br-usp',
    name: 'Rádio USP',
    city: 'São Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lng: -46.6333,
    streamUrl: 'https://icecast.usp.br/radio_usp_sp_128.mp3',
    type: 'mp3',
    tags: ['University', 'MPB']
  },
  {
    id: 'ar-aspen',
    name: 'Aspen 102.3',
    city: 'Buenos Aires',
    country: 'Argentina',
    lat: -34.6037,
    lng: -58.3816,
    streamUrl: 'https://27343.live.streamtheworld.com/ASPEN_SC',
    type: 'mp3',
    tags: ['Pop', 'Classics']
  },

  // --- EUROPE ---
  {
    id: 'uk-bbc-6',
    name: 'BBC Radio 6',
    city: 'London',
    country: 'UK',
    lat: 51.5074,
    lng: -0.1278,
    streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_6music',
    type: 'mp3',
    tags: ['Alternative', 'Indie']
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
    id: 'de-fluxfm',
    name: 'FluxFM',
    city: 'Berlin',
    country: 'Germany',
    lat: 52.5200,
    lng: 13.4050,
    streamUrl: 'https://fluxfm.streamabc.net/flx-berlin-mp3-128-3344321',
    type: 'mp3',
    tags: ['Indie', 'Club']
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
    tags: ['Jazz', 'Soul']
  },
  {
    id: 'it-rai1',
    name: 'Rai Radio 1',
    city: 'Rome',
    country: 'Italy',
    lat: 41.9028,
    lng: 12.4964,
    streamUrl: 'https://icestreaming.rai.it/1.mp3',
    type: 'mp3',
    tags: ['News', 'Italian']
  },
  {
    id: 'gr-en-lefko',
    name: 'En Lefko 87.7',
    city: 'Athens',
    country: 'Greece',
    lat: 37.9838,
    lng: 23.7275,
    streamUrl: 'https://stream.frontstage.kro.kr/enlefko877',
    type: 'mp3',
    tags: ['Alternative', 'Electronic']
  },

  // --- AFRICA ---
  {
    id: 'za-jacaranda',
    name: 'Jacaranda FM',
    city: 'Pretoria',
    country: 'South Africa',
    lat: -25.7479,
    lng: 28.2293,
    streamUrl: 'https://jacaranda.ecr.co.za/jacaranda.mp3',
    type: 'mp3',
    tags: ['Hits', 'Pop']
  },

  // --- ASIA ---
  {
    id: 'jp-shonan',
    name: 'Shonan Beach FM',
    city: 'Hayama',
    country: 'Japan',
    lat: 35.2722,
    lng: 139.5815,
    streamUrl: 'https://beachfm.out.airtime.pro/beachfm_a',
    type: 'mp3',
    tags: ['Jazz', 'Lounge']
  },
  {
    id: 'sg-gold905',
    name: 'Gold 905',
    city: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    streamUrl: 'https://18973.live.streamtheworld.com/GOLD905_SC',
    type: 'mp3',
    tags: ['Classics', 'Oldies']
  },
  {
    id: 'ph-monster',
    name: 'Monster RX 93.1',
    city: 'Manila',
    country: 'Philippines',
    lat: 14.5995,
    lng: 120.9842,
    streamUrl: 'https://s4.radio.co/s48408f33b/listen',
    type: 'mp3',
    tags: ['Top 40', 'Pop']
  },

  // --- OCEANIA ---
  {
    id: 'au-triplej',
    name: 'Triple J',
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lng: 151.2093,
    streamUrl: 'https://mediaserviceslive.akamaized.net/hls/live/2038301/triplej/master.m3u8',
    type: 'hls',
    tags: ['Alternative', 'Indie']
  }
];

export const GLOBE_RADIUS = 5;
export const CAMERA_Z_START = 12;
