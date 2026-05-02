"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  Environment, 
  ContactShadows, 
  OrbitControls, 
  PerspectiveCamera, 
  Float,
  MeshReflectorMaterial
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// Procedural Sleek Car Model
function ProceduralCar() {
  const group = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group[]>([]);

  useFrame((state) => {
    // Subtle float and rotation
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.05;
    }
    // Spin wheels
    wheels.current.forEach((wheel) => {
      if (wheel) wheel.rotation.x -= 0.05;
    });
  });

  return (
    <group ref={group} position={[0, 0.5, 0]}>
      {/* Main Body */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[1.8, 0.5, 4.2]} />
        <meshPhysicalMaterial 
          color="#1e40af" 
          metalness={0.9} 
          roughness={0.1} 
          clearcoat={1} 
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Cabin/Glass */}
      <mesh position={[0, 1.1, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.4, 2]} />
        <meshPhysicalMaterial 
          color="#000000" 
          metalness={1} 
          roughness={0} 
          transmission={0.9} 
          thickness={0.5} 
        />
      </mesh>

      {/* Headlights */}
      <mesh position={[0.7, 0.6, 2.11]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-0.7, 0.6, 2.11]}>
        <boxGeometry args={[0.3, 0.1, 0.05]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Taillights */}
      <mesh position={[0.7, 0.6, -2.11]}>
        <boxGeometry args={[0.4, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
      <mesh position={[-0.7, 0.6, -2.11]}>
        <boxGeometry args={[0.4, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>

      {/* Wheels */}
      {[
        [-0.9, 0.3, 1.3],
        [0.9, 0.3, 1.3],
        [-0.9, 0.3, -1.4],
        [0.9, 0.3, -1.4]
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]} ref={(el) => { if (el) wheels.current[i] = el; }}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />
            <meshStandardMaterial color="#111" roughness={0.8} />
          </mesh>
          {/* Rims */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 0.22, 16]} />
            <meshStandardMaterial color="#silver" metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
        <PerspectiveCamera makeDefault position={[-5, 2, 6]} fov={45} />
        <color attach="background" args={['#0a0f1e']} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
          <ProceduralCar />
        </Float>

        <ContactShadows resolution={1024} scale={10} position={[0, -0.05, 0]} blur={2} opacity={0.5} far={1} color="#000000" />
        
        {/* Floor reflection */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
          <planeGeometry args={[50, 50]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={2048}
            mixBlur={1}
            mixStrength={50}
            roughness={1}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#050505"
            metalness={0.5}
            mirror={0.5}
          />
        </mesh>

        <Environment preset="city" />
        <OrbitControls 
          enablePan={false} 
          enableZoom={false} 
          minPolarAngle={Math.PI / 2.5} 
          maxPolarAngle={Math.PI / 2.1}
          autoRotate 
          autoRotateSpeed={0.5} 
        />

        <EffectComposer disableNormalPass>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={1.5} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
