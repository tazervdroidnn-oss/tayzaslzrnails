import { useEffect, useRef } from "react";

/**
 * Neve em três profundidades para o topo do site.
 * A neve distante e a do meio caem atrás das fotos; alguns flocos maiores e desfocados
 * passam na frente, como numa lente de cinema. Tudo em <canvas>, pausado quando o topo
 * sai da tela ou a aba fica oculta, e desligado para quem prefere menos movimento.
 */

type Flake = { x: number; y: number; r: number; vy: number; sway: number; freq: number; phase: number; alpha: number; warm: boolean };

const LAYERS = [
  { share: 0.55, r: [0.7, 1.4], vy: [14, 26], sway: [5, 11], alpha: [0.35, 0.6], wind: 0.6 },
  { share: 0.35, r: [1.4, 2.4], vy: [26, 44], sway: [9, 17], alpha: [0.55, 0.85], wind: 1 },
  { share: 0.1, r: [2.8, 4.8], vy: [48, 74], sway: [14, 24], alpha: [0.28, 0.5], wind: 1.4 },
] as const;

/** Soft round flake drawn once and reused, so each frame is just a few image copies. */
function makeSprite(rgb: string) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    glow.addColorStop(0, "rgba(" + rgb + ", 1)");
    glow.addColorStop(0.35, "rgba(" + rgb + ", .85)");
    glow.addColorStop(0.7, "rgba(" + rgb + ", .22)");
    glow.addColorStop(1, "rgba(" + rgb + ", 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);
  }
  return canvas;
}

export default function Snowfall() {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    const host = back?.parentElement;
    if (!back || !front || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const backCtx = back.getContext("2d");
    const frontCtx = front.getContext("2d");
    if (!backCtx || !frontCtx) return;

    const white = makeSprite("255, 250, 242");
    const warm = makeSprite("243, 226, 189");
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    let width = 0;
    let height = 0;
    let layers: Flake[][] = [[], [], []];
    let frame = 0;
    let last = 0;
    let running = false;
    let onScreen = true;

    const reset = (flake: Flake, layer: number, anywhere: boolean) => {
      const spec = LAYERS[layer];
      flake.x = Math.random() * width;
      flake.y = anywhere ? Math.random() * height : -12 - Math.random() * 40;
      flake.r = rand(spec.r[0], spec.r[1]);
      flake.vy = rand(spec.vy[0], spec.vy[1]);
      flake.sway = rand(spec.sway[0], spec.sway[1]);
      flake.freq = rand(0.4, 1.1);
      flake.phase = Math.random() * Math.PI * 2;
      flake.alpha = rand(spec.alpha[0], spec.alpha[1]);
      flake.warm = Math.random() < 0.25;
      return flake;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      for (const [canvas, ctx] of [[back, backCtx], [front, frontCtx]] as const) {
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const total = Math.round(Math.min(150, Math.max(36, (width * height) / 10500)));
      layers = LAYERS.map((spec, layer) =>
        Array.from({ length: Math.max(layer === 2 ? 3 : 8, Math.round(total * spec.share)) }, () => reset({} as Flake, layer, true)));
    };

    const paint = (ctx: CanvasRenderingContext2D, layer: number, dt: number, wind: number) => {
      const push = wind * LAYERS[layer].wind;
      for (const flake of layers[layer]) {
        flake.phase += flake.freq * dt;
        flake.y += flake.vy * dt;
        flake.x += (push + Math.sin(flake.phase) * flake.sway) * dt;
        if (flake.y > height + 12) reset(flake, layer, false);
        if (flake.x > width + 12) flake.x -= width + 24;
        else if (flake.x < -12) flake.x += width + 24;
        const size = flake.r * 2.6;
        ctx.globalAlpha = flake.alpha;
        ctx.drawImage(flake.warm ? warm : white, flake.x - size / 2, flake.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const wind = 8 + Math.sin(now / 5200) * 10;
      backCtx.clearRect(0, 0, width, height);
      paint(backCtx, 0, dt, wind);
      paint(backCtx, 1, dt, wind);
      frontCtx.clearRect(0, 0, width, height);
      paint(frontCtx, 2, dt, wind);
    };

    const start = () => {
      if (running || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    const resizer = "ResizeObserver" in window ? new ResizeObserver(() => resize()) : null;
    resizer?.observe(host);
    if (!resizer) window.addEventListener("resize", resize);
    const watcher = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen) start();
          else stop();
        })
      : null;
    watcher?.observe(host);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizer?.disconnect();
      window.removeEventListener("resize", resize);
      watcher?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="tn-snowfall" aria-hidden="true">
      <canvas ref={backRef} className="tn-snowfall-back" />
      <canvas ref={frontRef} className="tn-snowfall-front" />
    </div>
  );
}
