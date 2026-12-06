"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { LivingTreeScene } from "@/components/three/LivingTreeScene";
import { StaticTreeFallback } from "@/components/three/StaticTreeFallback";

export interface LivingTreeCanvasProps {
  scrollProgress: number;
  breathingActive: boolean;
  breathFactor: number;
  stageLabel: string;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function detectLowQuality(): boolean {
  if (typeof window === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 4;
  return cores <= 4 || window.innerWidth < 768;
}

export function LivingTreeCanvas({
  scrollProgress,
  breathingActive,
  breathFactor,
  stageLabel,
}: LivingTreeCanvasProps) {
  const [webglReady] = useState<boolean>(() => detectWebGL());
  const [lowQuality] = useState<boolean>(() => detectLowQuality());
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  if (!webglReady) {
    return (
      <StaticTreeFallback
        breathing={breathingActive}
        stageLabel={`${stageLabel} (Static view)`}
      />
    );
  }

  return (
    <div
      role="img"
      className="relative h-full w-full overflow-hidden rounded-3xl border border-moss/15 bg-gradient-to-b from-sky/60 via-mist to-sand/75"
      aria-label={`Interactive 3D living tree scene: ${stageLabel}`}
    >
      <Canvas
        dpr={lowQuality ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.25, 4.9], fov: 42, near: 0.1, far: 40 }}
        gl={{ antialias: !lowQuality, alpha: true, powerPreference: "low-power" }}
      >
        <LivingTreeScene
          scrollProgress={scrollProgress}
          lowQuality={lowQuality}
          reducedMotion={reducedMotion}
          breathingActive={breathingActive}
          breathFactor={breathFactor}
        />
      </Canvas>
    </div>
  );
}
