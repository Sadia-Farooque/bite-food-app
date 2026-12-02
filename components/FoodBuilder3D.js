"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { DoubleSide, FrontSide } from "three";

function Mat({ l }) {
  return (
    <meshStandardMaterial
      color={l.color}
      roughness={0.6}
      transparent={!!l.opacity}
      opacity={l.opacity ?? 1}
      side={l.double ? DoubleSide : FrontSide}
    />
  );
}

function bitPositions(l) {
  return Array.from({ length: l.count }, (_, i) => {
    const a = i * 2.39996 + (l.offset || 0);
    const r = l.spread * Math.sqrt((i + 0.5) / l.count);
    const y = l.dome ? 0.8 * Math.sqrt(Math.max(l.dome * l.dome - r * r, 0)) + 0.01 : 0;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
}

function Shape({ l }) {
  if (l.type === "cyl")
    return (<mesh><cylinderGeometry args={l.args} /><Mat l={l} /></mesh>);
  if (l.type === "box")
    return (<mesh><boxGeometry args={l.args} /><Mat l={l} /></mesh>);
  if (l.type === "torus")
    return (<mesh><torusGeometry args={l.args} /><Mat l={l} /></mesh>);
  if (l.type === "sphere")
    return (<mesh><sphereGeometry args={[l.radius, 32, 32]} /><Mat l={l} /></mesh>);
  if (l.type === "dome")
    return (
      <mesh scale={[1, 0.8, 1]}>
        <sphereGeometry args={[l.radius, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Mat l={l} />
      </mesh>
    );
  if (l.type === "bits")
    return (
      <>
        {bitPositions(l).map((p, i) => (
          <mesh key={i} position={p} scale={l.shape === "seed" ? [1, 0.5, 1.6] : [1, 1, 1]}>
            {l.shape === "disc" ? (
              <cylinderGeometry args={[l.size, l.size, 0.03, 24]} />
            ) : (
              <sphereGeometry args={[l.size, 12, 12]} />
            )}
            <Mat l={l} />
          </mesh>
        ))}
      </>
    );
  if (l.type === "sticks")
    return (
      <>
        {Array.from({ length: l.count }, (_, i) => {
          const h = 1.1 + (i % 3) * 0.2;
          return (
            <mesh
              key={i}
              position={[((i % 5) - 2) * 0.24, h / 2 - 0.2, (Math.floor(i / 5) - 1) * 0.24]}
              rotation={[0, 0, ((i % 3) - 1) * 0.12]}
            >
              <boxGeometry args={[0.12, h, 0.12]} />
              <Mat l={l} />
            </mesh>
          );
        })}
      </>
    );
  return null;
}

// Each layer waits above the scene, then drops into place
function Layer({ layer, dropped }) {
  const ref = useRef();
  const [x, targetY, z] = layer.pos;

  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    if (!dropped) {
      g.position.y = targetY + 5;
      g.visible = false;
      return;
    }
    g.visible = true;
    g.position.y += (targetY - g.position.y) * 0.12;
  });

  return (
    <group ref={ref} position={[x, targetY + 5, z]} rotation={layer.rot || [0, 0, 0]} visible={false}>
      <Shape l={layer} />
    </group>
  );
}

function Spinner({ children }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.3;
  });
  return <group ref={ref}>{children}</group>;
}

export default function FoodBuilder3D({ layers, step }) {
  return (
    <Canvas camera={{ position: [0, 2.2, 5], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} />
      <pointLight position={[-3, -1, 2]} intensity={0.8} color="#ff8c1a" />
      <Spinner>
        {layers.map((l, i) => (
          <Layer key={i} layer={l} dropped={i < step} />
        ))}
      </Spinner>
      <ContactShadows position={[0, -1.25, 0]} opacity={0.5} scale={6} blur={2.5} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}