import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ isDark }) => {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 24;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.025;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.06,
      0.03
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color={isDark ? '#8b5cf6' : '#6366f1'}
        transparent
        opacity={isDark ? 0.5 : 0.28}
        sizeAttenuation
      />
    </points>
  );
};

const AmbientBackground = ({ isDark = true }) => {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural grid & radial glows */}
      <div className="absolute inset-0 bg-grid-pattern grid-bg opacity-45 dark:opacity-60" />
      <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]" />
      <div className="absolute top-1/2 right-1/6 h-[380px] w-[380px] rounded-full bg-blue-600/15 blur-[130px]" />

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, alpha: true }}
      >
        <Suspense fallback={null}>
          <ParticleField isDark={isDark} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default AmbientBackground;
