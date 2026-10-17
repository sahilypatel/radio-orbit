import React, { useEffect, useMemo, useState } from 'react';
import { Station } from '../types';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  Globe,
  Search,
  Shuffle,
  Wifi,
  WifiOff,
  X,
  Navigation,
} from 'lucide-react';

interface UIOverlayProps {
  stations: Station[];
  directory: 'loading' | 'live' | 'offline';
  currentStation: Station | null;
  isPlaying: boolean;
  isLoading: boolean;
  error: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (vol: number) => void;
  onSelectStation: (station: Station) => void;
  onTryNearby: () => void;
  onShuffle: () => void;
}

const MAX_RESULTS = 8;

const StationSearch: React.FC<{
  stations: Station[];
  onSelect: (station: Station) => void;
  onShuffle: () => void;
}> = ({ stations, onSelect, onShuffle }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return stations
      .filter((s) =>
        [s.name, s.city, s.country, ...s.tags].some((field) => field.toLowerCase().includes(q))
      )
      .slice(0, MAX_RESULTS);
  }, [query, stations]);

  return (
    <div className="absolute top-24 sm:top-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-20">
      <div className="flex gap-2">
        <div className="flex-1 flex items-center gap-2 px-3 h-11 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 focus-within:border-green-500/50 transition-colors">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results[0]) {
                onSelect(results[0]);
                setQuery('');
              }
              if (e.key === 'Escape') setQuery('');
            }}
            placeholder="Search stations, cities, genres"
            className="flex-1 min-w-0 bg-transparent text-sm text-white placeholder-gray-500 outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-500 hover:text-white">
              <X size={14} />
            </button>
          )}
        </div>
        <button
          onClick={onShuffle}
          title="Random station"
          className="w-11 h-11 shrink-0 flex items-center justify-center rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 text-gray-300 hover:text-green-400 hover:border-green-500/50 transition-colors"
        >
          <Shuffle size={16} />
        </button>
      </div>

      {query.trim() && (
        <div className="mt-2 rounded-xl bg-black/80 backdrop-blur-xl border border-white/10 overflow-hidden">
          {results.length ? (
            results.map((station) => (
              <button
                key={station.id}
                onClick={() => {
                  onSelect(station);
                  setQuery('');
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-white/5 border-b border-white/5 last:border-0"
              >
                <div className="text-sm text-white truncate">{station.name}</div>
                <div className="text-xs text-gray-500 truncate">
                  {[station.city, station.country].filter(Boolean).join(', ')}
                </div>
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">No stations found</div>
          )}
        </div>
      )}
    </div>
  );
};

const UIOverlay: React.FC<UIOverlayProps> = ({
  stations,
  directory,
  currentStation,
  isPlaying,
  isLoading,
  error,
  volume,
  onTogglePlay,
  onVolumeChange,
  onSelectStation,
  onTryNearby,
  onShuffle,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.8);
  const [faviconFailed, setFaviconFailed] = useState(false);

  useEffect(() => setFaviconFailed(false), [currentStation?.id]);

  useEffect(() => {
    if (!currentStation) {
      setCurrentTime('');
      return;
    }

    const updateTime = () => {
      // Rough approximation of time zone based on longitude
      const offset = Math.round(currentStation.lng / 15);
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const stationTime = new Date(utc + 3600000 * offset);
      setCurrentTime(stationTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [currentStation]);

  const handleMuteToggle = () => {
    if (isMuted) {
      onVolumeChange(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      onVolumeChange(0);
      setIsMuted(true);
    }
  };

  const place = currentStation?.city || currentStation?.country;
  const subPlace = currentStation?.city ? currentStation.country : '';

  return (
    <>
      <div className="absolute top-0 left-0 p-4 sm:p-6 z-10 pointer-events-none">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tighter text-white drop-shadow-lg flex items-center gap-2">
          <Globe className="text-green-400" />
          <span>
            RADIO <span className="text-green-400">ORBIT</span>
          </span>
        </h1>
        <p className="text-xs text-gray-400 font-mono-tech mt-1 tracking-widest">
          {directory === 'loading'
            ? 'SCANNING FREQUENCIES...'
            : `LIVE GLOBAL TUNER · ${stations.length.toLocaleString()} STATIONS`}
        </p>
      </div>

      <StationSearch stations={stations} onSelect={onSelectStation} onShuffle={onShuffle} />

      <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-auto z-10 sm:w-full sm:max-w-sm">
        <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs">
          {error ? (
            <div className="flex items-center text-red-500">
              <WifiOff size={14} className="mr-2" /> STATION OFFLINE
            </div>
          ) : isLoading ? (
            <div className="flex items-center text-yellow-400 animate-pulse">
              <Wifi size={14} className="mr-2" /> TUNING...
            </div>
          ) : isPlaying ? (
            <div className="flex items-center text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-ping mr-3"></div>
              <span className="tracking-widest">LIVE BROADCAST</span>
            </div>
          ) : (
            <div className="text-gray-500 tracking-widest">READY TO TUNE</div>
          )}
        </div>

        <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-6 shadow-2xl overflow-hidden relative transition-all duration-300 hover:bg-black/70">
          {currentStation ? (
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2 gap-4">
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold text-white leading-tight truncate">{place}</h2>
                  {subPlace && (
                    <h3 className="text-sm text-gray-400 font-medium uppercase tracking-wide truncate">
                      {subPlace}
                    </h3>
                  )}
                </div>
                {currentTime && (
                  <div className="text-right shrink-0">
                    <div className="font-mono-tech text-green-400 text-xl">{currentTime}</div>
                    <div className="text-[10px] text-gray-500 uppercase">Local Time</div>
                  </div>
                )}
              </div>

              <div className="my-4 border-t border-white/10"></div>

              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 mr-4 flex items-center gap-3">
                  {currentStation.favicon && !faviconFailed && (
                    <img
                      src={currentStation.favicon}
                      alt=""
                      onError={() => setFaviconFailed(true)}
                      className="w-10 h-10 rounded-lg object-cover bg-white/5 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-lg font-semibold text-green-300 truncate">
                      {currentStation.name}
                    </div>
                    {currentStation.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {currentStation.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400 border border-white/5"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={onTogglePlay}
                  title={error ? 'Retry' : isPlaying || isLoading ? 'Stop' : 'Play'}
                  className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 ${
                    error
                      ? 'bg-red-500/20 text-red-500 border border-red-500'
                      : isLoading
                        ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500'
                        : 'bg-green-500 text-black hover:bg-green-400'
                  }`}
                >
                  {isLoading ? (
                    <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  ) : isPlaying ? (
                    <Pause fill="currentColor" size={24} />
                  ) : (
                    <Play fill="currentColor" className="ml-1" size={24} />
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
                  <p className="text-xs text-red-300">This station isn't broadcasting right now.</p>
                  <button
                    onClick={onTryNearby}
                    className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-green-400 hover:text-green-300"
                  >
                    <Navigation size={12} /> Try nearby
                  </button>
                </div>
              )}

              <div className="mt-5 flex items-center gap-3 group/vol">
                <button
                  onClick={handleMuteToggle}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden cursor-pointer group-hover/vol:h-1.5 transition-all">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div
                    className="h-full bg-green-500 rounded-full transition-all duration-100"
                    style={{ width: `${volume * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500">
              <Radio size={40} className="mx-auto mb-3 opacity-20" />
              <p className="text-sm">Spin the globe and tap a green dot to tune in.</p>
              <button
                onClick={onShuffle}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-green-400 hover:text-green-300"
              >
                <Shuffle size={12} /> Surprise me
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
    </>
  );
};

export default UIOverlay;
