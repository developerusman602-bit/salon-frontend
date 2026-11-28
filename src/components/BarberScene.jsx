import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, useGLTF, Float } from '@react-three/drei';
import { useRef, useLayoutEffect, Suspense } from 'react';
import * as THREE from 'three';

// 👇 A simple, thick golden ring
function GoldRing() {
  const ringRef = useRef();

  useFrame((state) => {
    // Slowly tilt the ring back and forth
    ringRef.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    ringRef.current.rotation.y = Math.cos(state.clock.elapsedTime * 0.5) * 0.1;
  });

  return (
    <mesh ref={ringRef} position={[0, 0, -1]}>
      {/* args: [radius, tube thickness, radialSegments, tubularSegments] */}
      <torusGeometry args={[4.5, 0.06, 32, 100]} />
      <meshStandardMaterial color="#ffd700" metalness={1} roughness={0.2} emissive="#ffd700" emissiveIntensity={0.2} />
    </mesh>
  );
}

// 👇 Floating gold stars
function Stars() {
  const group = useRef();
  useFrame((state) => {
    group.current.rotation.y = state.clock.elapsedTime * 0.2;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[Math.sin(i) * 5, Math.cos(i) * 4, -2]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#ffd700" metalness={1} roughness={0} emissive="#ffd700" emissiveIntensity={1} />
        </mesh>
      ))}
    </group>
  );
}

function RealChair({ mouse }) {
  const group = useRef();
  const { scene } = useGLTF('/models/barber-chair.glb');

  useLayoutEffect(() => {
    // Reset scale and position
    scene.scale.set(1, 1, 1);
    scene.position.set(0, 0, 0);
    scene.rotation.set(0, 0, 0);

    // Auto-fit the chair perfectly to the screen
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 8 / maxDim; // The magic number that fit your chair perfectly

    scene.scale.setScalar(scale);
    scene.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );
  }, [scene]);

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      mouse.current.x * 0.5,
      0.04
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -mouse.current.y * 0.15,
      0.04
    );
  });

  return (
    <group ref={group} dispose={null}>
      <Float speed={1} rotationIntensity={0.08} floatIntensity={0.12}>
        <primitive object={scene} />
      </Float>
    </group>
  );
}

export default function BarberScene({ mouse }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 15], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2.5} castShadow />
      
      <spotLight position={[-5, 3, 4]} intensity={15} color="#ff1515" angle={0.7} penumbra={1} />
      <spotLight position={[5, 5, -2]} intensity={8} color="#ffd27a" angle={0.8} penumbra={1} />
      <pointLight position={[0, 2, 6]} intensity={2} color="#ffffff" />

      <Environment preset="studio" />

      {/* 👇 Golden Ring and Stars behind the chair */}
      <GoldRing />
      <Stars />

      <Suspense fallback={null}>
        <RealChair mouse={mouse} />
      </Suspense>

      <ContactShadows position={[0, -2.5, 0]} opacity={0.55} blur={2.5} scale={10} far={5} />
    </Canvas>
  );
}

useGLTF.preload('/models/barber-chair.glb');