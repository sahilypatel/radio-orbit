import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import Earth from './components/Earth';
import UIOverlay from './components/UIOverlay';
import { CAMERA_Z_START, FALLBACK_STATIONS } from './constants';
import { Station } from './types';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { loadStations } from './services/stations';

const distance = (a: Station, b: Station) => {
  const toRad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * toRad;
  const dLng = (b.lng - a.lng) * toRad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * toRad) * Math.cos(b.lat * toRad) * Math.sin(dLng / 2) ** 2;
  return 2 * Math.asin(Math.sqrt(h));
};

function App() {
  const [stations, setStations] = useState<Station[]>(FALLBACK_STATIONS);
  const [directory, setDirectory] = useState<'loading' | 'live' | 'offline'>('loading');
  const failed = useRef(new Set<string>());

  const player = useAudioPlayer();
  const currentStation = player.station;

  useEffect(() => {
    loadStations().then(({ stations, live }) => {
      setStations(stations);
      setDirectory(live ? 'live' : 'offline');
    });
  }, []);

  useEffect(() => {
    if (player.error && currentStation) failed.current.add(currentStation.id);
  }, [player.error, currentStation]);

  const selectStation = (station: Station) => {
    if (currentStation?.id === station.id && player.status !== 'error') return;
    player.tune(station);
  };

  const tryNearby = () => {
    if (!currentStation) return;
    const next = stations
      .filter((s) => s.id !== currentStation.id && !failed.current.has(s.id))
      .sort((a, b) => distance(currentStation, a) - distance(currentStation, b))[0];
    if (next) player.tune(next);
  };

  const shuffle = () => {
    const pool = stations.filter((s) => s.id !== currentStation?.id && !failed.current.has(s.id));
    if (pool.length) player.tune(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <div className="relative w-full h-[100dvh] bg-[#050505] text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, CAMERA_Z_START], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
          <directionalLight position={[-10, -5, -5]} intensity={0.4} color="#5e729a" />

          <Stars radius={250} depth={50} count={15000} factor={6} saturation={0} fade speed={1.5} />

          <Suspense
            fallback={
              <Html center>
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-4 border-green-500 border-t-transparent animate-spin"></div>
                  <div className="text-green-500 font-mono text-sm tracking-widest animate-pulse whitespace-nowrap">
                    CONNECTING TO SATELLITES...
                  </div>
                </div>
              </Html>
            }
          >
            <Earth
              stations={stations}
              onStationSelect={selectStation}
              selectedStation={currentStation}
            />
          </Suspense>

          <OrbitControls
            makeDefault
            enablePan={false}
            minDistance={5.8}
            maxDistance={18}
            rotateSpeed={0.5}
            zoomSpeed={0.8}
            autoRotate={!currentStation}
            autoRotateSpeed={0.4}
          />
        </Canvas>
      </div>

      <UIOverlay
        stations={stations}
        directory={directory}
        currentStation={currentStation}
        isPlaying={player.isPlaying}
        isLoading={player.isLoading}
        error={player.error}
        volume={player.volume}
        onTogglePlay={player.togglePlay}
        onVolumeChange={player.setVolume}
        onSelectStation={selectStation}
        onTryNearby={tryNearby}
        onShuffle={shuffle}
      />
    </div>
  );
}

export default App;
