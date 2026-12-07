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
  const [canvasReady, setCanvasReady] = useState(false);
  const [lowQuality] = useState<boolean>(() => detectLowQuality());
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    mq.addEventListener("change", onMotionChange);

    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);

    return () => {
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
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
      className="relative h-full w-full"
      aria-label={`Interactive 3D living tree clearing: ${stageLabel}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          canvasReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <StaticTreeFallback
          breathing={breathingActive}
          stageLabel={stageLabel}
        />
      </div>
      <Canvas
        dpr={lowQuality ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0.2, 5.2], fov: 44, near: 0.1, far: 50 }}
        gl={{ antialias: !lowQuality, alpha: true, powerPreference: "low-power" }}
        onCreated={() => setCanvasReady(true)}
      >
        <LivingTreeScene
          scrollProgress={scrollProgress}
          lowQuality={lowQuality}
          reducedMotion={reducedMotion}
          breathingActive={breathingActive}
          breathFactor={breathFactor}
          isDesktop={isDesktop}
        />
      </Canvas>
    </div>
  );
}
