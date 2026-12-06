import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const FloatingAccent = ({ position, geometry = 'octahedron', scale = 0.35, color, emissive, speed = 1.6 }) => {
  const meshRef = useRef(null);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.22;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <Float position={position} speed={speed} rotationIntensity={0.6} floatIntensity={0.9}>
      <mesh ref={meshRef} scale={scale}>
        {geometry === 'torus' ? (
          <torusGeometry args={[1, 0.28, 20, 48]} />
        ) : geometry === 'icosahedron' ? (
          <icosahedronGeometry args={[1, 0]} />
        ) : (
          <octahedronGeometry args={[1, 0]} />
        )}
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.45}
          roughness={0.18}
          metalness={0.82}
          clearcoat={1}
          clearcoatRoughness={0.12}
          transparent
          opacity={0.82}
        />
      </mesh>
    </Float>
  );
};

const SceneRig = ({ isDark }) => {
  const rigRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (rigRef.current) {
      const targetX = state.pointer.y * 0.14;
      const targetY = state.pointer.x * 0.2;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, 0.04);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, 0.04);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.09;
    }
  });

  return (
    <group ref={rigRef}>
      {/* Deep background subtle architectural wireframe + halo (pushed far back so it never collides with photo/text) */}
      <group position={[0.4, 0, -4.6]}>
        <mesh ref={ringRef} rotation={[Math.PI / 3.2, 0.25, 0]}>
          <torusGeometry args={[3.4, 0.015, 16, 120]} />
          <meshStandardMaterial
            color={isDark ? '#8b5cf6' : '#6366f1'}
            emissive="#7c3aed"
            emissiveIntensity={0.6}
            transparent
            opacity={isDark ? 0.26 : 0.16}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 3.4, -0.35, 0.4]}>
          <torusGeometry args={[4.1, 0.012, 16, 120]} />
          <meshStandardMaterial
            color={isDark ? '#38bdf8' : '#3b82f6'}
            emissive="#2563eb"
            emissiveIntensity={0.55}
            transparent
            opacity={isDark ? 0.2 : 0.12}
          />
        </mesh>

        <mesh scale={2.4} rotation={[0.4, 0.7, 0.2]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={isDark ? '#6366f1' : '#4f46e5'}
            wireframe
            transparent
            opacity={isDark ? 0.12 : 0.08}
          />
        </mesh>
      </group>

      {/* Balanced floating 3D geometric accents in open negative space */}
      <FloatingAccent
        position={[-4.5, 2.25, -1.6]}
        geometry="octahedron"
        scale={0.34}
        color="#8b5cf6"
        emissive="#6d28d9"
        speed={1.5}
      />
      <FloatingAccent
        position={[-0.35, -2.45, -1.4]}
        geometry="torus"
        scale={0.28}
        color="#38bdf8"
        emissive="#2563eb"
        speed={1.8}
      />
      <FloatingAccent
        position={[4.45, 2.35, -1.8]}
        geometry="icosahedron"
        scale={0.32}
        color="#a78bfa"
        emissive="#7c3aed"
        speed={1.4}
      />

      <Sparkles
        count={48}
        scale={[11, 6, 4]}
        size={1.8}
        speed={0.32}
        opacity={isDark ? 0.45 : 0.28}
        color={isDark ? '#a78bfa' : '#4f46e5'}
      />
    </group>
  );
};

const HeroCanvas = ({ isDark = true }) => {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={isDark ? 0.5 : 0.8} />
          <directionalLight position={[5, 5, 5]} intensity={1.3} color="#c4b5fd" />
          <pointLight position={[-4, -3, 3]} intensity={1.8} color="#3b82f6" />
          <pointLight position={[4, 3, 2]} intensity={2.0} color="#8b5cf6" />
          <SceneRig isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
