"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

function useIsWeakDevice(): boolean {
  const [isWeak, setIsWeak] = useState(false);

  useEffect(() => {
    const check = () => {
      const connection = (navigator as any).connection;
      const saveData = connection?.saveData;
      const slowConnection =
        connection?.effectiveType === "2g" ||
        connection?.effectiveType === "slow-2g";
      const lowMemory = (navigator as any).deviceMemory
        ? (navigator as any).deviceMemory < 4
        : false;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setIsWeak(saveData || slowConnection || lowMemory || prefersReduced);
    };

    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isWeak;
}

export function PageBackdrop(): ReactNode {
  const isWeak = useIsWeakDevice();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      {isWeak ? (
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        />
      ) : (
        <div className="absolute inset-0 opacity-50 md:opacity-100">
          <ShaderFlow brightness={3} iterations={10} flowSpeed={[0, 0.1]} />
        </div>
      )}
    </div>
  );
}
