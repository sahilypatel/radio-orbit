import React, { useRef, useMemo, useState, useLayoutEffect, useEffect } from 'react';
import { useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import { Mesh, Group, InstancedMesh, Matrix4, Vector3 } from 'three';
import { Html, Sphere, useTexture } from '@react-three/drei';
import { Station } from '../types';
import { GLOBE_RADIUS } from '../constants';

const latLngToCoords = (lat: number, lng: number, radius: number): [number, number, number] => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
};

// Pointer releases after a drag shouldn't count as picking a station.
const DRAG_THRESHOLD = 4;

interface StationPointsProps {
  stations: Station[];
  selectedStation: Station | null;
  onSelect: (station: Station) => void;
}

const StationPoints: React.FC<StationPointsProps> = ({ stations, selectedStation, onSelect }) => {
  const dotsRef = useRef<InstancedMesh>(null);
  const hitRef = useRef<InstancedMesh>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const positions = useMemo(
    () => stations.map((s) => latLngToCoords(s.lat, s.lng, GLOBE_RADIUS + 0.01)),
    [stations]
  );

  useLayoutEffect(() => {
    const matrix = new Matrix4();
    for (const mesh of [dotsRef.current, hitRef.current]) {
      if (!mesh) continue;
      positions.forEach((p, i) => {
        matrix.makeTranslation(p[0], p[1], p[2]);
        mesh.setMatrixAt(i, matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }, [positions]);

  useEffect(() => {
    document.body.style.cursor = hovered !== null ? 'pointer' : '';
  }, [hovered]);

  const hoveredStation = hovered !== null ? stations[hovered] : null;
  const selectedIndex = selectedStation ? stations.findIndex((s) => s.id === selectedStation.id) : -1;
  const selectedPosition =
    selectedIndex >= 0
      ? positions[selectedIndex]
      : selectedStation
        ? latLngToCoords(selectedStation.lat, selectedStation.lng, GLOBE_RADIUS + 0.01)
        : null;

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.delta > DRAG_THRESHOLD || e.instanceId === undefined) return;
    onSelect(stations[e.instanceId]);
  };

  return (
    <>
      <instancedMesh
        key={`dots-${stations.length}`}
        ref={dotsRef}
        args={[undefined, undefined, stations.length]}
      >
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color="#22c55e" toneMapped={false} />
      </instancedMesh>

      {/* larger invisible targets so small dots are easy to hit */}
      <instancedMesh
        key={`hits-${stations.length}`}
        ref={hitRef}
        args={[undefined, undefined, stations.length]}
        visible={false}
        onClick={handleClick}
        onPointerMove={(e) => {
          e.stopPropagation();
          setHovered(e.instanceId ?? null);
        }}
        onPointerOut={() => setHovered(null)}
      >
        <sphereGeometry args={[0.09, 6, 6]} />
        <meshBasicMaterial />
      </instancedMesh>

      {hoveredStation && hovered !== selectedIndex && (
        <group position={positions[hovered!]}>
          <mesh>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color="#86efac" toneMapped={false} />
          </mesh>
          <Html distanceFactor={15} position={[0, 0.2, 0]} style={{ pointerEvents: 'none' }}>
            <div className="bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap border border-green-500/30 backdrop-blur-sm shadow-xl">
              {hoveredStation.name}
              <span className="text-gray-400"> · {hoveredStation.city || hoveredStation.country}</span>
            </div>
          </Html>
        </group>
      )}

      {selectedPosition && (
        <group position={selectedPosition}>
          <mesh>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#4ade80" toneMapped={false} />
          </mesh>
          <PulseRing />
        </group>
      )}
    </>
  );
};

const PulseRing = () => {
  const ref = useRef<Mesh>(null);
  const { camera } = useThree();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.getElapsedTime() % 1.6) / 1.6;
    ref.current.scale.setScalar(1 + t * 2.5);
    (ref.current.material as { opacity: number }).opacity = 0.7 * (1 - t);
    ref.current.lookAt(camera.position);
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.08, 0.11, 32]} />
      <meshBasicMaterial color="#4ade80" transparent side={2} toneMapped={false} />
    </mesh>
  );
};

// Swings the camera around to face the selected station; any drag cancels it.
interface Controls {
  update: () => void;
  addEventListener: (type: 'start', listener: () => void) => void;
  removeEventListener: (type: 'start', listener: () => void) => void;
}

const CameraRig: React.FC<{ station: Station | null; earth: React.RefObject<Group | null> }> = ({
  station,
  earth,
}) => {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as unknown as Controls | null;
  const target = useRef<Vector3 | null>(null);

  useEffect(() => {
    if (!station || !earth.current) return;
    const local = new Vector3(...latLngToCoords(station.lat, station.lng, 1));
    const world = local.applyQuaternion(earth.current.quaternion).normalize();
    target.current = world.multiplyScalar(Math.max(camera.position.length(), 9));
  }, [station, earth, camera]);

  useEffect(() => {
    if (!controls) return;
    const cancel = () => (target.current = null);
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, [controls]);

  useFrame(() => {
    if (!target.current) return;
    const radius = target.current.length();
    camera.position.lerp(target.current, 0.07).setLength(radius);
    controls?.update();
    if (camera.position.distanceTo(target.current) < 0.02) target.current = null;
  });

  return null;
};

interface EarthProps {
  stations: Station[];
  onStationSelect: (station: Station) => void;
  selectedStation: Station | null;
}

const Earth: React.FC<EarthProps> = ({ stations, onStationSelect, selectedStation }) => {
  const earthRef = useRef<Group>(null);
  const cloudsRef = useRef<Mesh>(null);

  const [colorMap, normalMap, cloudsMap] = useTexture([
    '/textures/earth_atmos_2048.jpg',
    '/textures/earth_normal_2048.jpg',
    '/textures/earth_clouds_1024.png',
  ]);

  useFrame(({ clock }) => {
    if (cloudsRef.current) cloudsRef.current.rotation.y = clock.getElapsedTime() * 0.015;
    if (earthRef.current && !selectedStation) earthRef.current.rotation.y += 0.0004;
  });

  // the globe swallows pointer events so dots on the far side can't be picked through it
  const block = (e: ThreeEvent<PointerEvent | MouseEvent>) => e.stopPropagation();

  return (
    <>
      <CameraRig station={selectedStation} earth={earthRef} />
      <group ref={earthRef}>
        <Sphere args={[GLOBE_RADIUS, 64, 64]} onClick={block} onPointerMove={block}>
          <meshStandardMaterial
            map={colorMap}
            normalMap={normalMap}
            metalness={0.1}
            roughness={0.7}
            color="#f0f0f0"
          />
        </Sphere>

        <mesh ref={cloudsRef} raycast={() => null}>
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

        <mesh raycast={() => null}>
          <sphereGeometry args={[GLOBE_RADIUS + 0.15, 64, 64]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.08} side={1} blending={2} />
        </mesh>

        <StationPoints
          stations={stations}
          selectedStation={selectedStation}
          onSelect={onStationSelect}
        />
      </group>
    </>
  );
};

export default Earth;
