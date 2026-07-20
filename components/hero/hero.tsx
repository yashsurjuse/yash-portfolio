"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";

import { HeroCtas } from "./hero-ctas";
import { FadeIn } from "@/components/ui/motion-primitives";
import Beams from "@/components/ui/beams";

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
      const narrowScreen = window.innerWidth < 640;

      setIsWeak(saveData || slowConnection || lowMemory || (prefersReduced && narrowScreen));
    };

    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isWeak;
}

export function Hero(): ReactNode {
  const [mounted, setMounted] = useState(false);
  const isWeak = useIsWeakDevice();

  useEffect(() => {
    const id = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(id);
  }, []);

  return (
    <section
      className="relative flex w-full items-center justify-center px-6 pt-20 pb-8 sm:px-10 sm:pt-24 sm:pb-10"
      style={{ minHeight: "calc(100vh - 5rem)" }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div
          className="relative h-[82vh] min-h-[500px] max-h-[900px] overflow-hidden rounded-[2rem] border border-white/10 dark"
          style={{
            boxShadow: mounted
              ? "0 0 80px 20px rgba(0, 0, 0, 0.5), 0 0 160px 40px rgba(0, 0, 0, 0.25)"
              : "none",
            opacity: mounted ? 1 : 0,
            transition: "opacity 0.4s ease-in-out",
          }}
        >
          {isWeak ? (
            <div className="absolute inset-0">
              <Image
                src="/hero-shells-black.webp"
                alt=""
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
            </div>
          ) : (
            <div className="absolute inset-0">
              <Beams
                beamWidth={2}
                beamHeight={15}
                beamNumber={12}
                lightColor="#ffffff"
                speed={2}
                noiseIntensity={1.75}
                scale={0.2}
                rotation={0}
              />
            </div>
          )}

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center sm:px-16">
            <FadeIn className="flex flex-col items-center gap-6">
              <h1 className="text-[3rem] font-medium leading-[1.05] tracking-tight text-white sm:text-[4rem] lg:text-[5.5rem]">
                Yash Surjuse
              </h1>

              <p className="max-w-[50ch] text-[22px] leading-[1.4] tracking-tight text-white/65 sm:text-[26px]">
                Fullstack developer and AI engineer focused on making good
                software.
              </p>

              <HeroCtas />
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
