"use client";

import { Canvas } from "@react-three/fiber";
import { 
  Environment, 
  ContactShadows, 
  OrbitControls, 
  PerspectiveCamera, 
  Stage
} from "@react-three/drei";
import * as THREE from 'three';

// Procedural Sleek Car Model for detail view
function ProceduralCarDetail({ color = "#1e40af" }: { color?: string }) {
  return (
    <group position={[0, 0.5, 0]}>
      {/* Main Body */}
      <mesh position={[0, 0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.5, 4.2]} />
        <meshPhysicalMaterial 
          color={color} 
          metalness={0.8} 
          roughness={0.2} 
          clearcoat={1} 
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Cabin/Glass */}
      <mesh position={[0, 1.1, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.4, 2]} />
        <meshPhysicalMaterial 
          color="#050505" 
          metalness={1} 
          roughness={0} 
          transmission={0.8} 
          thickness={0.5} 
        />
      </mesh>

      {/* Headlights */}
      <mesh position={[0.7, 0.6, 2.11]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.7, 0.6, 2.11]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
      </mesh>

      {/* Taillights */}
      <mesh position={[0.7, 0.6, -2.11]}>
        <boxGeometry args={[0.4, 0.08, 0.05]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>
      <mesh position={[-0.7, 0.6, -2.11]}>
        <boxGeometry args={[0.4, 0.08, 0.05]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>

      {/* Wheels */}
      {[
        [-0.9, 0.3, 1.3],
        [0.9, 0.3, 1.3],
        [-0.9, 0.3, -1.4],
        [0.9, 0.3, -1.4]
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
          {/* Rims */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
            <meshStandardMaterial color="#silver" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function CarViewer3D({ color }: { color: string }) {
  return (
    <div className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden glass">
      <Canvas shadows gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
        <PerspectiveCamera makeDefault position={[5, 3, 5]} fov={45} />
        
        <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.8, blur: 2 }}>
          <ProceduralCarDetail color={color} />
        </Stage>
        
        <OrbitControls 
          enablePan={false}
          minDistance={4}
          maxDistance={10}
          minPolarAngle={0} 
          maxPolarAngle={Math.PI / 2 - 0.1}
          autoRotate 
          autoRotateSpeed={1} 
        />
      </Canvas>
      
      <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
        <p className="text-sm font-medium text-foreground/50 bg-background/50 backdrop-blur-sm inline-block px-4 py-1 rounded-full">
          Drag to rotate • Scroll to zoom
        </p>
      </div>
    </div>
  );
}
