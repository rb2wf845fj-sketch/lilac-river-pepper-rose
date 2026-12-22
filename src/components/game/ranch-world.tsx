import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SpeciesId } from "@/game/balance";
import { PENS, PEN_HALF, WORLD_LIMIT, LODGE, POND, blocked, treeSpots, rockSpots } from "@/game/ranch-layout";
import { SPAWN, stepWalker, type Stick } from "@/game/walker";
import { DinoActor } from "@/components/game/dino-actor";

type PenDino = { id: string; speciesId: SpeciesId; name: string };

function Ground() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#1c2419";
    ctx.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 5000; i += 1) {
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(92,104,70,0.18)" : "rgba(48,38,26,0.2)";
      ctx.fillRect(x, y, 3, 2);
    }
    const span = 280;
    const px = (value: number) => ((value + span / 2) / span) * 1024;
    ctx.fillStyle = "#3d362b";
    ctx.fillRect(px(-8), 0, px(8) - px(-8), 1024);
    ctx.fillRect(0, px(-32), 1024, px(-16) - px(-32));
    ctx.fillStyle = "#2c261c";
    for (const pen of PENS) {
      ctx.fillRect(px(pen.x - 8.6), px(pen.z - 8.6), px(8.6) - px(-8.6), px(8.6) - px(-8.6));
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  if (!texture) return null;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[280, 280]} />
      <meshStandardMaterial map={texture} roughness={1} />
    </mesh>
  );
}

function Fences() {
  const posts = useRef<THREE.InstancedMesh>(null);
  const rails = useRef<THREE.InstancedMesh>(null);
  const postGeo = useMemo(() => new THREE.CylinderGeometry(0.07, 0.09, 2.15, 5), []);
  const railGeo = useMemo(() => new THREE.BoxGeometry(1, 0.07, 0.07), []);
  const postMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#5c4632", roughness: 0.9 }), []);
  const railMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#6d7770", roughness: 0.5, metalness: 0.28 }), []);
  const counts = useMemo(() => {
    const penSteps = 8;
    const edgeSteps = 56;
    const postCount = PENS.length * 4 * (penSteps + 1) + 4 * (edgeSteps + 1);
    const railCount = PENS.length * 8 + 8;
    return { postCount, railCount, penSteps, edgeSteps };
  }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    let postIndex = 0;
    const placeSide = (x0: number, z0: number, x1: number, z1: number, steps: number) => {
      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        dummy.position.set(x0 + (x1 - x0) * t, 1.05, z0 + (z1 - z0) * t);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        posts.current?.setMatrixAt(postIndex, dummy.matrix);
        postIndex += 1;
      }
    };
    for (const pen of PENS) {
      const h = PEN_HALF;
      placeSide(pen.x - h, pen.z - h, pen.x + h, pen.z - h, counts.penSteps);
      placeSide(pen.x - h, pen.z + h, pen.x + h, pen.z + h, counts.penSteps);
      placeSide(pen.x - h, pen.z - h, pen.x - h, pen.z + h, counts.penSteps);
      placeSide(pen.x + h, pen.z - h, pen.x + h, pen.z + h, counts.penSteps);
    }
    const edge = WORLD_LIMIT + 2;
    placeSide(-edge, -edge, edge, -edge, counts.edgeSteps);
    placeSide(-edge, edge, edge, edge, counts.edgeSteps);
    placeSide(-edge, -edge, -edge, edge, counts.edgeSteps);
    placeSide(edge, -edge, edge, edge, counts.edgeSteps);
    if (posts.current) {
      posts.current.count = postIndex;
      posts.current.instanceMatrix.needsUpdate = true;
    }

    let railIndex = 0;
    const placeRail = (x: number, y: number, z: number, rotY: number, length: number) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(length, 1, 1);
      dummy.updateMatrix();
      rails.current?.setMatrixAt(railIndex, dummy.matrix);
      railIndex += 1;
    };
    for (const pen of PENS) {
      const h = PEN_HALF;
      const span = h * 2;
      for (const y of [0.72, 1.5]) {
        placeRail(pen.x, y, pen.z - h, 0, span);
        placeRail(pen.x, y, pen.z + h, 0, span);
        placeRail(pen.x - h, y, pen.z, Math.PI / 2, span);
        placeRail(pen.x + h, y, pen.z, Math.PI / 2, span);
      }
    }
    for (const y of [0.72, 1.5]) {
      placeRail(0, y, -edge, 0, edge * 2);
      placeRail(0, y, edge, 0, edge * 2);
      placeRail(-edge, y, 0, Math.PI / 2, edge * 2);
      placeRail(edge, y, 0, Math.PI / 2, edge * 2);
    }
    if (rails.current) {
      rails.current.count = railIndex;
      rails.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  useEffect(
    () => () => {
      postGeo.dispose();
      railGeo.dispose();
      postMat.dispose();
      railMat.dispose();
    },
    [postGeo, railGeo, postMat, railMat],
  );

  return (
    <>
      <instancedMesh ref={posts} args={[postGeo, postMat, counts.postCount]} />
      <instancedMesh ref={rails} args={[railGeo, railMat, counts.railCount]} />
    </>
  );
}

function Trees() {
  const spots = useMemo(() => treeSpots(), []);
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const trunkGeo = useMemo(() => new THREE.CylinderGeometry(0.12, 0.18, 1, 5), []);
  const crownGeo = useMemo(() => new THREE.ConeGeometry(1, 1.7, 6), []);
  const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3a2c22", roughness: 0.95 }), []);
  const crownMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#243024", roughness: 0.9 }), []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    spots.forEach((spot, index) => {
      dummy.position.set(spot.x, spot.h * 0.45, spot.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, spot.h, 1);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(index, dummy.matrix);
      dummy.position.set(spot.x, spot.h + spot.r * 0.35, spot.z);
      dummy.scale.set(spot.r, spot.r * 0.85, spot.r);
      dummy.updateMatrix();
      crownRef.current?.setMatrixAt(index, dummy.matrix);
    });
    if (trunkRef.current) {
      trunkRef.current.count = spots.length;
      trunkRef.current.instanceMatrix.needsUpdate = true;
    }
    if (crownRef.current) {
      crownRef.current.count = spots.length;
      crownRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [spots]);

  useEffect(
    () => () => {
      trunkGeo.dispose();
      crownGeo.dispose();
      trunkMat.dispose();
      crownMat.dispose();
    },
    [trunkGeo, crownGeo, trunkMat, crownMat],
  );

  return (
    <>
      <instancedMesh ref={trunkRef} args={[trunkGeo, trunkMat, spots.length]} />
      <instancedMesh ref={crownRef} args={[crownGeo, crownMat, spots.length]} />
    </>
  );
}

function Rocks() {
  const spots = useMemo(() => rockSpots(), []);
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => new THREE.DodecahedronGeometry(1, 0), []);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3c3832", roughness: 0.95 }), []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    spots.forEach((spot, index) => {
      dummy.position.set(spot.x, spot.h * 0.4, spot.z);
      dummy.rotation.set(spot.r, spot.h * 2, 0);
      dummy.scale.set(spot.r, spot.h, spot.r * 0.85);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(index, dummy.matrix);
    });
    if (ref.current) {
      ref.current.count = spots.length;
      ref.current.instanceMatrix.needsUpdate = true;
    }
  }, [spots]);

  useEffect(
    () => () => {
      geo.dispose();
      mat.dispose();
    },
    [geo, mat],
  );

  return <instancedMesh ref={ref} args={[geo, mat, spots.length]} castShadow receiveShadow />;
}

function plaqueTexture(name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#14120e";
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = "#d4a24a";
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 56);
  ctx.fillStyle = "#e4e0d4";
  ctx.font = "700 32px Barlow, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name.slice(0, 14), 128, 34);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function Plaque({ name, x, z }: { name: string; x: number; z: number }) {
  const texture = useMemo(() => plaqueTexture(name), [name]);
  useEffect(() => () => texture?.dispose(), [texture]);
  if (!texture) return null;
  return (
    <mesh position={[x, 1.7, z + PEN_HALF + 0.35]}>
      <planeGeometry args={[3.1, 0.78]} />
      <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
    </mesh>
  );
}

function Ranger() {
  return (
    <>
      <mesh position={[0, 0.98, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.5, 3, 6]} />
        <meshStandardMaterial color="#3e4938" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.52, 0.02]} castShadow>
        <sphereGeometry args={[0.16, 8, 6]} />
        <meshStandardMaterial color="#c2a88a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.68, 0.03]}>
        <cylinderGeometry args={[0.15, 0.17, 0.08, 6]} />
        <meshStandardMaterial color="#241e18" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.55, 0.04]}>
        <boxGeometry args={[0.36, 0.08, 0.16]} />
        <meshStandardMaterial color="#2a241c" />
      </mesh>
    </>
  );
}

function Player({
  stick,
  dinos,
  playerPos,
  onApproach,
}: {
  stick: React.RefObject<Stick>;
  dinos: PenDino[];
  playerPos: React.RefObject<{ x: number; z: number }>;
  onApproach: (id: string | null) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const legL = useRef<THREE.Group>(null);
  const legR = useRef<THREE.Group>(null);
  const light = useRef<THREE.SpotLight>(null);
  const target = useRef<THREE.Object3D>(null);
  const body = useRef({ ...SPAWN });
  const keys = useRef(new Set<string>());
  const desired = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3());
  const nearId = useRef<string | null>(null);
  const approachRef = useRef(onApproach);
  approachRef.current = onApproach;

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      keys.current.add(event.code);
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.code);
    const blur = () => keys.current.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    const probe = {
      getYaw: () => body.current.yaw,
      getSpeed: () => body.current.speed,
      setKeys: (codes: string[]) => {
        keys.current = new Set(codes);
      },
    };
    window.__controlsTest = probe;
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
      if (window.__controlsTest === probe) delete window.__controlsTest;
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const next = stepWalker(body.current, keys.current, stick.current, dt, blocked);
    body.current = next;
    playerPos.current.x = next.x;
    playerPos.current.z = next.z;
    const group = ref.current;
    if (group) {
      group.position.set(next.x, 0, next.z);
      group.rotation.y = next.yaw + Math.PI;
    }
    const swing = Math.abs(next.speed) > 0.45 ? Math.sin(next.dist * 0.9) * 0.65 : 0;
    if (legL.current) legL.current.rotation.x = swing;
    if (legR.current) legR.current.rotation.x = -swing;
    if (light.current && target.current) {
      light.current.target = target.current;
      target.current.updateMatrixWorld();
    }
    const fx = -Math.sin(next.yaw);
    const fz = -Math.cos(next.yaw);
    desired.current.set(next.x - fx * 7.2, 3.4, next.z - fz * 7.2);
    state.camera.position.lerp(desired.current, 1 - Math.exp(-4.5 * dt));
    lookAt.current.set(next.x + fx * 3.6, 1.35, next.z + fz * 3.6);
    state.camera.lookAt(lookAt.current);

    let bestId: string | null = null;
    let bestD = Infinity;
    for (let index = 0; index < dinos.length; index += 1) {
      const pen = PENS[index];
      const dino = dinos[index];
      if (!pen || !dino) continue;
      const distance = Math.hypot(next.x - pen.x, next.z - pen.z);
      if (distance < bestD) {
        bestD = distance;
        bestId = dino.id;
      }
    }
    const current = nearId.current;
    let nextId = current;
    if (bestId && bestD < 18) nextId = bestId;
    else if (!bestId || bestD > 26) nextId = null;
    if (nextId !== current) {
      nearId.current = nextId;
      approachRef.current(nextId);
    }
  });

  return (
    <group ref={ref} position={[SPAWN.x, 0, SPAWN.z]}>
      <Ranger />
      <group ref={legL} position={[-0.1, 0.7, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.32, 2, 5]} />
          <meshStandardMaterial color="#2a241c" />
        </mesh>
      </group>
      <group ref={legR} position={[0.1, 0.7, 0]}>
        <mesh position={[0, -0.28, 0]} castShadow>
          <capsuleGeometry args={[0.07, 0.32, 2, 5]} />
          <meshStandardMaterial color="#2a241c" />
        </mesh>
      </group>
      <spotLight ref={light} position={[0, 1.45, 0.2]} angle={0.55} penumbra={0.45} intensity={12} distance={20} color="#ffd2a6" />
      <object3D ref={target} position={[0, 1.05, 2.2]} />
    </group>
  );
}

function MoonKey({ playerPos }: { playerPos: React.RefObject<{ x: number; z: number }> }) {
  const light = useRef<THREE.DirectionalLight>(null);
  useFrame(({ scene }) => {
    const sun = light.current;
    if (!sun) return;
    if (sun.target.parent !== scene) scene.add(sun.target);
    const x = playerPos.current.x;
    const z = playerPos.current.z;
    sun.position.set(x + 22, 36, z + 12);
    sun.target.position.set(x, 0, z);
    sun.target.updateMatrixWorld();
  });
  return (
    <directionalLight
      ref={light}
      intensity={2.2}
      color="#e4eef8"
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-camera-near={4}
      shadow-camera-far={90}
      shadow-camera-left={-26}
      shadow-camera-right={26}
      shadow-camera-top={26}
      shadow-camera-bottom={-26}
    />
  );
}

function Scene({
  dinos,
  selectedId,
  beaconId,
  stick,
  onApproach,
}: {
  dinos: PenDino[];
  selectedId: string | null;
  beaconId: string | null;
  stick: React.RefObject<Stick>;
  onApproach: (id: string | null) => void;
}) {
  const playerPos = useRef({ x: SPAWN.x, z: SPAWN.z });

  return (
    <>
      <color attach="background" args={["#121814"]} />
      <fog attach="fog" args={["#121814", 70, 260]} />
      <hemisphereLight args={["#9aafc4", "#3a3428", 1.15]} />
      <ambientLight intensity={0.38} />
      <MoonKey playerPos={playerPos} />
      <mesh position={[-48, 42, -20]}>
        <sphereGeometry args={[3.4, 16, 12]} />
        <meshBasicMaterial color="#e7eef8" />
      </mesh>
      <Ground />
      <Fences />
      <Trees />
      <Rocks />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[POND.x, 0.03, POND.z]}>
        <circleGeometry args={[POND.r, 28]} />
        <meshStandardMaterial color="#101820" roughness={0.16} metalness={0.5} />
      </mesh>
      <group position={[LODGE.x, 0, LODGE.z]}>
        <mesh position={[0, 1.4, 0]} castShadow>
          <boxGeometry args={[7.2, 2.8, 5.2]} />
          <meshStandardMaterial color="#3a342c" roughness={0.92} />
        </mesh>
        <mesh position={[0, 3.2, 0]} castShadow>
          <coneGeometry args={[5.1, 1.7, 4]} />
          <meshStandardMaterial color="#241e1a" />
        </mesh>
        <mesh position={[0, 1.35, 2.64]}>
          <boxGeometry args={[1.1, 1.6, 0.08]} />
          <meshStandardMaterial color="#e6b15a" emissive="#e6b15a" emissiveIntensity={0.7} />
        </mesh>
        <pointLight position={[0, 2.1, 3.4]} color="#e6b15a" intensity={4} distance={16} />
      </group>
      {PENS.map((pen, index) => {
        const dino = dinos[index];
        const facing = index < 4 ? Math.PI : 0;
        const selected = !!dino && (dino.id === selectedId || dino.id === beaconId);
        return (
          <group key={`${pen.x}:${pen.z}`} position={[pen.x, 0, pen.z]} rotation={[0, facing, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} receiveShadow>
              <circleGeometry args={[PEN_HALF - 0.55, 24]} />
              <meshStandardMaterial color="#3a3126" roughness={1} />
            </mesh>
            <group position={[3.4, 0, -2.6]}>
              <mesh position={[0, 0.32, 0]} castShadow>
                <boxGeometry args={[1.7, 0.5, 0.64]} />
                <meshStandardMaterial color="#5a4330" roughness={0.92} />
              </mesh>
              <mesh position={[0, 0.58, 0]}>
                <boxGeometry args={[1.35, 0.07, 0.42]} />
                <meshStandardMaterial color="#16303a" roughness={0.15} metalness={0.4} />
              </mesh>
            </group>
            <mesh position={[-3.2, 0.28, 2.4]} castShadow>
              <boxGeometry args={[1.05, 0.48, 0.75]} />
              <meshStandardMaterial color="#6b5a34" roughness={0.95} />
            </mesh>
            {dino ? (
              <group position={[0, 0, PEN_HALF * 0.28]}>
                <DinoActor speciesId={dino.speciesId} player={playerPos} penX={pen.x} penZ={pen.z} facing={facing} />
              </group>
            ) : null}
            {selected ? (
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
                <circleGeometry args={[PEN_HALF * 0.7, 24]} />
                <meshBasicMaterial color="#d4a24a" transparent opacity={0.2} />
              </mesh>
            ) : null}
            {dino ? (
              <pointLight
                position={[0, 4.2, 0]}
                color={selected ? "#ffc56a" : "#f0c27a"}
                intensity={selected ? 12 : 7}
                distance={selected ? 28 : 20}
              />
            ) : null}
            {dino ? <Plaque name={dino.name} x={0} z={0} /> : null}
          </group>
        );
      })}
      <Player stick={stick} dinos={dinos} playerPos={playerPos} onApproach={onApproach} />
    </>
  );
}

export function RanchWorld({
  dinos,
  selectedId,
  beaconId,
  onApproach,
}: {
  dinos: PenDino[];
  selectedId: string | null;
  beaconId: string | null;
  onApproach: (id: string | null) => void;
}) {
  const [live, setLive] = useState(false);
  const stick = useRef<Stick>({ x: 0, y: 0 });
  const [knob, setKnob] = useState<Stick>({ x: 0, y: 0 });
  const pad = useRef<HTMLDivElement>(null);

  useEffect(() => setLive(true), []);

  function setStick(next: Stick) {
    stick.current = next;
    setKnob(next);
  }

  function fromEvent(event: React.PointerEvent<HTMLDivElement>) {
    const box = pad.current?.getBoundingClientRect();
    if (!box) return;
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    let x = (event.clientX - cx) / (box.width / 2);
    let y = (cy - event.clientY) / (box.height / 2);
    const mag = Math.hypot(x, y);
    if (mag > 1) {
      x /= mag;
      y /= mag;
    }
    setStick({ x, y });
  }

  return (
    <div className="absolute inset-0">
      {live ? (
        <Canvas
          shadows
          dpr={[1, 1.6]}
          camera={{ position: [0, 4, 40], fov: 58, near: 0.1, far: 360 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <Scene dinos={dinos} selectedId={selectedId} beaconId={beaconId} stick={stick} onApproach={onApproach} />
        </Canvas>
      ) : (
        <div className="h-full bg-bg" />
      )}
      <p className="pointer-events-none absolute top-3 right-3 left-3 text-sm text-fg drop-shadow">
        You are on the grounds. Walk up to a pen.
      </p>
      <div
        ref={pad}
        className="absolute bottom-3 left-3 z-10 size-28 touch-none rounded-full border border-line bg-bg/75"
        aria-label="Move"
        role="slider"
        aria-valuemin={-1}
        aria-valuemax={1}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          fromEvent(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) fromEvent(event);
        }}
        onPointerUp={() => setStick({ x: 0, y: 0 })}
        onPointerCancel={() => setStick({ x: 0, y: 0 })}
      >
        <span
          className="absolute size-11 rounded-full bg-gold"
          style={{
            left: `calc(50% + ${knob.x * 32}px)`,
            top: `calc(50% - ${knob.y * 32}px)`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>
    </div>
  );
}
