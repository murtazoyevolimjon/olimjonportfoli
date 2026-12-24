"use client";

import React, { useRef, useMemo, useState, Component, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

class SceneErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override componentDidCatch(error: Error) {
    console.warn("HeroScene WebGL error caught gracefully:", error.message);
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

function Stars({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Points>(null!);

  const sphere = useMemo(() => {
    const positions = new Float32Array(5000 * 3);
    /* eslint-disable react-hooks/purity */
    for (let i = 0; i < 5000; i++) {
      const r = 1.5;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    /* eslint-enable react-hooks/purity */
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (animate && ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export const HeroScene = () => {
  // Rendered client-side only (dynamic import with ssr: false), so document is available
  const [hasWebGL] = useState(supportsWebGL);
  const reducedMotion = useReducedMotion();

  const fallback = (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />
    </div>
  );

  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      {hasWebGL ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas frameloop={reducedMotion ? "demand" : "always"} camera={{ position: [0, 0, 1] }} gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}>
            <Stars animate={!reducedMotion} />
          </Canvas>
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
    </div>
  );
};
