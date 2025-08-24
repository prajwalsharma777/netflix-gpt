"use client";
import { GlowingEffect } from "./glowing-effect";

export function GlowingEffectDemo() {
  return (
    <div className="relative flex] items-center justify-center px-4">
      {/* Glowing background effect */}
      <GlowingEffect
        spread={40}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />

      {/* Search bar */}
      <div className="relative z-10">
        <input
          type="text"
          placeholder="Search something..."
          className="rounded-lg border border-neutral-700 bg-black/80 px-6 py-4 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>
    </div>
  );
}
