import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SpeciesId } from "@/game/balance";
import { speciesScale, STRIKE_MS } from "@/game/dino-mesh";
import { DinoActor, type Anim } from "@/components/game/dino-actor";

function Arena({
  you,
  foe,
  youAnim,
  foeAnim,
}: {
  you: SpeciesId;
  foe: SpeciesId;
  youAnim: Anim | null;
  foeAnim: Anim | null;
}) {
  const youScale = speciesScale(you);
  const foeScale = speciesScale(foe);
  const big = Math.max(youScale, foeScale);
  const gap = 0.62 + big * 0.48;
  const ring = useRef<THREE.Mesh>(null);
  const flash = useRef<THREE.PointLight>(null);

  useFrame(({ camera }) => {
    const anim = youAnim ?? foeAnim;
    const t = anim ? Math.min(1, (performance.now() - anim.at) / STRIKE_MS) : 0;
    const punch = t > 0.28 && t < 0.62 ? Math.sin(((t - 0.28) / 0.34) * Math.PI) : 0;
    const dist = 4.15 + big * 0.72;
    const shake = punch > 0.2 ? Math.sin(t * 80) * 0.06 : 0;
    camera.position.set(dist * 0.78, 1.2 + big * 0.34 + punch * 0.08, dist * 0.42 + shake);
    camera.lookAt(0, 0.72 + big * 0.26, 0);
    if (ring.current) {
      const hit = t > 0.36 && t < 0.72;
      const u = hit ? (t - 0.36) / 0.36 : 0;
      ring.current.scale.setScalar(0.35 + u * (gap * 0.85));
      const mat = ring.current.material;
      if (mat instanceof THREE.MeshBasicMaterial) mat.opacity = hit ? 0.55 * (1 - u) : 0;
    }
    if (flash.current) flash.current.intensity = punch * 28;
  });

  return (
    <>
      <color attach="background" args={["#141a1e"]} />
      <fog attach="fog" args={["#141a1e", 28, 90]} />
      <hemisphereLight args={["#8ea0b4", "#2a221c", 0.85]} />
      <ambientLight intensity={0.34} />
      <directionalLight position={[8, 14, 6]} intensity={2.1} color="#f3e6cc" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <spotLight position={[-4, 9, 6]} angle={0.7} penumbra={0.45} intensity={22} distance={36} color="#e6c27a" />
      <spotLight position={[5, 8, -5]} angle={0.6} penumbra={0.5} intensity={16} distance={32} color="#c4513a" />
      <pointLight ref={flash} position={[0, 1.4, 0]} color="#ffd2a0" intensity={0} distance={16} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1c1814" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[gap + big * 3.4, 40]} />
        <meshStandardMaterial color="#4a3d30" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[gap + big * 2.5, gap + big * 3.1, 1.7, 28, 1, true]} />
        <meshStandardMaterial color="#241c16" side={THREE.BackSide} roughness={1} />
      </mesh>
      <mesh ref={ring} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.82, 1, 24]} />
        <meshBasicMaterial color="#e7d2a4" transparent opacity={0} />
      </mesh>
      <group position={[0, 0, gap]} rotation={[0, Math.PI, 0]}>
        <DinoActor speciesId={you} anim={youAnim} />
      </group>
      <group position={[0, 0, -gap]}>
        <DinoActor speciesId={foe} anim={foeAnim} />
      </group>
    </>
  );
}

export function BattleWorld({
  you,
  foe,
  youAnim,
  foeAnim,
}: {
  you: SpeciesId;
  foe: SpeciesId;
  youAnim: Anim | null;
  foeAnim: Anim | null;
}) {
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  if (!live) return <div className="h-full bg-bg" />;
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [8, 2.2, 0.2], fov: 50, near: 0.1, far: 120 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <Arena you={you} foe={foe} youAnim={youAnim} foeAnim={foeAnim} />
    </Canvas>
  );
}
