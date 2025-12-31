
import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import Earth from './components/Earth';
import UIOverlay from './components/UIOverlay';
import { STATIONS, CAMERA_Z_START } from './constants';
import { Station } from './types';
import { useAudioPlayer } from './hooks/useAudioPlayer';

function App() {
  const [currentStation, setCurrentStation] = useState<Station | null>(null);
  
  // Audio Player Hook
  const { isPlaying, isLoading, error, volume, setVolume, togglePlay } = useAudioPlayer(currentStation);

  const handleStationSelect = (station: Station) => {
    if (currentStation?.id === station.id) return;
    setCurrentStation(station);
  };

  return (
    <div className="relative w-full h-screen bg-[#050505] text-white overflow-hidden">
      
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, CAMERA_Z_START], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
          <directionalLight position={[-10, -5, -5]} intensity={0.4} color="#5e729a" />

          {/* Starfield Background */}
          <Stars radius={250} depth={50} count={15000} factor={6} saturation={0} fade speed={1.5} />

          <Suspense fallback={
            <Html center>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-green-500 border-t-transparent animate-spin"></div>
                    <div className="text-green-500 font-mono text-sm tracking-widest animate-pulse">CONNECTING TO SATELLITES...</div>
                </div>
            </Html>
          }>
            <Earth 
              onStationSelect={handleStationSelect} 
              selectedStation={currentStation}
            />
          </Suspense>

          {/* Camera Controls */}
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

      {/* UI Layer */}
      <UIOverlay 
        currentStation={currentStation}
        isPlaying={isPlaying}
        isLoading={isLoading}
        error={error}
        volume={volume}
        onTogglePlay={togglePlay}
        onVolumeChange={setVolume}
        onSelectStation={(id) => {
            const s = STATIONS.find(st => st.id === id);
            if (s) handleStationSelect(s);
        }}
      />
    </div>
  );
}

export default App;
