import { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Sphere, Html, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { Artifact } from '../types';

interface GlobeProps {
  artifacts: Artifact[];
  onSelectArtifact: (artifact: Artifact) => void;
}

function Marker({ artifact, onSelect }: { artifact: Artifact; onSelect: (a: Artifact) => void }) {
  const [lat, lng] = artifact.coordinates;
  
  // Convert lat/lng to 3D coordinates
  const position = useMemo(() => {
    const radius = 2.02; // Slightly larger than globe radius
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    
    return new THREE.Vector3(
      -radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta)
    );
  }, [lat, lng]);

  return (
    <group position={position}>
      <mesh onClick={(e) => {
        e.stopPropagation();
        onSelect(artifact);
      }}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshStandardMaterial 
          color="#D4AF37" 
          emissive="#D4AF37" 
          emissiveIntensity={2} 
        />
      </mesh>
      <Html distanceFactor={10}>
        <div className="pointer-events-none group relative">
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/80 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
            {artifact.name}
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function Globe({ artifacts, onSelectArtifact }: GlobeProps) {
  const globeRef = useRef<THREE.Group>(null);
  
  // Use a high-res earth texture if possible, otherwise a simple material
  // For now, let's use a nice dark material with a grid
  
  useFrame((state) => {
    if (globeRef.current) {
      // Slow rotation
      // globeRef.current.rotation.y += 0.001;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <group ref={globeRef}>
        {/* Main Globe */}
        <Sphere args={[2, 64, 64]}>
          <meshStandardMaterial 
            color="#111" 
            roughness={0.7} 
            metalness={0.2}
            wireframe={false}
          />
        </Sphere>
        
        {/* Wireframe Overlay for tech look */}
        <Sphere args={[2.01, 32, 32]}>
          <meshBasicMaterial color="#333" wireframe transparent opacity={0.1} />
        </Sphere>

        {/* Markers */}
        {artifacts.map((artifact) => (
          <Marker 
            key={artifact.id} 
            artifact={artifact} 
            onSelect={onSelectArtifact} 
          />
        ))}
      </group>

      <OrbitControls 
        enablePan={false} 
        minDistance={3} 
        maxDistance={10} 
        autoRotate 
        autoRotateSpeed={0.5}
      />
    </>
  );
}
