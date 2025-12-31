
import { useState, useEffect, useRef, useCallback } from 'react';
import Hls from 'hls.js';
import { Station } from '../types';

export const useAudioPlayer = (station: Station | null) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  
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

        if (err) {
            console.error(`Audio Playback Error: Code ${err.code} - ${err.message}`);
        } else {
            console.error("Unknown Audio Error occurred");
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
        hls.loadSource(station.streamUrl);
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
      audio.src = station.streamUrl;
      playAudio();
    }

  }, [station]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current || !station) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      if (error) {
         // Simple reload on error retry
         const currentSrc = station.streamUrl;
         audioRef.current.src = currentSrc;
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
