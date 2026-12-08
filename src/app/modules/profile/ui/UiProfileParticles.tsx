'use client';

import { useProfileParticles } from '../hooks';

export function UiProfileParticles() {
  const ref = useProfileParticles<HTMLCanvasElement>();

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_80%)]"
    />
  );
}
