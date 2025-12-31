
import { Station } from './types';

export const STATIONS: Station[] = [
  // === NORTH AMERICA ===
  
  // USA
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
    id: 'us-kcrw',
    name: 'KCRW',
    city: 'Los Angeles',
    country: 'USA',
    lat: 34.0195,
    lng: -118.4912,
    streamUrl: 'https://kcrw.streamguys1.com/kcrw_192k_mp3_e24',
    type: 'mp3',
    tags: ['Eclectic', 'NPR']
  },
  {
    id: 'us-somafm-groove',
    name: 'SomaFM Groove Salad',
    city: 'San Francisco',
    country: 'USA',
    lat: 37.7749,
    lng: -122.4194,
    streamUrl: 'https://ice4.somafm.com/groovesalad-128-mp3',
    type: 'mp3',
    tags: ['Ambient', 'Chill']
  },
  {
    id: 'us-somafm-defcon',
    name: 'SomaFM DEF CON',
    city: 'San Francisco',
    country: 'USA',
    lat: 37.7849,
    lng: -122.4094,
    streamUrl: 'https://ice4.somafm.com/defcon-128-mp3',
    type: 'mp3',
    tags: ['Electronic', 'Dark']
  },
  {
    id: 'us-jazz24',
    name: 'Jazz24',
    city: 'Seattle',
    country: 'USA',
    lat: 47.6162,
    lng: -122.3421,
    streamUrl: 'https://live.wostreaming.net/direct/ppm-jazz24aac-ibc1',
    type: 'mp3',
    tags: ['Jazz', 'Classics']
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
    id: 'us-classical',
    name: 'Classical KUSC',
    city: 'Los Angeles',
    country: 'USA',
    lat: 34.0522,
    lng: -118.2437,
    streamUrl: 'https://kusc.streamguys1.com/kusc-128k.mp3',
    type: 'mp3',
    tags: ['Classical', 'Orchestra']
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

  // Canada
  {
    id: 'ca-cbc-music',
    name: 'CBC Music',
    city: 'Toronto',
    country: 'Canada',
    lat: 43.6532,
    lng: -79.3832,
    streamUrl: 'https://cbcradiolive.akamaized.net/hls/live/2041653/ES_R2TOR/master.m3u8',
    type: 'hls',
    tags: ['Canadian', 'Mixed']
  },
  {
    id: 'ca-cfuv',
    name: 'CFUV 101.9',
    city: 'Victoria',
    country: 'Canada',
    lat: 48.4284,
    lng: -123.3656,
    streamUrl: 'https://ais-sa2.cdnstream1.com/2440_128.mp3',
    type: 'mp3',
    tags: ['College', 'Alternative']
  },

  // Mexico
  {
    id: 'mx-reactor',
    name: 'Reactor 105.7',
    city: 'Mexico City',
    country: 'Mexico',
    lat: 19.4326,
    lng: -99.1332,
    streamUrl: 'https://reactor.streaming-pro.com:6162/stream',
    type: 'mp3',
    tags: ['Rock', 'Alternative']
  },

  // === SOUTH AMERICA ===
  
  // Brazil
  {
    id: 'br-cultura',
    name: 'Cultura Brasil',
    city: 'São Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lng: -46.6333,
    streamUrl: 'https://stream.radio.co/s8f26b2f9e/listen',
    type: 'mp3',
    tags: ['Brazilian', 'Culture']
  },

  // Argentina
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

  // Chile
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

  // === EUROPE ===

  // UK
  {
    id: 'uk-bbc6',
    name: 'BBC Radio 6 Music',
    city: 'London',
    country: 'UK',
    lat: 51.5074,
    lng: -0.1278,
    streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_6music',
    type: 'mp3',
    tags: ['Alternative', 'Indie']
  },
  {
    id: 'uk-bbc1',
    name: 'BBC Radio 1',
    city: 'London',
    country: 'UK',
    lat: 51.5174,
    lng: -0.1378,
    streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_one',
    type: 'mp3',
    tags: ['Pop', 'Chart']
  },
  {
    id: 'uk-bbc4',
    name: 'BBC Radio 4',
    city: 'London',
    country: 'UK',
    lat: 51.4974,
    lng: -0.1178,
    streamUrl: 'https://stream.live.vc.bbcmedia.co.uk/bbc_radio_fourfm',
    type: 'mp3',
    tags: ['Talk', 'Culture']
  },
  {
    id: 'uk-absolute',
    name: 'Absolute Radio',
    city: 'London',
    country: 'UK',
    lat: 51.5274,
    lng: -0.1078,
    streamUrl: 'https://icecast.thisisdax.com/AbsoluteRadio',
    type: 'mp3',
    tags: ['Rock', 'Classics']
  },

  // France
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

  // Germany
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

  // Netherlands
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

  // Belgium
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

  // Switzerland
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

  // Austria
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

  // Italy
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

  // Spain
  {
    id: 'es-radio3',
    name: 'Radio 3',
    city: 'Madrid',
    country: 'Spain',
    lat: 40.4168,
    lng: -3.7038,
    streamUrl: 'https://dispatcher.rndfnk.com/crtve/radio3/main/mp3/high',
    type: 'mp3',
    tags: ['Alternative', 'Indie']
  },

  // Portugal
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

  // Ireland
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

  // Norway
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

  // Sweden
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

  // Denmark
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
    id: 'dk-p6',
    name: 'DR P6 Beat',
    city: 'Copenhagen',
    country: 'Denmark',
    lat: 55.6861,
    lng: 12.5583,
    streamUrl: 'https://live-icy.dr.dk/A/A29H.mp3',
    type: 'mp3',
    tags: ['Rock', 'Indie']
  },

  // Finland
  {
    id: 'fi-ylex',
    name: 'YleX',
    city: 'Helsinki',
    country: 'Finland',
    lat: 60.1695,
    lng: 24.9354,
    streamUrl: 'https://icecast.live.yle.fi/radio/ylex/icecast.audio',
    type: 'mp3',
    tags: ['Pop', 'Finnish']
  },

  // Poland
  {
    id: 'pl-trojka',
    name: 'Polskie Radio Trójka',
    city: 'Warsaw',
    country: 'Poland',
    lat: 52.2297,
    lng: 21.0122,
    streamUrl: 'https://stream.polskieradio.pl/pr3/pr3.sdp.mp3',
    type: 'mp3',
    tags: ['Culture', 'Music']
  },

  // Czech Republic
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

  // Greece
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
  },

  // Iceland
  {
    id: 'is-ras2',
    name: 'RÚV Rás 2',
    city: 'Reykjavik',
    country: 'Iceland',
    lat: 64.1466,
    lng: -21.9426,
    streamUrl: 'https://icecast.ruv.is/ras2/96.mp3',
    type: 'mp3',
    tags: ['Pop', 'Icelandic']
  },

  // === ASIA ===

  // Japan
  {
    id: 'jp-jwave',
    name: 'J-Wave',
    city: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lng: 139.6503,
    streamUrl: 'https://stream.j-wave.co.jp/jwave',
    type: 'mp3',
    tags: ['J-Pop', 'Urban']
  },

  // South Korea
  {
    id: 'kr-arirang',
    name: 'Arirang Radio',
    city: 'Seoul',
    country: 'South Korea',
    lat: 37.5665,
    lng: 126.9780,
    streamUrl: 'https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/playlist.m3u8',
    type: 'hls',
    tags: ['K-Pop', 'Korean']
  },

  // Hong Kong
  {
    id: 'hk-rthk4',
    name: 'RTHK Radio 4',
    city: 'Hong Kong',
    country: 'Hong Kong',
    lat: 22.3193,
    lng: 114.1694,
    streamUrl: 'https://rthkaudio4-lh.akamaihd.net/i/radio4_1@355870/master.m3u8',
    type: 'hls',
    tags: ['Classical', 'English']
  },

  // India
  {
    id: 'in-aib',
    name: 'All India Radio',
    city: 'Delhi',
    country: 'India',
    lat: 28.7041,
    lng: 77.1025,
    streamUrl: 'https://air.pc.cdn.bitgravity.com/air/live/pbaudio001/playlist.m3u8',
    type: 'hls',
    tags: ['Indian', 'Classical']
  },

  // Thailand
  {
    id: 'th-fm91',
    name: 'FM 91 Traffic',
    city: 'Bangkok',
    country: 'Thailand',
    lat: 13.7563,
    lng: 100.5018,
    streamUrl: 'https://streaming.thaipbs.or.th/live/fm91trafficradio/playlist.m3u8',
    type: 'hls',
    tags: ['Thai', 'Talk']
  },

  // Israel
  {
    id: 'il-kan88',
    name: 'Kan 88',
    city: 'Tel Aviv',
    country: 'Israel',
    lat: 32.0853,
    lng: 34.7818,
    streamUrl: 'https://kan88.media.kan.org.il/hls/live/2105694/2105694/master.m3u8',
    type: 'hls',
    tags: ['Hebrew', 'Culture']
  },

  // UAE
  {
    id: 'ae-lovin',
    name: 'Lovin Dubai',
    city: 'Dubai',
    country: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
    streamUrl: 'https://stream.zeno.fm/0u8h3wr2ztzuv',
    type: 'mp3',
    tags: ['Pop', 'International']
  },

  // === AFRICA ===

  // South Africa
  {
    id: 'za-5fm',
    name: '5FM',
    city: 'Johannesburg',
    country: 'South Africa',
    lat: -26.2041,
    lng: 28.0473,
    streamUrl: 'https://iono.fm/c/5207',
    type: 'mp3',
    tags: ['Dance', 'Urban']
  },
  {
    id: 'za-safm',
    name: 'SAfm',
    city: 'Cape Town',
    country: 'South Africa',
    lat: -33.9249,
    lng: 18.4241,
    streamUrl: 'https://iono.fm/c/6015',
    type: 'mp3',
    tags: ['News', 'Talk']
  },

  // Kenya
  {
    id: 'ke-capital',
    name: 'Capital FM Kenya',
    city: 'Nairobi',
    country: 'Kenya',
    lat: -1.2864,
    lng: 36.8172,
    streamUrl: 'https://capitalfm.streamguys1.com/capitalext.aac',
    type: 'mp3',
    tags: ['Hits', 'African']
  },

  // === OCEANIA ===

  // Australia
  {
    id: 'au-triplej',
    name: 'Triple J',
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lng: 151.2093,
    streamUrl: 'https://live-radio01.mediahubaustralia.com/2TJW/mp3/',
    type: 'mp3',
    tags: ['Alternative', 'Indie']
  },
  {
    id: 'au-doublej',
    name: 'Double J',
    city: 'Sydney',
    country: 'Australia',
    lat: -33.8588,
    lng: 151.2193,
    streamUrl: 'https://live-radio01.mediahubaustralia.com/DJDW/mp3/',
    type: 'mp3',
    tags: ['Indie', 'Classic']
  },
  {
    id: 'au-classic',
    name: 'ABC Classic',
    city: 'Melbourne',
    country: 'Australia',
    lat: -37.8136,
    lng: 144.9631,
    streamUrl: 'https://live-radio01.mediahubaustralia.com/ABCFM/mp3/',
    type: 'mp3',
    tags: ['Classical', 'Orchestra']
  },

  // New Zealand
  {
    id: 'nz-rnz-nat',
    name: 'RNZ National',
    city: 'Wellington',
    country: 'New Zealand',
    lat: -41.2865,
    lng: 174.7762,
    streamUrl: 'https://rnz-live.akamaized.net/national.mp3',
    type: 'mp3',
    tags: ['News', 'Talk']
  },
  {
    id: 'nz-rnz-concert',
    name: 'RNZ Concert',
    city: 'Wellington',
    country: 'New Zealand',
    lat: -41.2965,
    lng: 174.7662,
    streamUrl: 'https://rnz-live.akamaized.net/concert.mp3',
    type: 'mp3',
    tags: ['Classical', 'Jazz']
  }
];

export const GLOBE_RADIUS = 5;
export const CAMERA_Z_START = 12;
