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
  isDesktop: boolean;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Builds an organic tapered TubeGeometry along a CatmullRomCurve3 so trunks,
 * roots, and branches narrow naturally from base to tip.
 */
function createTaperedTube(
  points: [number, number, number][],
  baseRadius: number,
  tipRadius: number,
  tubularSegments = 24,
  radialSegments = 8
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  );
  const geom = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    1,
    radialSegments,
    false
  );
  const pos = geom.attributes.position;
  const ringStride = radialSegments + 1;

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const center = curve.getPointAt(t);
    const radius = THREE.MathUtils.lerp(baseRadius, tipRadius, Math.pow(t, 0.85));
    for (let j = 0; j < ringStride; j++) {
      const idx = i * ringStride + j;
      const vx = pos.getX(idx) - center.x;
      const vy = pos.getY(idx) - center.y;
      const vz = pos.getZ(idx) - center.z;
      pos.setXYZ(
        idx,
        center.x + vx * radius,
        center.y + vy * radius,
        center.z + vz * radius
      );
    }
  }
  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a soft organic leaf silhouette geometry.
 */
function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.45, 0.35, 0, 1);
  shape.quadraticCurveTo(-0.45, 0.35, 0, 0);
  const geom = new THREE.ShapeGeometry(shape, 4);
  geom.center();
  return geom;
}

const SKY_VERTEX_SHADER = `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT_SHADER = `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uGoldenMix;
  varying vec3 vWorldPos;

  void main() {
    vec3 dir = normalize(vWorldPos);
    float h = clamp(dir.y * 0.65 + 0.35, 0.0, 1.0);
    vec3 sky = mix(uHorizon, uZenith, smoothstep(0.0, 0.85, h));

    float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
    float halo = pow(sunAmt, 5.0) * mix(0.28, 0.55, uGoldenMix);
    float disc = smoothstep(0.985, 0.997, sunAmt) * mix(0.35, 0.75, uGoldenMix);

    vec3 col = sky + uSunColor * (halo + disc);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function LivingTreeScene({
  scrollProgress,
  lowQuality,
  reducedMotion,
  breathingActive,
  breathFactor,
  isDesktop,
}: LivingTreeSceneProps) {
  const worldGroupRef = useRef<THREE.Group>(null);
  const treeGroupRef = useRef<THREE.Group>(null);
  const canopyGroupRef = useRef<THREE.Group>(null);
  const leavesMeshRef = useRef<THREE.InstancedMesh>(null);
  const blossomsMeshRef = useRef<THREE.InstancedMesh>(null);
  const driftingMeshRef = useRef<THREE.InstancedMesh>(null);
  const fireflyMeshRef = useRef<THREE.InstancedMesh>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const rippleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const rayMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const skyMatRef = useRef<THREE.ShaderMaterial>(null);

  const sproutRef = useRef(reducedMotion ? 1 : 0.26);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Dawn -> Golden Hour colors
  const dawnZenith = useMemo(() => new THREE.Color("#BFD8D6"), []);
  const goldenZenith = useMemo(() => new THREE.Color("#D6DFD4"), []);
  const dawnHorizon = useMemo(() => new THREE.Color("#EEF3EC"), []);
  const goldenHorizon = useMemo(() => new THREE.Color("#E8DCC4"), []);
  const dawnSun = useMemo(() => new THREE.Color("#F7F3E3"), []);
  const goldenSun = useMemo(() => new THREE.Color("#D9B56C"), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  const skyUniforms = useMemo(
    () => ({
      uZenith: { value: new THREE.Color("#BFD8D6") },
      uHorizon: { value: new THREE.Color("#EEF3EC") },
      uSunColor: { value: new THREE.Color("#D9B56C") },
      uSunDir: { value: new THREE.Vector3(0.45, 0.35, -0.82).normalize() },
      uGoldenMix: { value: 0 },
    }),
    []
  );

  // Sculptural trunk, roots, branches, and organic leaf geometry
  const geometries = useMemo(() => {
    const trunk = createTaperedTube(
      [
        [0, -1.7, 0],
        [-0.08, -0.95, 0.06],
        [0.08, -0.1, -0.03],
        [0.02, 0.72, 0.04],
        [-0.03, 1.35, 0.02],
      ],
      0.24,
      0.06,
      28,
      10
    );

    const roots = [
      createTaperedTube([[0, -1.45, 0], [-0.48, -1.67, 0.32], [-1.18, -1.76, 0.62]], 0.11, 0.015, 16, 7),
      createTaperedTube([[0, -1.45, 0], [0.54, -1.65, 0.28], [1.22, -1.76, 0.44]], 0.1, 0.015, 16, 7),
      createTaperedTube([[0, -1.45, 0], [-0.28, -1.67, -0.5], [-0.78, -1.76, -1.08]], 0.095, 0.015, 16, 7),
      createTaperedTube([[0, -1.45, 0], [0.34, -1.66, -0.48], [0.85, -1.76, -0.98]], 0.09, 0.015, 16, 7),
      createTaperedTube([[0, -1.48, 0], [0.05, -1.68, 0.56], [0.12, -1.76, 1.05]], 0.08, 0.014, 14, 6),
      createTaperedTube([[0, -1.48, 0], [-0.62, -1.68, -0.12], [-1.25, -1.76, -0.18]], 0.08, 0.014, 14, 6),
    ];

    const branches = [
      createTaperedTube([[0.03, 0.45, 0.02], [-0.55, 1.02, 0.28], [-1.22, 1.48, 0.48]], 0.085, 0.016, 18, 7),
      createTaperedTube([[0.03, 0.58, 0.02], [0.62, 1.16, -0.18], [1.28, 1.62, -0.28]], 0.082, 0.016, 18, 7),
      createTaperedTube([[0.01, 0.88, 0.03], [-0.28, 1.54, -0.48], [-0.68, 2.08, -0.82]], 0.068, 0.014, 18, 7),
      createTaperedTube([[0.02, 0.94, 0.03], [0.38, 1.56, 0.46], [0.82, 2.08, 0.74]], 0.065, 0.014, 18, 7),
      createTaperedTube([[-0.02, 1.12, 0.02], [-0.68, 1.72, -0.12], [-1.18, 2.12, -0.18]], 0.055, 0.012, 16, 6),
      createTaperedTube([[0.0, 1.15, 0.02], [0.58, 1.78, 0.16], [1.05, 2.22, 0.22]], 0.055, 0.012, 16, 6),
      createTaperedTube([[-0.02, 1.25, 0.02], [0.04, 1.88, 0.06], [-0.1, 2.42, 0.12]], 0.055, 0.012, 16, 6),
      createTaperedTube([[-0.48, 0.98, 0.24], [-0.88, 1.22, 0.72]], 0.04, 0.01, 12, 6),
    ];

    const leaf = createLeafGeometry();

    return { trunk, roots, branches, leaf };
  }, []);

  useEffect(() => {
    return () => {
      geometries.trunk.dispose();
      geometries.roots.forEach((g) => g.dispose());
      geometries.branches.forEach((g) => g.dispose());
      geometries.leaf.dispose();
    };
  }, [geometries]);

  const leafCount = lowQuality ? 95 : 220;
  const blossomCount = lowQuality ? 24 : 56;
  const driftCount = lowQuality ? 14 : 34;
  const fireflyCount = lowQuality ? 14 : 36;

  const leafSeeds = useMemo(() => {
    return Array.from({ length: leafCount }, (_, i) => {
      const theta = seededRandom(i + 1) * Math.PI * 2;
      const radius = 0.2 + seededRandom(i + 101) * 1.48;
      const y = 1.05 + seededRandom(i + 201) * 1.55;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius * 0.88,
        scale: 0.2 + seededRandom(i + 301) * 0.22,
        phase: seededRandom(i + 401) * Math.PI * 2,
        rotX: (seededRandom(i + 451) - 0.5) * 1.1,
        rotY: seededRandom(i + 501) * Math.PI * 2,
      };
    });
  }, [leafCount]);

  const blossomSeeds = useMemo(() => {
    return Array.from({ length: blossomCount }, (_, i) => {
      const theta = seededRandom(i + 701) * Math.PI * 2;
      const radius = 0.35 + seededRandom(i + 801) * 1.25;
      const y = 1.35 + seededRandom(i + 901) * 1.2;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius * 0.85,
        scale: 0.065 + seededRandom(i + 1001) * 0.055,
        phase: seededRandom(i + 1101) * Math.PI * 2,
      };
    });
  }, [blossomCount]);

  const driftSeeds = useMemo(() => {
    return Array.from({ length: driftCount }, (_, i) => ({
      x: (seededRandom(i + 1201) - 0.5) * 5.6,
      yOffset: seededRandom(i + 1301) * 4.2,
      z: (seededRandom(i + 1401) - 0.5) * 3.0,
      speed: 0.13 + seededRandom(i + 1501) * 0.16,
      phase: seededRandom(i + 1601) * Math.PI * 2,
    }));
  }, [driftCount]);

  const fireflySeeds = useMemo(() => {
    return Array.from({ length: fireflyCount }, (_, i) => ({
      x: (seededRandom(i + 1701) - 0.5) * 5.8,
      y: -1.35 + seededRandom(i + 1801) * 3.9,
      z: (seededRandom(i + 1901) - 0.5) * 2.8,
      phase: seededRandom(i + 2001) * Math.PI * 2,
      speed: 0.32 + seededRandom(i + 2101) * 0.42,
    }));
  }, [fireflyCount]);

  // Rich botanical foliage colors (Moss, Deep Sage, Sunlit Olive)
  useEffect(() => {
    if (!leavesMeshRef.current) return;
    const palette = [
      new THREE.Color("#2F4A3A"),
      new THREE.Color("#3D5E49"),
      new THREE.Color("#6B8F6B"),
      new THREE.Color("#8FAE8B"),
      new THREE.Color("#B6BA84"),
    ];
    for (let i = 0; i < leafCount; i++) {
      const s = leafSeeds[i];
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(s.rotX, s.rotY, 0.2);
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      leavesMeshRef.current.setMatrixAt(i, dummy.matrix);
      const c = palette[Math.floor(seededRandom(i + 601) * palette.length)];
      leavesMeshRef.current.setColorAt(i, c);
    }
    leavesMeshRef.current.instanceMatrix.needsUpdate = true;
    if (leavesMeshRef.current.instanceColor) {
      leavesMeshRef.current.instanceColor.needsUpdate = true;
    }
  }, [dummy, leafCount, leafSeeds]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (!reducedMotion && sproutRef.current < 1) {
      sproutRef.current = Math.min(1, sproutRef.current + delta * 0.72);
    } else if (reducedMotion) {
      sproutRef.current = 1;
    }
    const sproutEase = 1 - Math.pow(1 - sproutRef.current, 3);

    if (!reducedMotion) {
      pointerTarget.current.x +=
        (state.pointer.x * 0.28 - pointerTarget.current.x) * 0.05;
      pointerTarget.current.y +=
        (state.pointer.y * 0.16 - pointerTarget.current.y) * 0.05;
    } else {
      pointerTarget.current.x = 0;
      pointerTarget.current.y = 0;
    }

    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // Position the tree asymmetrically on desktop (right clearing) and centered on mobile
    if (worldGroupRef.current) {
      const targetWorldX = isDesktop
        ? THREE.MathUtils.lerp(1.42, 0.88, p)
        : 0;
      worldGroupRef.current.position.x = THREE.MathUtils.lerp(
        worldGroupRef.current.position.x,
        targetWorldX,
        0.06
      );
    }

    // Camera glides: Sprout (0.0) -> Roots (0.25) -> Trunk (0.50) -> Branches (0.75) -> Blossoms (1.0)
    const rootDip = Math.exp(-Math.pow((p - 0.25) / 0.14, 2)) * -0.78;
    const targetCamY = THREE.MathUtils.lerp(-0.05, 1.55, p) + rootDip;
    const targetCamZ = THREE.MathUtils.lerp(5.2, 4.15, Math.sin(p * Math.PI));
    const targetLookY = THREE.MathUtils.lerp(0.28, 1.5, p) + rootDip * 0.9;
    const targetLookX = isDesktop ? 0.18 : 0;

    state.camera.position.set(
      THREE.MathUtils.lerp(
        state.camera.position.x,
        pointerTarget.current.x * 0.65,
        0.055
      ),
      THREE.MathUtils.lerp(
        state.camera.position.y,
        targetCamY + pointerTarget.current.y * 0.35,
        0.055
      ),
      THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.055)
    );
    state.camera.lookAt(targetLookX, targetLookY, 0);

    // Update Dawn -> Golden Hour sky shader & lights
    if (skyMatRef.current) {
      const uniforms = skyMatRef.current.uniforms;
      uniforms.uZenith.value.lerpColors(dawnZenith, goldenZenith, p);
      uniforms.uHorizon.value.lerpColors(dawnHorizon, goldenHorizon, p);
      uniforms.uSunColor.value.lerpColors(dawnSun, goldenSun, p);
      uniforms.uGoldenMix.value = p;
      uniforms.uSunDir.value
        .set(
          THREE.MathUtils.lerp(0.45, 0.22, p),
          THREE.MathUtils.lerp(0.26, 0.42, p),
          -0.82
        )
        .normalize();
    }

    if (hemiLightRef.current) {
      tmpColor.lerpColors(dawnZenith, goldenHorizon, p);
      hemiLightRef.current.color.copy(tmpColor);
    }
    if (sunLightRef.current) {
      tmpColor.lerpColors(dawnSun, goldenSun, p);
      sunLightRef.current.color.copy(tmpColor);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(1.25, 2.3, p);
      sunLightRef.current.position.set(
        THREE.MathUtils.lerp(4.0, 5.2, p),
        THREE.MathUtils.lerp(4.5, 3.2, p),
        3.5
      );
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity =
        THREE.MathUtils.lerp(0.8, 2.0, p) + (breathingActive ? breathFactor * 0.6 : 0);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.72, p);
    }

    // Light rays brighten softly toward golden hour & breath inhale
    rayMatRefs.current.forEach((mat, i) => {
      if (!mat) return;
      const base = 0.04 + p * 0.06 + i * 0.01;
      const pulse = reducedMotion ? 0 : Math.sin(t * 0.45 + i) * 0.012;
      mat.opacity = base + pulse + (breathingActive ? breathFactor * 0.035 : 0);
    });

    // Tree scale & gentle breeze + breathing response
    if (treeGroupRef.current) {
      const breathScale = breathingActive ? 1 + breathFactor * 0.05 : 1;
      treeGroupRef.current.scale.setScalar(sproutEase * breathScale);
      if (!reducedMotion) {
        treeGroupRef.current.rotation.y =
          pointerTarget.current.x * 0.14 + Math.sin(t * 0.22) * 0.025;
      }
    }

    if (canopyGroupRef.current && !reducedMotion) {
      canopyGroupRef.current.rotation.z =
        Math.sin(t * 0.52) * 0.016 + pointerTarget.current.x * 0.05;
    }

    // Swaying foliage leaves
    if (leavesMeshRef.current && !reducedMotion) {
      for (let i = 0; i < leafCount; i++) {
        const s = leafSeeds[i];
        const sway = Math.sin(t * 1.05 + s.phase) * 0.07;
        dummy.position.set(
          s.x + pointerTarget.current.x * 0.09 + sway * 0.45,
          s.y + Math.cos(t * 0.85 + s.phase) * 0.035,
          s.z
        );
        dummy.rotation.set(s.rotX + sway, s.rotY + sway * 0.6, 0.2);
        dummy.scale.setScalar(
          s.scale * (breathingActive ? 1 + breathFactor * 0.15 : 1)
        );
        dummy.updateMatrix();
        leavesMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      leavesMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Blossoms opening in the later chapters
    if (blossomsMeshRef.current) {
      const bloom = THREE.MathUtils.smoothstep(p, 0.52, 0.9);
      for (let i = 0; i < blossomCount; i++) {
        const b = blossomSeeds[i];
        const pulse = reducedMotion
          ? 1
          : 0.92 + Math.sin(t * 1.4 + b.phase) * 0.1;
        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(0, b.phase + t * 0.15, 0);
        dummy.scale.setScalar(b.scale * bloom * pulse);
        dummy.updateMatrix();
        blossomsMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      blossomsMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Drifting leaves across clearing
    if (driftingMeshRef.current) {
      for (let i = 0; i < driftCount; i++) {
        const d = driftSeeds[i];
        if (reducedMotion) {
          dummy.position.set(d.x, -0.3 + d.yOffset * 0.35, d.z);
          dummy.scale.setScalar(0.075);
        } else {
          const y = 2.6 - ((t * d.speed + d.yOffset) % 4.3);
          const x =
            d.x +
            Math.sin(t * 0.72 + d.phase) * 0.35 +
            pointerTarget.current.x * 0.22;
          dummy.position.set(x, y, d.z);
          dummy.rotation.set(t * 0.55 + d.phase, t * 0.4, d.phase);
          dummy.scale.setScalar(0.075);
        }
        dummy.updateMatrix();
        driftingMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      driftingMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Warm golden fireflies
    if (fireflyMeshRef.current) {
      for (let i = 0; i < fireflyCount; i++) {
        const f = fireflySeeds[i];
        if (reducedMotion) {
          dummy.position.set(f.x, f.y, f.z);
          dummy.scale.setScalar(0.025);
        } else {
          const fx = f.x + Math.sin(t * f.speed + f.phase) * 0.3;
          const fy = f.y + Math.cos(t * f.speed * 0.82 + f.phase) * 0.22;
          const glow =
            0.016 +
            (0.5 + 0.5 * Math.sin(t * 2.0 + f.phase)) *
              (breathingActive ? 0.032 : 0.024);
          dummy.position.set(fx, fy, f.z);
          dummy.scale.setScalar(glow);
        }
        dummy.updateMatrix();
        fireflyMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      fireflyMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Concentric water ripples
    rippleRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      if (reducedMotion) {
        mesh.scale.setScalar(1 + idx * 0.35);
        return;
      }
      const cycle = (t * 0.24 + idx * 0.25) % 1;
      const scale = 0.45 + cycle * 1.65;
      mesh.scale.set(scale, scale, 1);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - cycle) * 0.34;
    });
  });

  return (
    <>
      {/* Atmospheric Dawn-to-Golden-Hour Sky Dome */}
      <mesh>
        <sphereGeometry args={[24, 32, 20]} />
        <shaderMaterial
          ref={skyMatRef}
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
          uniforms={skyUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <ambientLight ref={ambientLightRef} intensity={0.6} color="#EEF3EC" />
      <hemisphereLight
        ref={hemiLightRef}
        args={["#BFD8D6", "#8FAE8B", 0.85]}
      />
      <directionalLight
        ref={sunLightRef}
        position={[4.0, 4.5, 3.5]}
        intensity={1.5}
        color="#D9B56C"
      />
      <pointLight
        ref={rimLightRef}
        position={[1.8, 2.5, -1.6]}
        intensity={1.1}
        color="#D9B56C"
        distance={12}
      />

      <group ref={worldGroupRef}>
        {/* Soft golden-hour light rays */}
        {[
          { pos: [1.3, 2.3, -1.0] as [number, number, number], rot: 0.36, r: 1.35 },
          { pos: [0.3, 2.5, -1.2] as [number, number, number], rot: 0.28, r: 1.05 },
          { pos: [2.0, 2.1, -0.7] as [number, number, number], rot: 0.44, r: 0.9 },
        ].map((ray, idx) => (
          <group
            key={idx}
            position={ray.pos}
            rotation={[0.08, 0, ray.rot]}
          >
            <mesh>
              <coneGeometry args={[ray.r, 5.8, 18, 1, true]} />
              <meshBasicMaterial
                ref={(el) => {
                  rayMatRefs.current[idx] = el;
                }}
                color="#D9B56C"
                transparent
                opacity={0.07}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}

        {/* Mossy forest mound & tranquil water pool */}
        <group position={[0, -1.72, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
            <circleGeometry args={[1.95, 40]} />
            <meshStandardMaterial color="#7B9B77" roughness={0.95} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.25, 0.03, 0.48]}>
            <circleGeometry args={[1.65, 40]} />
            <meshStandardMaterial
              color="#BFD8D6"
              roughness={0.18}
              metalness={0.1}
              transparent
              opacity={0.78}
            />
          </mesh>
          {[0, 1, 2, 3].map((idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                rippleRefs.current[idx] = el;
              }}
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0.25, 0.04, 0.48]}
            >
              <ringGeometry args={[0.38, 0.41, 36]} />
              <meshBasicMaterial
                color="#FAF7F0"
                transparent
                opacity={0.3}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>

        {/* Living Tree (Roots -> Trunk -> Branches -> Leaves & Blossoms) */}
        <group ref={treeGroupRef}>
          <mesh geometry={geometries.trunk}>
            <meshStandardMaterial color="#4A3D31" roughness={0.92} />
          </mesh>
          {geometries.roots.map((geom, i) => (
            <mesh key={`root-${i}`} geometry={geom}>
              <meshStandardMaterial color="#3F352B" roughness={0.94} />
            </mesh>
          ))}
          {geometries.branches.map((geom, i) => (
            <mesh key={`branch-${i}`} geometry={geom}>
              <meshStandardMaterial color="#4D3F33" roughness={0.9} />
            </mesh>
          ))}

          <group ref={canopyGroupRef}>
            <instancedMesh
              ref={leavesMeshRef}
              args={[geometries.leaf, undefined, leafCount]}
            >
              <meshStandardMaterial
                roughness={0.72}
                side={THREE.DoubleSide}
              />
            </instancedMesh>

            <instancedMesh
              ref={blossomsMeshRef}
              args={[undefined, undefined, blossomCount]}
            >
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#FAF4E6"
                emissive="#D9B56C"
                emissiveIntensity={0.45}
                roughness={0.42}
              />
            </instancedMesh>
          </group>
        </group>
      </group>

      {/* Instanced drifting leaves across full scene */}
      <instancedMesh
        ref={driftingMeshRef}
        args={[geometries.leaf, undefined, driftCount]}
      >
        <meshStandardMaterial
          color="#9AB68D"
          side={THREE.DoubleSide}
          roughness={0.78}
        />
      </instancedMesh>

      {/* Instanced fireflies */}
      <instancedMesh
        ref={fireflyMeshRef}
        args={[undefined, undefined, fireflyCount]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#EBD08A" />
      </instancedMesh>
    </>
  );
}
