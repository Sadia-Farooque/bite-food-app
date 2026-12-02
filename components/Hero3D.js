"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function Burger() {
  const ref = useRef();

  // Spins slowly and tilts towards the mouse
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.5;
    ref.current.rotation.x += (state.pointer.y * 0.4 - ref.current.rotation.x) * 0.08;
    ref.current.rotation.z += (-state.pointer.x * 0.3 - ref.current.rotation.z) * 0.08;
  });

  // Sesame seeds placed on the top bun
  const seeds = Array.from({ length: 14 }, (_, i) => {
    const angle = i * 2.4;
    const r = 0.3 + (i % 3) * 0.22;
    const y = 0.12 + 0.8 * Math.sqrt(1.44 - r * r) + 0.02;
    return [Math.cos(angle) * r, y, Math.sin(angle) * r];
  });

  return (
    <group ref={ref} scale={1.1}>
      {/* bottom bun */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.2, 1.1, 0.35, 48]} />
        <meshStandardMaterial color="#d9893b" roughness={0.6} />
      </mesh>
      {/* patty */}
      <mesh position={[0, -0.27, 0]}>
        <cylinderGeometry args={[1.3, 1.3, 0.3, 48]} />
        <meshStandardMaterial color="#5a2e1a" roughness={0.9} />
      </mesh>
      {/* cheese */}
      <mesh position={[0, -0.08, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[2.1, 0.06, 2.1]} />
        <meshStandardMaterial color="#ffc93c" roughness={0.4} />
      </mesh>
      {/* lettuce */}
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[1.4, 1.35, 0.08, 48]} />
        <meshStandardMaterial color="#5cb85c" roughness={0.7} />
      </mesh>
      {/* top bun */}
      <mesh position={[0, 0.12, 0]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[1.2, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e09440" roughness={0.5} />
      </mesh>
      {/* sesame seeds */}
      {seeds.map((pos, i) => (
        <mesh key={i} position={pos} scale={[1, 0.5, 1.6]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color="#fff6dc" />
        </mesh>
      ))}
    </group>
  );
}

function FloatingBits() {
  return (
    <>
      <Float speed={2} floatIntensity={2} rotationIntensity={2}>
        <mesh position={[-2.2, 1.2, -1]}>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color="#e63946" />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={2} rotationIntensity={3}>
        <mesh position={[2.1, -1, -0.5]}>
          <torusGeometry args={[0.3, 0.1, 16, 48]} />
          <meshStandardMaterial color="#f4e4c1" />
        </mesh>
      </Float>
      <Float speed={2.5} floatIntensity={1.5}>
        <mesh position={[1.8, 1.5, -1.5]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#ff8c1a" />
        </mesh>
      </Float>
    </>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 1.2, 5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#ff8c1a" />
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
        <Burger />
      </Float>
      <FloatingBits />
    </Canvas>
  );
}