import * as THREE from "three";
import type { SpeciesId } from "@/game/balance";
import type { Move } from "@/game/balance";

export type Pose =
  | { kind: "idle" }
  | { kind: "strike" | "lunge" | "guard"; t: number; blocked: boolean; flinch: boolean }
  | { kind: "down"; t: number };

export type DinoParts = {
  chest: THREE.Group;
  neck: THREE.Group;
  jaw: THREE.Group;
  tail: THREE.Group[];
  legs: THREE.Group[];
  wings: THREE.Group[];
  arms: THREE.Group[];
};

type Look = {
  plan: "biped" | "quad" | "flyer";
  scale: number;
  body: string;
  belly: string;
  accent: string;
  snout: number;
  arms: number;
};

const LOOK: Record<SpeciesId, Look> = {
  pip: { plan: "biped", scale: 1.25, body: "#6d5a3c", belly: "#cbb892", accent: "#3e3428", snout: 0.72, arms: 0.45 },
  swift: { plan: "biped", scale: 1.95, body: "#5c4536", belly: "#d7c3a6", accent: "#7a4b34", snout: 1.05, arms: 0.85 },
  carno: { plan: "biped", scale: 2.4, body: "#8c4b32", belly: "#e2c4a6", accent: "#e6d2a4", snout: 0.9, arms: 0.32 },
  allo: { plan: "biped", scale: 2.5, body: "#6e5c48", belly: "#d8c6a4", accent: "#3c342c", snout: 1.1, arms: 0.7 },
  spino: { plan: "biped", scale: 2.95, body: "#3e4c48", belly: "#d3c2a4", accent: "#7a4038", snout: 1.65, arms: 0.5 },
  rex: { plan: "biped", scale: 3.2, body: "#5c4a32", belly: "#d8c4a4", accent: "#3a2a22", snout: 1.2, arms: 0.22 },
  titan: { plan: "biped", scale: 3.7, body: "#6a6248", belly: "#cfc4a4", accent: "#d9d0bc", snout: 1.35, arms: 0.28 },
  dawn: { plan: "biped", scale: 3.45, body: "#c4a15a", belly: "#f3e6c4", accent: "#8a3d32", snout: 1.28, arms: 0.3 },
  het: { plan: "biped", scale: 1.2, body: "#c2a36a", belly: "#f0e2c4", accent: "#6a5030", snout: 0.7, arms: 0.4 },
  proto: { plan: "quad", scale: 2.1, body: "#b08968", belly: "#f0dcc4", accent: "#c4886a", snout: 0.62, arms: 0 },
  kent: { plan: "quad", scale: 2.35, body: "#6a7840", belly: "#d8d0a8", accent: "#c4b06a", snout: 0.48, arms: 0 },
  dimorph: { plan: "flyer", scale: 1.7, body: "#4a6a9a", belly: "#d5e0ee", accent: "#c4513a", snout: 1.05, arms: 0 },
  deino: { plan: "biped", scale: 2.05, body: "#7a3030", belly: "#e2c2b0", accent: "#3a1818", snout: 1.05, arms: 0.8 },
  majung: { plan: "biped", scale: 2.35, body: "#8a2e2a", belly: "#e6c8b4", accent: "#f0d2a8", snout: 0.85, arms: 0.3 },
  cerat: { plan: "biped", scale: 2.45, body: "#8a6a3a", belly: "#e6d2b0", accent: "#4a3828", snout: 1.05, arms: 0.65 },
  sucho: { plan: "biped", scale: 2.9, body: "#3a6a68", belly: "#d4e0d4", accent: "#2a4038", snout: 1.6, arms: 0.48 },
  carcha: { plan: "biped", scale: 3.25, body: "#d9d0c4", belly: "#f4efe6", accent: "#6a5848", snout: 1.22, arms: 0.22 },
  mapu: { plan: "biped", scale: 3.55, body: "#3a3438", belly: "#b7a898", accent: "#6a3048", snout: 1.3, arms: 0.26 },
  quetz: { plan: "flyer", scale: 2.4, body: "#f3ead7", belly: "#fff8ea", accent: "#c4a15a", snout: 1.4, arms: 0 },
  crestling: { plan: "quad", scale: 2.2, body: "#a89078", belly: "#f0e6d4", accent: "#c47a62", snout: 0.7, arms: 0 },
  skim: { plan: "flyer", scale: 1.9, body: "#9aa8c4", belly: "#eef2f8", accent: "#6a88c4", snout: 1.1, arms: 0 },
  bramble: { plan: "quad", scale: 2.4, body: "#5a6840", belly: "#d2c8a4", accent: "#3a4428", snout: 0.48, arms: 0 },
  rake: { plan: "biped", scale: 2.0, body: "#6a4038", belly: "#e6d0c0", accent: "#8a3030", snout: 1.0, arms: 0.82 },
  brand: { plan: "biped", scale: 2.45, body: "#a84830", belly: "#f0d0b8", accent: "#f0d8a0", snout: 0.9, arms: 0.32 },
  keel: { plan: "biped", scale: 2.9, body: "#2f5c58", belly: "#d5e4dc", accent: "#6a4038", snout: 1.55, arms: 0.5 },
  monarch: { plan: "biped", scale: 3.4, body: "#c8b8a4", belly: "#f6efe4", accent: "#5a4030", snout: 1.25, arms: 0.22 },
  paleon: { plan: "biped", scale: 3.6, body: "#e2c48a", belly: "#f8f0dc", accent: "#8a4038", snout: 1.32, arms: 0.28 },
  frill: { plan: "quad", scale: 2.45, body: "#748068", belly: "#cfc0a2", accent: "#c4a07a", snout: 0.72, arms: 0 },
  plate: { plan: "quad", scale: 2.55, body: "#6a553c", belly: "#d2c0a0", accent: "#8d7760", snout: 0.5, arms: 0 },
  euo: { plan: "quad", scale: 2.2, body: "#3e5a48", belly: "#c8d0c0", accent: "#243028", snout: 0.36, arms: 0 },
  club: { plan: "quad", scale: 2.25, body: "#4c5646", belly: "#b7ad96", accent: "#2c332c", snout: 0.38, arms: 0 },
  glide: { plan: "flyer", scale: 1.85, body: "#8b95a2", belly: "#d5dbe3", accent: "#c4513a", snout: 1.15, arms: 0 },
};

export const STRIKE_MS = 1100;

export function speciesScale(id: SpeciesId) {
  return LOOK[id].scale;
}

function part(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x: number,
  y: number,
  z: number,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
  shadow = true,
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, rz);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createDino(id: SpeciesId) {
  const look = LOOK[id];
  const bodyMat = new THREE.MeshStandardMaterial({ color: look.body, roughness: 0.72, metalness: 0.04 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: look.belly, roughness: 0.86, metalness: 0.02 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: look.accent,
    roughness: 0.55,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: "#1a100c",
    emissive: "#c4513a",
    emissiveIntensity: 0.55,
    roughness: 0.3,
  });
  const toothMat = new THREE.MeshStandardMaterial({ color: "#efe6d4", roughness: 0.45 });
  const root = new THREE.Group();
  const chest = new THREE.Group();
  const quad = look.plan === "quad";
  const flyer = look.plan === "flyer";
  const long = quad ? 1.25 : flyer ? 0.72 : id === "spino" ? 1.18 : 1;
  const hipY = quad ? 0.86 : flyer ? 0.95 : 1.08;
  chest.position.y = hipY + 0.16;
  chest.userData.baseY = chest.position.y;
  root.add(chest);

  part(chest, new THREE.CapsuleGeometry(0.28, 0.55, 4, 8), bodyMat, 0, 0.02, 0.06, Math.PI / 2, 0, 0, 1.05, 1.28 * long, 0.95);
  part(chest, new THREE.SphereGeometry(0.22, 8, 6), bellyMat, 0, -0.1, 0.08, 0, 0, 0, 0.85, 0.55, 1.35 * long, false);
  part(chest, new THREE.BoxGeometry(0.06, 0.08, 0.9 * long), accentMat, 0, 0.28, -0.02);

  const neck = new THREE.Group();
  neck.position.set(0, 0.18, 0.62 * long);
  chest.add(neck);
  part(neck, new THREE.CapsuleGeometry(0.1, 0.22, 3, 6), bodyMat, 0, 0.14, 0.08, 0.85, 0, 0);

  const head = new THREE.Group();
  head.position.set(0, 0.28, 0.16);
  neck.add(head);
  part(head, new THREE.SphereGeometry(0.22, 10, 8), bodyMat, 0, 0.02, 0.02);
  const snoutLen = 0.45 + look.snout * 0.28;
  part(head, new THREE.CapsuleGeometry(0.09, 0.16, 3, 6), bodyMat, 0, -0.02, 0.12 + snoutLen * 0.35, Math.PI / 2, 0, 0, 0.7, snoutLen * 2.1, 0.48);
  part(head, new THREE.SphereGeometry(0.035, 6, 5), bellyMat, -0.045, 0.02, 0.2 + snoutLen * 0.55, 0, 0, 0, 1, 0.6, 1, false);
  part(head, new THREE.SphereGeometry(0.035, 6, 5), bellyMat, 0.045, 0.02, 0.2 + snoutLen * 0.55, 0, 0, 0, 1, 0.6, 1, false);

  const jaw = new THREE.Group();
  jaw.position.set(0, -0.07, 0.1);
  head.add(jaw);
  part(jaw, new THREE.BoxGeometry(0.12, 0.045, 0.22 + look.snout * 0.16), bellyMat, 0, -0.02, 0.12 + look.snout * 0.08);
  if (!quad) {
    for (const side of [-1, 1]) {
      for (let t = 0; t < 3; t += 1) {
        part(
          jaw,
          new THREE.ConeGeometry(0.012, 0.045, 4),
          toothMat,
          side * 0.045,
          0.02,
          0.08 + t * 0.07 * look.snout,
          Math.PI,
          0,
          0,
          1,
          1,
          1,
          false,
        );
      }
    }
  }

  part(head, new THREE.SphereGeometry(0.035, 8, 6), eyeMat, -0.09, 0.07, 0.12, 0, 0, 0, 1.15, 1.25, 1, false);
  part(head, new THREE.SphereGeometry(0.035, 8, 6), eyeMat, 0.09, 0.07, 0.12, 0, 0, 0, 1.15, 1.25, 1, false);
  if (id === "pip") head.scale.setScalar(1.18);

  const tail: THREE.Group[] = [];
  let tailParent: THREE.Object3D = chest;
  for (let i = 0; i < 4; i += 1) {
    const seg = new THREE.Group();
    seg.position.set(0, 0.03 - i * 0.025, i === 0 ? -0.36 * long : -0.22);
    tailParent.add(seg);
    const girth = 1 - i * 0.16;
    part(seg, new THREE.CapsuleGeometry(0.09 * girth, 0.2, 2, 5), bodyMat, 0, 0, -0.12, Math.PI / 2, 0, 0);
    tail.push(seg);
    tailParent = seg;
  }

  const legs: THREE.Group[] = [];
  const zs = quad ? [0.42 * long, -0.48 * long] : [0.02];
  for (const z of zs) {
    for (const side of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(side * (quad ? 0.28 : 0.16), hipY, z);
      root.add(hip);
      const thick = quad ? 1.15 : 1;
      part(hip, new THREE.CapsuleGeometry(0.1 * thick, 0.32, 3, 6), bodyMat, 0, -0.22, 0.02, 0.12);
      const knee = new THREE.Group();
      knee.position.set(0, -0.46, 0.04);
      hip.add(knee);
      hip.userData.knee = knee;
      part(knee, new THREE.CapsuleGeometry(0.075 * thick, 0.28, 3, 6), bodyMat, 0, -0.18, 0.02, -0.15);
      part(knee, new THREE.BoxGeometry(0.16 * thick, 0.05, 0.24), accentMat, 0, -0.36, 0.08);
      part(knee, new THREE.ConeGeometry(0.02, 0.07, 4), accentMat, 0, -0.38, 0.18, Math.PI / 2, 0, 0, 1, 1, 1.4, false);
      legs.push(hip);
    }
  }

  const wings: THREE.Group[] = [];
  const arms: THREE.Group[] = [];
  if (flyer) {
    const wingMat = new THREE.MeshStandardMaterial({
      color: look.belly,
      roughness: 0.7,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(side * 0.16, 0.12, 0.05);
      chest.add(wing);
      part(wing, new THREE.CapsuleGeometry(0.045, 0.85, 2, 5), accentMat, side * 0.48, 0.04, 0, 0, 0, side * 0.15);
      part(wing, new THREE.PlaneGeometry(1.35, 0.55), wingMat, side * 0.7, -0.02, -0.08, 0.1, 0, side * -0.25, 1, 1, 1, false);
      wings.push(wing);
    }
    part(head, new THREE.ConeGeometry(0.07, 0.36, 5), accentMat, 0, 0.2, -0.04, 0.35, 0, 0);
  } else if (look.arms > 0) {
    for (const side of [-1, 1]) {
      const arm = new THREE.Group();
      arm.position.set(side * 0.22, 0.08, 0.28 * long);
      chest.add(arm);
      part(
        arm,
        new THREE.CapsuleGeometry(0.04, 0.18, 2, 5),
        bodyMat,
        side * 0.04,
        -0.12,
        0.06,
        0.6,
        0,
        side * 0.35,
        look.arms,
        look.arms,
        look.arms,
      );
      part(arm, new THREE.ConeGeometry(0.03, 0.14, 4), accentMat, side * 0.06 * look.arms, -0.16, 0.12, Math.PI / 2, 0, side * 0.4);
      if (id === "swift") {
        part(arm, new THREE.ConeGeometry(0.06, 0.28, 4), accentMat, side * 0.1, -0.02, 0.02, 0, 0, side * 0.8);
      }
      arms.push(arm);
    }
  }

  if (id === "spino") {
    part(chest, new THREE.BoxGeometry(0.05, 0.95, 1.15), accentMat, 0, 0.62, -0.08);
    part(head, new THREE.BoxGeometry(0.07, 0.04, 0.42), bodyMat, 0, 0.01, 0.42);
  }
  if (id === "carno") {
    part(head, new THREE.ConeGeometry(0.045, 0.2, 5), accentMat, -0.1, 0.16, 0, 0.2, 0, 0.45);
    part(head, new THREE.ConeGeometry(0.045, 0.2, 5), accentMat, 0.1, 0.16, 0, 0.2, 0, -0.45);
  }
  if (id === "allo") {
    for (let i = 0; i < 4; i += 1) {
      part(chest, new THREE.BoxGeometry(0.02, 0.22, 0.1), accentMat, 0.3, 0.08, 0.35 - i * 0.28, 0, 0, 0.4, 1, 1, 1.4, false);
      part(chest, new THREE.BoxGeometry(0.02, 0.22, 0.1), accentMat, -0.3, 0.08, 0.35 - i * 0.28, 0, 0, -0.4, 1, 1, 1.4, false);
    }
  }
  if (id === "frill") {
    part(head, new THREE.CircleGeometry(0.46, 12), accentMat, 0, 0.08, -0.12, 0, 0, 0, 1.15, 1.05, 1, false);
    part(head, new THREE.ConeGeometry(0.05, 0.38, 5), accentMat, 0, 0.02, 0.36, Math.PI / 2, 0, 0);
    part(head, new THREE.ConeGeometry(0.045, 0.26, 5), accentMat, -0.16, 0.16, 0.02, 0.35, 0, 0.6);
    part(head, new THREE.ConeGeometry(0.045, 0.26, 5), accentMat, 0.16, 0.16, 0.02, 0.35, 0, -0.6);
  }
  if (id === "plate") {
    for (let i = 0; i < 7; i += 1) {
      const plate = part(chest, new THREE.BoxGeometry(0.045, 0.42, 0.2), accentMat, 0, 0.42, 0.4 - i * 0.2);
      plate.rotation.z = i % 2 === 0 ? 0.42 : -0.42;
    }
    const tip = tail[3] ?? chest;
    part(tip, new THREE.ConeGeometry(0.055, 0.22, 4), accentMat, -0.08, 0.04, -0.16, Math.PI / 2, 0, 0.5);
    part(tip, new THREE.ConeGeometry(0.055, 0.22, 4), accentMat, 0.08, 0.04, -0.16, Math.PI / 2, 0, -0.5);
    part(tip, new THREE.ConeGeometry(0.05, 0.2, 4), accentMat, 0, 0.08, -0.18, 0.4, 0, 0);
  }
  if (id === "club") {
    chest.scale.set(1.35, 0.82, 1.05);
    for (let i = 0; i < 6; i += 1) {
      part(chest, new THREE.SphereGeometry(0.09, 6, 5), accentMat, (i % 2 === 0 ? -1 : 1) * 0.28, 0.2, 0.35 - i * 0.16);
    }
    part(tail[3] ?? chest, new THREE.SphereGeometry(0.2, 8, 6), accentMat, 0, 0.02, -0.2);
  }
  if (id === "swift") {
    part(tail[3] ?? chest, new THREE.ConeGeometry(0.08, 0.22, 4), accentMat, 0, 0.08, -0.12, 0.6, 0, 0);
  }

  root.scale.setScalar(look.scale);
  const parts: DinoParts = { chest, neck, jaw, tail, legs, wings, arms };
  root.userData.parts = parts;
  return root;
}

export function disposeDino(root: THREE.Object3D) {
  const geos = new Set<THREE.BufferGeometry>();
  const mats = new Set<THREE.Material>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      geos.add(obj.geometry);
      const material = obj.material;
      if (Array.isArray(material)) material.forEach((entry) => mats.add(entry));
      else mats.add(material);
    }
  });
  geos.forEach((geometry) => geometry.dispose());
  mats.forEach((material) => material.dispose());
}

function bendKnee(leg: THREE.Group, hipX: number, rest = 0.22) {
  const knee = leg.userData.knee as THREE.Group | undefined;
  if (knee) knee.rotation.x = Math.max(0.04, rest - hipX * 0.85);
}

export function poseDino(root: THREE.Group, time: number, pose: Pose, lookYaw: number, gait = 0) {
  const parts = root.userData.parts as DinoParts;
  const breathe = Math.sin(time * 1.7) * 0.025;
  let neckX = Math.sin(time * 0.7) * 0.06;
  let jawX = 0.05 + Math.sin(time * 0.9) * 0.03;
  let chestX = 0.08;
  let crouch = 0;
  let forward = 0;
  let wind = 0;
  let hit = 0;
  const baseY = Number(parts.chest.userData.baseY) || 1;
  const scale = Math.max(0.2, root.scale.x);
  const flyer = parts.wings.length > 0;

  if (pose.kind === "strike" || pose.kind === "lunge") {
    const t = pose.t;
    wind = t < 0.22 ? Math.sin((t / 0.22) * Math.PI) : 0;
    if (t >= 0.22 && t < 0.4) hit = (t - 0.22) / 0.18;
    else if (t >= 0.4 && t < 0.62) hit = 1;
    else if (t >= 0.62) hit = Math.max(0, 1 - (t - 0.62) / 0.38);
    const reach =
      pose.kind === "lunge" ? (pose.blocked ? 0.22 : 0.36 + 1.2 / scale) : 0.16 + 0.48 / scale;
    forward = -wind * (0.18 + 0.4 / scale) + hit * reach;
    neckX = -wind * 0.35 + hit * (pose.kind === "lunge" ? 1.15 : 0.82);
    jawX = 0.06 + hit * 0.95;
    chestX = 0.08 - wind * 0.2 + hit * 0.55;
    parts.legs.forEach((leg, index) => {
      const stride = hit * (index % 2 === 0 ? 0.85 : -0.35) - wind * 0.25;
      leg.rotation.x = stride;
      bendKnee(leg, stride, 0.35);
    });
    if (pose.flinch && t > 0.4 && t < 0.75) {
      neckX -= 0.55;
      chestX += 0.12;
      forward *= 0.45;
    }
  } else if (pose.kind === "guard") {
    crouch = 0.22;
    neckX = 0.55;
    chestX = 0.38;
    jawX = 0.12;
    parts.legs.forEach((leg, index) => {
      leg.rotation.x = 0.35 + (index % 2) * 0.08;
      bendKnee(leg, 0.15, 0.55);
    });
    if (pose.flinch && pose.t > 0.38 && pose.t < 0.7) chestX += 0.12;
  } else if (pose.kind === "down") {
    const fall = Math.min(1, pose.t * 1.25);
    chestX = 0.1 + fall * 1.25;
    neckX = fall * 0.8;
    jawX = 0.35;
    forward = fall * 0.2;
    crouch = fall * 0.35;
    parts.legs.forEach((leg) => {
      leg.rotation.x = fall * 0.7;
      bendKnee(leg, -0.2, 0.15);
    });
  } else {
    const pace = time * (gait > 0 ? 5.4 : 1.5);
    parts.legs.forEach((leg, index) => {
      const phase = pace + (index % 2 === 0 ? 0 : Math.PI) + (index >= 2 ? Math.PI : 0);
      const swing = Math.sin(phase) * (gait > 0 ? 0.7 : 0.07);
      leg.rotation.x = swing;
      bendKnee(leg, swing, gait > 0 ? 0.38 : 0.2);
    });
    if (gait > 0) {
      crouch = Math.abs(Math.sin(pace)) * 0.04;
      chestX = 0.12 + Math.sin(pace) * 0.04;
    }
  }

  parts.wings.forEach((wing, index) => {
    const sign = index === 0 ? 1 : -1;
    const flap =
      pose.kind === "idle" ? Math.sin(time * (gait > 0 ? 8 : 3.2)) * (gait > 0 ? 0.55 : 0.32) : hit * 0.35 - wind * 0.2;
    wing.rotation.z = sign * (0.55 + flap);
    wing.rotation.x = pose.kind === "idle" ? 0 : -hit * 0.3;
  });
  parts.arms.forEach((arm, index) => {
    const sign = index === 0 ? 1 : -1;
    if (pose.kind === "strike" || pose.kind === "lunge") {
      arm.rotation.x = wind * 0.7 - hit * 1.35;
      arm.rotation.z = sign * (0.2 + hit * 0.15);
    } else if (pose.kind === "guard") {
      arm.rotation.x = -1.05;
      arm.rotation.z = sign * 0.65;
    } else {
      arm.rotation.x = Math.sin(time * 1.6 + index) * (gait > 0 ? 0.35 : 0.08);
      arm.rotation.z = sign * 0.3;
    }
  });

  parts.chest.position.y = baseY + breathe - crouch;
  parts.chest.rotation.x = chestX;
  parts.neck.rotation.x = neckX;
  parts.neck.rotation.y = pose.kind === "idle" ? THREE.MathUtils.clamp(lookYaw, -0.7, 0.7) : hit * 0.05;
  parts.jaw.rotation.x = jawX;
  parts.tail.forEach((seg, index) => {
    const wag = pose.kind === "idle" ? (gait > 0 ? 0.28 : 0.16) : 0.1;
    seg.rotation.y = Math.sin(time * (gait > 0 ? 3.2 : 1.45) - index * 0.55) * wag;
    seg.rotation.x = pose.kind === "idle" ? 0 : -hit * 0.12 * (index + 1) + wind * 0.08;
  });
  if (pose.kind === "idle") {
    root.position.y = flyer ? 0.55 + Math.sin(time * 2.2) * 0.12 : 0;
  } else {
    root.position.z = forward * scale;
    root.position.y = flyer ? 0.4 + hit * 0.15 : 0;
  }
}

export function moveToPose(move: Move, t: number, blocked: boolean, flinch: boolean, down: boolean): Pose {
  if (down && t > 0.34) return { kind: "down", t: (t - 0.34) / 0.66 };
  return { kind: move, t, blocked, flinch };
}
