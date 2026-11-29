"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

function subscribeToResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export default function Confetti() {
  const [done, setDone] = useState(false);
  const width = useSyncExternalStore(
    subscribeToResize,
    () => window.innerWidth,
    () => null,
  );
  const height = useSyncExternalStore(
    subscribeToResize,
    () => window.innerHeight,
    () => null,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );

  if (width === null || reducedMotion || done) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setDone(true)}
    />
  );
}
