
import React, { useEffect, useState } from 'react';
import { Station } from '../types';
import { Play, Pause, Volume2, VolumeX, Radio, Globe, Search, Wifi, WifiOff } from 'lucide-react';

interface UIOverlayProps {
  currentStation: Station | null;
  isPlaying: boolean;
  isLoading: boolean;
  error: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (vol: number) => void;
  onSelectStation: (id: string) => void; // Helper for list selection
}

const UIOverlay: React.FC<UIOverlayProps> = ({
  currentStation,
  isPlaying,
  isLoading,
  error,
  volume,
  onTogglePlay,
  onVolumeChange,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(0.8);

  // Update local time for the station's location
  useEffect(() => {
    if (!currentStation) {
      setCurrentTime('');
      return;
    }
    
    const updateTime = () => {
      // Rough approximation of time zone based on longitude
      const offset = Math.round(currentStation.lng / 15);
      const now = new Date();
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const stationTime = new Date(utc + (3600000 * offset));
      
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

  return (
    <>
      {/* Header / Logo */}
      <div className="absolute top-0 left-0 p-6 z-10 pointer-events-none">
        <h1 className="text-3xl font-bold tracking-tighter text-white drop-shadow-lg flex items-center gap-2">
            <Globe className="text-green-400" />
            <span>RADIO <span className="text-green-400">ORBIT</span></span>
        </h1>
        <p className="text-xs text-gray-400 font-mono-tech mt-1 tracking-widest">LIVE GLOBAL TUNER v1.0</p>
      </div>

      {/* Bottom Left: Station Info & Controls */}
      <div className="absolute bottom-8 left-8 z-10 w-full max-w-sm">
        
        {/* Connection Status Indicator */}
        <div className="mb-4 flex items-center gap-2 font-mono-tech text-xs">
            {error ? (
                <div className="flex items-center text-red-500 animate-pulse">
                    <WifiOff size={14} className="mr-2"/> SIGNAL LOST
                </div>
            ) : isLoading ? (
                 <div className="flex items-center text-yellow-400 animate-pulse">
                    <Wifi size={14} className="mr-2"/> TUNING...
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

        {/* Glass Panel */}
        <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden relative group transition-all duration-300 hover:bg-black/70">
          
          {/* Noise Texture Overlay (Optional Aesthetic) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

          {currentStation ? (
            <>
              {/* Station Details */}
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-2">
                  <div>
                     <h2 className="text-2xl font-bold text-white leading-tight">{currentStation.city}</h2>
                     <h3 className="text-sm text-gray-400 font-medium uppercase tracking-wide">{currentStation.country}</h3>
                  </div>
                  {currentTime && (
                    <div className="text-right">
                      <div className="font-mono-tech text-green-400 text-xl">{currentTime}</div>
                      <div className="text-[10px] text-gray-500 uppercase">Local Time</div>
                    </div>
                  )}
                </div>

                <div className="my-4 border-t border-white/10"></div>

                <div className="flex items-center justify-between">
                    <div className="flex-1 mr-4">
                         <div className="text-lg font-semibold text-green-300 truncate">{currentStation.name}</div>
                         <div className="flex gap-2 mt-1">
                            {currentStation.tags.map(tag => (
                                <span key={tag} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400 border border-white/5">
                                    #{tag}
                                </span>
                            ))}
                         </div>
                    </div>
                    
                    {/* Play Button */}
                    <button 
                        onClick={onTogglePlay}
                        disabled={isLoading}
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 ${
                            error ? 'bg-red-500/20 text-red-500 border border-red-500' :
                            isLoading ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500' :
                            'bg-green-500 text-black hover:bg-green-400'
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

                {/* Volume Slider */}
                <div className="mt-6 flex items-center gap-3 group/vol">
                    <button onClick={handleMuteToggle} className="text-gray-400 hover:text-white transition-colors">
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
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
                <Radio size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-sm">Spin the globe and click a green dot to tune in.</p>
            </div>
          )}
        </div>
      </div>

      {/* Crosshair in center of screen (Aesthetic) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-30">
          <div className="w-[200px] h-[200px] border border-white/10 rounded-full flex items-center justify-center relative">
             <div className="w-1 h-4 bg-green-500/50 absolute top-0"></div>
             <div className="w-1 h-4 bg-green-500/50 absolute bottom-0"></div>
             <div className="w-4 h-1 bg-green-500/50 absolute left-0"></div>
             <div className="w-4 h-1 bg-green-500/50 absolute right-0"></div>
             <div className="w-2 h-2 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></div>
          </div>
      </div>
      
      {/* Overlay Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
    </>
  );
};

export default UIOverlay;
