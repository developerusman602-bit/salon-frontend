import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, useGLTF } from '@react-three/drei';
import { useRef, useLayoutEffect, useMemo, useEffect, Suspense } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';

function RealScissors() {
  const group = useRef();
  
  // Load your downloaded model
  const { scene } = useGLTF('/models/scissors.glb');

  // Clone the scene so we don't affect the original file
  const model = useMemo(() => scene.clone(true), [scene]);

  // 👇 1. FORCE THE MATERIAL TO BE GOLD
  useEffect(() => {
    model.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({
          color: "#ffd700",     // Pure Gold
          metalness: 1.0,       // Fully metallic
          roughness: 0.15,      // Very shiny
          envMapIntensity: 2.0, // Reflects the studio lights strongly
        });
      }
    });
  }, [model]);

  // 👇 2. AUTO-FIT THE SCISSORS TO THE SCREEN
  useLayoutEffect(() => {
    model.scale.set(1, 1, 1);
    model.position.set(0, 0, 0);

    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 5 / maxDim; // Adjust if too big/small

    model.scale.setScalar(scale);
    model.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );
  }, [model]);

  useFrame((state) => {
    if (!group.current) return;
    // Spin and wobble
    group.current.rotation.y = state.clock.elapsedTime * 0.5;
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
  });

  return (
    <group ref={group} position={[-0.5, -0.5, 0]} dispose={null}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <primitive object={model} />
      </Float>
    </group>
  );
}

export default function About() {
  return (
    <div className="w-full">
      <section className="hero-section">
        <div className="hero-3d">
          <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[5, 8, 5]} intensity={2.5} />
            
            {/* Cinematic lighting */}
            <spotLight position={[-5, 3, 4]} intensity={15} color="#ff1515" angle={0.7} penumbra={1} />
            <spotLight position={[5, 5, -2]} intensity={8} color="#ffd27a" angle={0.8} penumbra={1} />
            
            {/* Studio environment is crucial for gold reflections */}
            <Environment preset="studio" />
            
            <Suspense fallback={null}>
              <RealScissors />
            </Suspense>
          </Canvas>
        </div>

        <div className="hero-content flex flex-col justify-center h-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h1 className="text-6xl md:text-8xl font-display uppercase text-white mb-6">
              The Art of <br /> <span className="text-[#8b0000]">Precision</span>
            </h1>
            <p className="text-xl text-neutral-400 font-sans max-w-lg mb-8 leading-relaxed">
              We don't just cut hair. We craft a look. Every snip, every fade, and every line is executed with surgical precision. Step into the chair and let the masters work.
            </p>
            <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-[#8b0000] hover:text-white transition-colors duration-300">
              View Our Work
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}