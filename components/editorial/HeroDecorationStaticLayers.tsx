"use client";

import type { HeroDecorationConfig } from "@/lib/hero-decoration";
import { WeddingStaticDecoration } from "./WeddingStaticDecoration";
import { DiwaliStaticDecoration } from "./DiwaliStaticDecoration";
import { BirthdayStaticDecoration } from "./BirthdayStaticDecoration";
import { DefaultStaticDecoration } from "./DefaultStaticDecoration";

interface GarlandFlowerPoint {
  x: number;
  y: number;
  isMarigold: boolean;
  id: number;
}

interface HeroDecorationStaticLayersProps {
  decoration: HeroDecorationConfig;
  garlandFlowers: GarlandFlowerPoint[];
  compactFlowers: GarlandFlowerPoint[];
}

export function HeroDecorationStaticLayers({
  decoration,
  garlandFlowers,
  compactFlowers,
}: HeroDecorationStaticLayersProps) {
  return (
    <>
      <WeddingStaticDecoration
        decoration={decoration}
        garlandFlowers={garlandFlowers}
        compactFlowers={compactFlowers}
      />
      <DiwaliStaticDecoration decoration={decoration} />
      <BirthdayStaticDecoration decoration={decoration} />
      <DefaultStaticDecoration decoration={decoration} />
    </>
  );
}
