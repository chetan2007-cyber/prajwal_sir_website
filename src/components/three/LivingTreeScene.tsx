"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export interface LivingTreeSceneProps {
  scrollProgress: number; // 0..1
  lowQuality: boolean;
  reducedMotion: boolean;
  breathingActive: boolean;
  breathFactor: number; // 0..1
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createCurveTube(
  points: [number, number, number][],
  radius: number,
  tubularSegments = 20,
  radialSegments = 7
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, false);
}

export function LivingTreeScene({
  scrollProgress,
  lowQuality,
  reducedMotion,
  breathingActive,
  breathFactor,
}: LivingTreeSceneProps) {
  const treeGroupRef = useRef<THREE.Group>(null);
  const canopyGroupRef = useRef<THREE.Group>(null);
  const leavesMeshRef = useRef<THREE.InstancedMesh>(null);
  const blossomsMeshRef = useRef<THREE.InstancedMesh>(null);
  const driftingMeshRef = useRef<THREE.InstancedMesh>(null);
  const fireflyMeshRef = useRef<THREE.InstancedMesh>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const rippleRefs = useRef<(THREE.Mesh | null)[]>([]);

  const sproutRef = useRef(reducedMotion ? 1 : 0.12);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Color stops: Cool Dawn -> Golden Hour
  const dawnSky = useMemo(() => new THREE.Color("#BFD8D6"), []);
  const goldenSky = useMemo(() => new THREE.Color("#E8DCC4"), []);
  const dawnSun = useMemo(() => new THREE.Color("#EEF3EC"), []);
  const goldenSun = useMemo(() => new THREE.Color("#D9B56C"), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  // Organic trunk, roots & branch geometries
  const treeGeometries = useMemo(() => {
    const trunk = createCurveTube(
      [
        [0, -1.65, 0],
        [-0.04, -0.8, 0.05],
        [0.05, 0.1, -0.02],
        [0, 0.95, 0.04],
      ],
      0.16,
      24,
      8
    );

    const roots = [
      createCurveTube([[0, -1.45, 0], [-0.45, -1.64, 0.3], [-1.0, -1.7, 0.52]], 0.065, 14, 6),
      createCurveTube([[0, -1.45, 0], [0.48, -1.62, 0.25], [1.05, -1.7, 0.38]], 0.06, 14, 6),
      createCurveTube([[0, -1.45, 0], [-0.25, -1.64, -0.45], [-0.65, -1.7, -0.95]], 0.055, 14, 6),
      createCurveTube([[0, -1.45, 0], [0.3, -1.62, -0.42], [0.72, -1.7, -0.88]], 0.055, 14, 6),
    ];

    const branches = [
      createCurveTube([[0.03, 0.55, 0.02], [-0.55, 1.05, 0.28], [-1.05, 1.42, 0.42]], 0.065, 16, 6),
      createCurveTube([[0.02, 0.65, 0.02], [0.58, 1.15, -0.18], [1.08, 1.52, -0.25]], 0.062, 16, 6),
      createCurveTube([[0, 0.85, 0.03], [-0.22, 1.45, -0.45], [-0.48, 1.88, -0.7]], 0.05, 16, 6),
      createCurveTube([[0.02, 0.88, 0.03], [0.35, 1.48, 0.42], [0.65, 1.92, 0.62]], 0.05, 16, 6),
      createCurveTube([[0, 0.92, 0.03], [0.02, 1.62, 0.05], [-0.08, 2.08, 0.1]], 0.045, 14, 6),
    ];

    return { trunk, roots, branches };
  }, []);

  useEffect(() => {
    return () => {
      treeGeometries.trunk.dispose();
      treeGeometries.roots.forEach((g) => g.dispose());
      treeGeometries.branches.forEach((g) => g.dispose());
    };
  }, [treeGeometries]);

  const leafCount = lowQuality ? 65 : 140;
  const blossomCount = lowQuality ? 18 : 42;
  const driftCount = lowQuality ? 10 : 24;
  const fireflyCount = lowQuality ? 10 : 24;

  const leafSeeds = useMemo(() => {
    return Array.from({ length: leafCount }, (_, i) => {
      const theta = seededRandom(i + 1) * Math.PI * 2;
      const radius = 0.25 + seededRandom(i + 101) * 1.15;
      const y = 1.05 + seededRandom(i + 201) * 1.25;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius * 0.85,
        scale: 0.14 + seededRandom(i + 301) * 0.16,
        phase: seededRandom(i + 401) * Math.PI * 2,
        rotY: seededRandom(i + 501) * Math.PI * 2,
      };
    });
  }, [leafCount]);

  const blossomSeeds = useMemo(() => {
    return Array.from({ length: blossomCount }, (_, i) => {
      const theta = seededRandom(i + 701) * Math.PI * 2;
      const radius = 0.35 + seededRandom(i + 801) * 0.95;
      const y = 1.3 + seededRandom(i + 901) * 0.95;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius * 0.85,
        scale: 0.06 + seededRandom(i + 1001) * 0.05,
        phase: seededRandom(i + 1101) * Math.PI * 2,
      };
    });
  }, [blossomCount]);

  const driftSeeds = useMemo(() => {
    return Array.from({ length: driftCount }, (_, i) => ({
      x: (seededRandom(i + 1201) - 0.5) * 3.4,
      yOffset: seededRandom(i + 1301) * 3.2,
      z: (seededRandom(i + 1401) - 0.5) * 2.4,
      speed: 0.14 + seededRandom(i + 1501) * 0.16,
      phase: seededRandom(i + 1601) * Math.PI * 2,
    }));
  }, [driftCount]);

  const fireflySeeds = useMemo(() => {
    return Array.from({ length: fireflyCount }, (_, i) => ({
      x: (seededRandom(i + 1701) - 0.5) * 3.8,
      y: -1.1 + seededRandom(i + 1801) * 3.2,
      z: (seededRandom(i + 1901) - 0.5) * 2.4,
      phase: seededRandom(i + 2001) * Math.PI * 2,
      speed: 0.35 + seededRandom(i + 2101) * 0.45,
    }));
  }, [fireflyCount]);

  // Populate initial static transforms (and color variations on leaves)
  useEffect(() => {
    if (!leavesMeshRef.current) return;
    const c1 = new THREE.Color("#2F4A3A");
    const c2 = new THREE.Color("#8FAE8B");
    const mix = new THREE.Color();
    for (let i = 0; i < leafCount; i++) {
      const s = leafSeeds[i];
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(0.3, s.rotY, 0.2);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      leavesMeshRef.current.setMatrixAt(i, dummy.matrix);
      mix.lerpColors(c1, c2, 0.35 + seededRandom(i + 601) * 0.65);
      leavesMeshRef.current.setColorAt(i, mix);
    }
    leavesMeshRef.current.instanceMatrix.needsUpdate = true;
    if (leavesMeshRef.current.instanceColor) {
      leavesMeshRef.current.instanceColor.needsUpdate = true;
    }
  }, [dummy, leafCount, leafSeeds]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smoothly sprout tree on first entry
    if (!reducedMotion && sproutRef.current < 1) {
      sproutRef.current = Math.min(1, sproutRef.current + delta * 0.55);
    } else if (reducedMotion) {
      sproutRef.current = 1;
    }

    const sproutEase = 1 - Math.pow(1 - sproutRef.current, 3);

    // Gentle pointer parallax
    if (!reducedMotion) {
      pointerTarget.current.x += (state.pointer.x * 0.22 - pointerTarget.current.x) * 0.05;
      pointerTarget.current.y += (state.pointer.y * 0.14 - pointerTarget.current.y) * 0.05;
    } else {
      pointerTarget.current.x = 0;
      pointerTarget.current.y = 0;
    }

    // Camera choreography from Roots (0.2) -> Trunk (0.5) -> Branches (0.75) -> Blossoms (1.0)
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);
    const targetCamY = THREE.MathUtils.lerp(-0.15, 1.35, p) + (p > 0.15 && p < 0.38 ? -0.55 : 0);
    const targetCamZ = THREE.MathUtils.lerp(4.9, 4.1, Math.sin(p * Math.PI));
    const targetLookY = THREE.MathUtils.lerp(0.25, 1.35, p) + (p > 0.15 && p < 0.38 ? -0.75 : 0);

    const camX = THREE.MathUtils.lerp(
      state.camera.position.x,
      pointerTarget.current.x * 0.7,
      0.06
    );
    const camY = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetCamY + pointerTarget.current.y * 0.4,
      0.06
    );
    const camZ = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.06);
    state.camera.position.set(camX, camY, camZ);
    state.camera.lookAt(0, targetLookY, 0);

    // Dawn -> Golden Hour light progression
    if (hemiLightRef.current) {
      tmpColor.lerpColors(dawnSky, goldenSky, p);
      hemiLightRef.current.color.copy(tmpColor);
    }
    if (sunLightRef.current) {
      tmpColor.lerpColors(dawnSun, goldenSun, p);
      sunLightRef.current.color.copy(tmpColor);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(1.15, 2.0, p);
      sunLightRef.current.position.set(
        THREE.MathUtils.lerp(3.5, 5.2, p),
        THREE.MathUtils.lerp(4.2, 3.0, p),
        3.5
      );
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.72, p);
    }

    // Living tree root-to-canopy growth & breathing sway
    if (treeGroupRef.current) {
      const breathScale = breathingActive ? 1 + breathFactor * 0.045 : 1;
      treeGroupRef.current.scale.set(
        sproutEase * breathScale,
        sproutEase * breathScale,
        sproutEase * breathScale
      );
      if (!reducedMotion) {
        treeGroupRef.current.rotation.y = pointerTarget.current.x * 0.15;
      }
    }

    if (canopyGroupRef.current && !reducedMotion) {
      canopyGroupRef.current.rotation.z =
        Math.sin(t * 0.55) * 0.018 + pointerTarget.current.x * 0.06;
    }

    // Swaying canopy leaves
    if (leavesMeshRef.current && !reducedMotion) {
      for (let i = 0; i < leafCount; i++) {
        const s = leafSeeds[i];
        const sway = Math.sin(t * 1.1 + s.phase) * 0.06;
        dummy.position.set(
          s.x + pointerTarget.current.x * 0.08 + sway * 0.4,
          s.y + Math.cos(t * 0.9 + s.phase) * 0.03,
          s.z
        );
        dummy.rotation.set(0.3 + sway, s.rotY + sway * 0.5, 0.2);
        dummy.scale.setScalar(
          s.scale * (breathingActive ? 1 + breathFactor * 0.12 : 1)
        );
        dummy.updateMatrix();
        leavesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      leavesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Blossoms bloom gently in the final chapter (p >= 0.65)
    if (blossomsMeshRef.current) {
      const bloom = THREE.MathUtils.smoothstep(p, 0.58, 0.92);
      for (let i = 0; i < blossomCount; i++) {
        const b = blossomSeeds[i];
        const pulse = reducedMotion ? 1 : 0.92 + Math.sin(t * 1.5 + b.phase) * 0.08;
        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(0, b.phase, 0);
        dummy.scale.setScalar(b.scale * bloom * pulse);
        dummy.updateMatrix();
        blossomsMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      blossomsMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Drifting leaves
    if (driftingMeshRef.current) {
      for (let i = 0; i < driftCount; i++) {
        const d = driftSeeds[i];
        if (reducedMotion) {
          dummy.position.set(d.x, -0.4 + d.yOffset * 0.4, d.z);
          dummy.scale.setScalar(0.055);
        } else {
          const y = 2.1 - ((t * d.speed + d.yOffset) % 3.7);
          const x = d.x + Math.sin(t * 0.8 + d.phase) * 0.25 + pointerTarget.current.x * 0.15;
          dummy.position.set(x, y, d.z);
          dummy.rotation.set(t * 0.6 + d.phase, t * 0.4, d.phase);
          dummy.scale.setScalar(0.055);
        }
        dummy.updateMatrix();
        driftingMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      driftingMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Fireflies
    if (fireflyMeshRef.current) {
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflySeeds[i];
        if (reducedMotion) {
          dummy.position.set(f.x, f.y, f.z);
          dummy.scale.setScalar(0.025);
        } else {
          const fx = f.x + Math.sin(t * f.speed + f.phase) * 0.25;
          const fy = f.y + Math.cos(t * f.speed * 0.8 + f.phase) * 0.18;
          const glow = 0.015 + (0.5 + 0.5 * Math.sin(t * 2.1 + f.phase)) * 0.022;
          dummy.position.set(fx, fy, f.z);
          dummy.scale.setScalar(glow);
        }
        dummy.updateMatrix();
        fireflyMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      fireflyMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Expanding water ripples in the clearing pool
    rippleRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      if (reducedMotion) {
        mesh.scale.setScalar(1 + idx * 0.4);
        return;
      }
      const cycle = ((t * 0.28 + idx * 0.33) % 1);
      const scale = 0.5 + cycle * 1.45;
      mesh.scale.set(scale, scale, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.32;
    });
  });

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={0.6} color="#EEF3EC" />
      <hemisphereLight
        ref={hemiLightRef}
        args={["#BFD8D6", "#8FAE8B", 0.75]}
      />
      <directionalLight
        ref={sunLightRef}
        position={[3.5, 4.2, 3.5]}
        intensity={1.35}
        color="#D9B56C"
      />

      {/* Soft translucent morning light rays */}
      <group position={[1.1, 2.2, -0.8]} rotation={[0.1, 0, 0.35]}>
        <mesh>
          <coneGeometry args={[1.1, 4.8, 16, 1, true]} />
          <meshBasicMaterial
            color="#D9B56C"
            transparent
            opacity={0.075}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Mossy forest floor mound & tranquil water pool */}
      <group position={[0, -1.68, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[1.65, 32]} />
          <meshStandardMaterial color="#8FAE8B" roughness={0.95} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.15, 0.03, 0.35]}>
          <circleGeometry args={[1.25, 32]} />
          <meshStandardMaterial
            color="#BFD8D6"
            roughness={0.22}
            metalness={0.08}
            transparent
            opacity={0.78}
          />
        </mesh>
        {[0, 1, 2].map((idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              rippleRefs.current[idx] = el;
            }}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0.15, 0.038, 0.35]}
          >
            <ringGeometry args={[0.38, 0.41, 32]} />
            <meshBasicMaterial
              color="#EEF3EC"
              transparent
              opacity={0.28}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Living Tree (Roots -> Trunk -> Branches -> Leaves & Blossoms) */}
      <group ref={treeGroupRef}>
        <mesh geometry={treeGeometries.trunk}>
          <meshStandardMaterial color="#4A3D31" roughness={0.92} />
        </mesh>
        {treeGeometries.roots.map((geom, i) => (
          <mesh key={`root-${i}`} geometry={geom}>
            <meshStandardMaterial color="#3E352B" roughness={0.95} />
          </mesh>
        ))}
        {treeGeometries.branches.map((geom, i) => (
          <mesh key={`branch-${i}`} geometry={geom}>
            <meshStandardMaterial color="#4A3D31" roughness={0.9} />
          </mesh>
        ))}

        <group ref={canopyGroupRef}>
          <instancedMesh
            ref={leavesMeshRef}
            args={[undefined, undefined, leafCount]}
          >
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial roughness={0.78} />
          </instancedMesh>

          <instancedMesh
            ref={blossomsMeshRef}
            args={[undefined, undefined, blossomCount]}
          >
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#E8DCC4"
              emissive="#D9B56C"
              emissiveIntensity={0.35}
              roughness={0.5}
            />
          </instancedMesh>
        </group>
      </group>

      {/* Instanced drifting leaves */}
      <instancedMesh
        ref={driftingMeshRef}
        args={[undefined, undefined, driftCount]}
      >
        <planeGeometry args={[1, 0.55]} />
        <meshStandardMaterial
          color="#8FAE8B"
          side={THREE.DoubleSide}
          roughness={0.8}
        />
      </instancedMesh>

      {/* Instanced fireflies */}
      <instancedMesh
        ref={fireflyMeshRef}
        args={[undefined, undefined, fireflyCount]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#D9B56C" />
      </instancedMesh>
    </>
  );
}
