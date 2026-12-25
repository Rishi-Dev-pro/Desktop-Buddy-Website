import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
  depth: number;
};

/**
 * Subtle full-screen snowfall on one canvas.
 *
 * Performance notes:
 * - one requestAnimationFrame loop for every flake,
 * - capped count based on viewport width and a capped device-pixel-ratio,
 * - pauses completely while the tab is hidden,
 * - renders nothing (and allocates no loop) when reduced motion is requested.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = 0;
    let running = false;

    const buildFlakes = () => {
      const count = Math.round(Math.min(120, Math.max(36, width / 15)));
      flakes = Array.from({ length: count }, (_, index) => {
        const depth = 0.35 + ((index * 37) % 65) / 100;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.7 + depth * 2.1,
          speed: 12 + depth * 30,
          drift: 6 + depth * 12,
          phase: Math.random() * Math.PI * 2,
          opacity: 0.3 + depth * 0.48,
          depth,
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildFlakes();
    };

    const draw = (time: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;

      // A slow breathing wind plus an occasional gentle gust.
      const gust = Math.pow(Math.max(0, Math.sin(time * 0.00013) * 0.5 + 0.5), 6);
      const wind = Math.sin(time * 0.00021) * 8 + gust * 26;

      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed * dt;
        flake.x += (flake.drift * 0.45 + wind * flake.depth) * dt;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        const sway = Math.sin(time * 0.0011 + flake.phase) * 6;
        ctx.beginPath();
        ctx.fillStyle = `rgba(226, 240, 255, ${flake.opacity})`;
        ctx.arc(flake.x + sway, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (!document.hidden) start();

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
