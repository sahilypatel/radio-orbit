
import { useState, useEffect, useRef, useCallback } from 'react';
import Hls from 'hls.js';
import { Station } from '../types';

// Proxy list to bypass CORS on MP3 streams (many radio servers block cross-origin)
const MP3_PROXIES = [
  'https://corsproxy.io/?',
  'https://api.allorigins.win/raw?url=',
];

const buildSources = (station: Station): string[] => {
  // HLS: keep direct only (Hls.js handles CORS differently)
  if (station.type === 'hls') return [station.streamUrl];
  // MP3: try direct first, then proxies
  return [
    station.streamUrl,
    ...MP3_PROXIES.map((p) => `${p}${encodeURIComponent(station.streamUrl)}`),
  ];
};

export const useAudioPlayer = (station: Station | null) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const stationRef = useRef<Station | null>(null);
  const sourcesRef = useRef<string[]>([]);
  const sourceIndexRef = useRef(0);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [volume, setVolume] = useState(0.8);

  // Initialize Audio Element
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;
    audio.volume = volume;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => setIsLoading(false);
    
    const handleError = (e: Event) => {
      const target = e.target as HTMLAudioElement;
      if (!target) return;

      const err = target.error;

      // Ignore errors if no source is set
      if (!target.src || target.src === window.location.href) return;

      // Try next source if available (for MP3 with proxies)
      const sources = sourcesRef.current;
      const idx = sourceIndexRef.current;
      if (sources.length > 0 && idx < sources.length - 1) {
        const nextIdx = idx + 1;
        sourceIndexRef.current = nextIdx;
        const nextSrc = sources[nextIdx];
        target.pause();
        target.src = nextSrc;
        try {
          target.load();
          target.play().catch(() => {});
        } catch (_) {
          // ignore load/play errors; will fall through to error UI if next also fails
        }
        setError(false);
        setIsLoading(true);
        setIsPlaying(false);
        return;
      }

      if (err) {
        console.error(`Audio Playback Error: Code ${err.code} - ${err.message}`);
      } else {
        console.error('Unknown Audio Error occurred');
      }

      setError(true);
      setIsLoading(false);
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('error', handleError);
      
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
      audio.pause();
      audio.src = '';
      audio.load();
    };
  }, []);

  // Handle Volume Changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle Station Change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Reset UI state
    setIsLoading(!!station);
    setError(false);
    setIsPlaying(false);
    
    stationRef.current = station;
    sourcesRef.current = station ? buildSources(station) : [];
    sourceIndexRef.current = 0;

    // Cleanup previous HLS instance
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    // Fully stop previous audio
    audio.pause();
    audio.removeAttribute('src');
    try {
      audio.load(); 
    } catch (e) {
      // Ignore load interruptions
    }

    if (!station) return;

    const playAudio = async () => {
      try {
        if (audioRef.current) await audioRef.current.play();
      } catch (e) {
        console.warn("Autoplay was prevented or the stream failed to start.", e);
        setIsPlaying(false);
      }
    };

    // HLS Stream Handling
    if (station.type === 'hls') {
      if (Hls.isSupported()) {
        const hls = new Hls({
            enableWorker: true,
            lowLatencyMode: true,
            backBufferLength: 60,
        });
        
        hlsRef.current = hls;
        hls.loadSource(sourcesRef.current[0]);
        hls.attachMedia(audio);
        
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          playAudio();
        });
        
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (!data) return;
          
          if (data.fatal) {
             console.warn(`HLS Fatal Error: ${data.type} - ${data.details}`);
             switch (data.type) {
                case Hls.ErrorTypes.NETWORK_ERROR:
                    console.log('Attempting HLS network recovery...');
                    hls.startLoad();
                    break;
                case Hls.ErrorTypes.MEDIA_ERROR:
                    console.log('Attempting HLS media recovery...');
                    hls.recoverMediaError();
                    break;
                default:
                    console.error('Unrecoverable HLS error. Destroying instance.');
                    hls.destroy();
                    setError(true);
                    setIsLoading(false);
                    break;
             }
          }
        });
      } 
      // Native HLS (Safari/iOS)
      else if (audio.canPlayType('application/vnd.apple.mpegurl')) {
        audio.src = station.streamUrl;
        playAudio();
      } else {
        console.error("HLS playback is not supported in this browser.");
        setError(true);
        setIsLoading(false);
      }
    } 
    // Standard MP3/Direct Stream Handling
    else {
      const source = sourcesRef.current[0];
      audio.src = source;
      playAudio();
    }

  }, [station]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current || !station) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      if (error) {
         // Retry: advance to next source if available, else retry current
         const sources = sourcesRef.current;
         const idx = sourceIndexRef.current;
         const nextIdx = Math.min(idx + 1, Math.max(sources.length - 1, 0));
         sourceIndexRef.current = nextIdx;
         const retrySrc = sources[nextIdx] ?? station.streamUrl;
         audioRef.current.src = retrySrc;
         setError(false);
         setIsLoading(true);
      }
      audioRef.current.play().catch(e => {
        console.error("Manual playback initiation failed:", e);
      });
    }
  }, [isPlaying, station, error]);

  return {
    isPlaying,
    isLoading,
    error,
    volume,
    setVolume,
    togglePlay
  };
};
