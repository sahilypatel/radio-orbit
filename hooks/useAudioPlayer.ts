import { useState, useEffect, useRef, useCallback } from 'react';
import Hls from 'hls.js';
import { Station } from '../types';
import { reportPlay } from '../services/stations';

// Live streams that haven't started by now are treated as offline.
const CONNECT_TIMEOUT = 15000;

export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export const useAudioPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  const tokenRef = useRef(0);
  const stationRef = useRef<Station | null>(null);

  const [station, setStation] = useState<Station | null>(null);
  const [status, setStatus] = useState<PlayerStatus>('idle');
  const [volume, setVolume] = useState(0.8);

  const teardown = useCallback(() => {
    window.clearTimeout(timeoutRef.current);
    hlsRef.current?.destroy();
    hlsRef.current = null;
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }, []);

  const fail = useCallback(() => {
    teardown();
    setStatus('error');
  }, [teardown]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audioRef.current = audio;

    const handlePlaying = () => {
      window.clearTimeout(timeoutRef.current);
      setStatus('playing');
    };
    const handleWaiting = () => setStatus((s) => (s === 'playing' ? 'loading' : s));
    const handlePause = () => setStatus((s) => (s === 'playing' ? 'paused' : s));
    const handleError = () => {
      if (stationRef.current && audio.getAttribute('src')) fail();
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      teardown();
    };
  }, [fail, teardown]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  // Called straight from click handlers so mobile browsers count it as a user gesture.
  const tune = useCallback(
    (next: Station) => {
      const audio = audioRef.current;
      if (!audio) return;
      const token = ++tokenRef.current;

      teardown();
      stationRef.current = next;
      setStation(next);
      setStatus('loading');

      timeoutRef.current = window.setTimeout(() => {
        if (token === tokenRef.current) fail();
      }, CONNECT_TIMEOUT);

      const nativeHls = audio.canPlayType('application/vnd.apple.mpegurl') !== '';
      if (next.type === 'hls' && !nativeHls) {
        if (!Hls.isSupported()) {
          fail();
          return;
        }
        const hls = new Hls({ enableWorker: true });
        hlsRef.current = hls;
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal && token === tokenRef.current) fail();
        });
        hls.loadSource(next.streamUrl);
        hls.attachMedia(audio);
      } else {
        audio.src = next.streamUrl;
      }

      audio.play().catch((error: DOMException) => {
        if (token !== tokenRef.current) return;
        // Autoplay blocked: leave the station loaded and let the user press play.
        if (error.name === 'NotAllowedError') {
          window.clearTimeout(timeoutRef.current);
          setStatus('paused');
        }
      });

      reportPlay(next);
    },
    [fail, teardown]
  );

  // Pausing live radio stops it; playing again reconnects to the live edge.
  const togglePlay = useCallback(() => {
    const current = stationRef.current;
    if (!current) return;
    if (status === 'playing' || status === 'loading') {
      tokenRef.current++;
      teardown();
      setStatus('paused');
    } else {
      tune(current);
    }
  }, [status, teardown, tune]);

  return {
    station,
    status,
    isPlaying: status === 'playing',
    isLoading: status === 'loading',
    error: status === 'error',
    volume,
    setVolume,
    togglePlay,
    tune,
  };
};
