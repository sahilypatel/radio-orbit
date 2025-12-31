
import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3, Color, Mesh, Group } from 'three';
import { Html, Sphere, useTexture } from '@react-three/drei';
import { Station } from '../types';
import { GLOBE_RADIUS, STATIONS } from '../constants';

// Helper to convert Lat/Lng to 3D Coordinates as an array [x, y, z]
const latLngToCoords = (lat: number, lng: number, radius: number): [number, number, number] => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = (radius * Math.sin(phi) * Math.sin(theta));
  const y = (radius * Math.cos(phi));
  return [x, y, z];
};

interface StationMarkerProps {
  station: Station;
  isSelected: boolean;
  onClick: (station: Station) => void;
}

const StationMarker: React.FC<StationMarkerProps> = ({ station, isSelected, onClick }) => {
  const position = useMemo(() => latLngToCoords(station.lat, station.lng, GLOBE_RADIUS), [station.lat, station.lng]);
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
        {/* Hit area (invisible larger sphere for easier clicking) */}
        <mesh 
            onClick={(e) => { e.stopPropagation(); onClick(station); }}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            visible={false}
        >
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshBasicMaterial color="red" />
        </mesh>

        {/* Visible Marker */}
        <mesh>
            <sphereGeometry args={[isSelected ? 0.08 : 0.05, 16, 16]} />
            <meshBasicMaterial 
                color={isSelected ? "#4ade80" : "#22c55e"} 
                toneMapped={false}
            />
        </mesh>

        {/* Glow ring for active or hovered */}
        {(isSelected || hovered) && (
            <mesh>
                <ringGeometry args={[0.08, 0.12, 32]} />
                <meshBasicMaterial color="#4ade80" transparent opacity={0.6} side={2} toneMapped={false} />
            </mesh>
        )}

        {/* Label on hover */}
        {hovered && !isSelected && (
            <Html distanceFactor={15} position={[0, 0.2, 0]}>
                <div className="bg-black/80 text-white text-xs px-2 py-1 rounded pointer-events-none whitespace-nowrap border border-green-500/30 backdrop-blur-sm shadow-xl">
                    {station.name} ({station.city})
                </div>
            </Html>
        )}
    </group>
  );
};

interface EarthProps {
  onStationSelect: (station: Station) => void;
  selectedStation: Station | null;
}

const Earth: React.FC<EarthProps> = ({ onStationSelect, selectedStation }) => {
  const earthRef = useRef<Group>(null);
  const cloudsRef = useRef<Mesh>(null);

  // Textures
  const textures = useTexture([
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/planets/earth_atmos_2048.jpg',
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/planets/earth_normal_2048.jpg',
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/planets/earth_clouds_1024.png',
  ]);
  
  const [colorMap, normalMap, cloudsMap] = textures;

  // Auto-rotation
  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y = elapsedTime * 0.015;
    }
    // Slow earth rotation when no station is selected
    if (earthRef.current && !selectedStation) { 
       earthRef.current.rotation.y += 0.0004; 
    }
  });

  return (
    <group ref={earthRef}>
      {/* Base Earth Sphere */}
      <Sphere args={[GLOBE_RADIUS, 64, 64]}>
        <meshStandardMaterial 
          map={colorMap}
          normalMap={normalMap}
          metalness={0.1}
          roughness={0.7}
          color="#f0f0f0"
        />
      </Sphere>

      {/* Atmosphere/Clouds */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[GLOBE_RADIUS + 0.04, 64, 64]} />
        <meshStandardMaterial 
          map={cloudsMap} 
          transparent 
          opacity={0.35} 
          depthWrite={false} 
          side={2} 
          blending={2} 
        />
      </mesh>
      
      {/* Atmosphere Glow */}
      <mesh>
         <sphereGeometry args={[GLOBE_RADIUS + 0.15, 64, 64]} />
         <meshBasicMaterial 
            color="#4ade80" 
            transparent 
            opacity={0.08} 
            side={1} 
            blending={2}
         />
      </mesh>

      {/* Station Markers */}
      <group>
          {STATIONS.map(station => (
            <StationMarker 
                key={station.id} 
                station={station} 
                isSelected={selectedStation?.id === station.id}
                onClick={onStationSelect}
            />
          ))}
      </group>
    </group>
  );
};

export default Earth;
