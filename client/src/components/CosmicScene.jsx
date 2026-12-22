import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Stars, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { gsap, ScrollTrigger, useGSAP } from "../lib/gsap";

// Glossy, gently morphing planet with a tilted ring, orbiting moons and a starfield.
// Follows the mouse, and drifts/rotates as the visitor scrolls past the hero.

function Planet({ scrollState }) {
  const group = useRef();
  const ring = useRef();
  const moons = useRef();

  useFrame((state, delta) => {
    const { pointer } = state;
    if (!group.current) return;
    // Mouse parallax (eased)
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.35 + scrollState.current.p * 2.2, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.2, 0.05);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, scrollState.current.p * 1.6, 0.08);
    const s = 1 - scrollState.current.p * 0.35;
    group.current.scale.setScalar(THREE.MathUtils.lerp(group.current.scale.x, s, 0.08));
    if (ring.current) ring.current.rotation.z += delta * 0.12;
    if (moons.current) moons.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh>
          <icosahedronGeometry args={[1.45, 64]} />
          <MeshDistortMaterial
            color="#e9a6ff"
            emissive="#5b2a86"
            emissiveIntensity={0.25}
            roughness={0.12}
            metalness={0.35}
            distort={0.28}
            speed={1.6}
          />
        </mesh>
        {/* Thin atmosphere glow */}
        <mesh scale={1.14}>
          <sphereGeometry args={[1.45, 48, 48]} />
          <meshBasicMaterial color="#ff8fcf" transparent opacity={0.07} side={THREE.BackSide} />
        </mesh>
      </Float>

      <group rotation={[1.2, 0.15, 0.3]}>
        <mesh ref={ring}>
          <torusGeometry args={[2.35, 0.018, 16, 200]} />
          <meshStandardMaterial color="#ffd1ee" emissive="#ff8fcf" emissiveIntensity={1.4} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.75, 0.008, 16, 200]} />
          <meshStandardMaterial color="#b8a1ff" emissive="#b8a1ff" emissiveIntensity={1} transparent opacity={0.6} />
        </mesh>
      </group>

      <group ref={moons}>
        <mesh position={[2.6, 0.5, 0]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#ffe3f5" emissive="#ff8fcf" emissiveIntensity={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[-2.2, -0.7, 1.2]}>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial color="#d9c1ff" emissive="#b8a1ff" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0.4, 1.9, -1.6]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial color="#fff" emissive="#ffb4df" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}

export default function CosmicScene() {
  const scrollState = useRef({ p: 0 });

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: "#home",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => (scrollState.current.p = self.progress)
    });
    gsap.from(".hero-canvas", { opacity: 0, scale: 0.92, duration: 1.6, ease: "power3.out", delay: 0.2 });
  });

  const mobile = typeof window !== "undefined" && window.innerWidth < 760;

  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 3]} intensity={2.2} color="#ffe6f4" />
        <pointLight position={[-4, -2, 2]} intensity={30} color="#b8a1ff" />
        <pointLight position={[3, -3, -2]} intensity={25} color="#ff8fcf" />
        <Planet scrollState={scrollState} />
        <Stars radius={60} depth={40} count={mobile ? 1200 : 2600} factor={3} saturation={0.6} fade speed={0.6} />
        <Sparkles count={mobile ? 40 : 80} scale={[9, 6, 4]} size={2.4} speed={0.35} color="#ffb4df" />
        {/* Procedural studio reflections (no external HDR download needed) */}
        <Environment resolution={64}>
          <Lightformer form="ring" intensity={2} color="#ff8fcf" position={[3, 2, -4]} scale={3} />
          <Lightformer form="rect" intensity={1.5} color="#b8a1ff" position={[-4, 0, -2]} scale={[4, 2, 1]} />
          <Lightformer form="circle" intensity={1.2} color="#ffffff" position={[0, 4, 2]} scale={2} />
        </Environment>
      </Canvas>
    </div>
  );
}
