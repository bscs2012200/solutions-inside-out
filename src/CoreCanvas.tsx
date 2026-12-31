import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type CoreCanvasProps = {
  onProgress: (value: number) => void;
  onReady: () => void;
};

type Point3 = { x: number; y: number; z: number };
type Projected = { x: number; y: number; depth: number; scale: number };

const TAU = Math.PI * 2;

export default function CoreCanvas({ onProgress, onReady }: CoreCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onProgress, onReady });
  const [mode, setMode] = useState("INITIALISING");

  useEffect(() => {
    callbacks.current = { onProgress, onReady };
  }, [onProgress, onReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      setMode("CANVAS UNAVAILABLE");
      callbacks.current.onProgress(100);
      callbacks.current.onReady();
      return;
    }

    let disposed = false;
    let raf = 0;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let ambient = 0;
    let previousTime = performance.now();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = { rotation: 0, explosion: 0 };
    const frames: HTMLImageElement[] = [];
    let sequenceReady = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    let coreVisible = true;
    const story = document.getElementById("core-story");
    const visibilityObserver = new IntersectionObserver((entries) => {
      coreVisible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: "120px" });
    if (story) visibilityObserver.observe(story);

    const loadSequence = async () => {
      callbacks.current.onProgress(4);
      const first = new Image();
      const firstPresent = await new Promise<boolean>((resolve) => {
        const timeout = window.setTimeout(() => resolve(false), 1400);
        first.onload = () => {
          window.clearTimeout(timeout);
          resolve(true);
        };
        first.onerror = () => {
          window.clearTimeout(timeout);
          resolve(false);
        };
        first.src = "/frames/frame_001.webp";
      });

      if (disposed) return;
      if (!firstPresent) {
        callbacks.current.onProgress(100);
        setMode("PROCEDURAL / LIVE");
        callbacks.current.onReady();
        return;
      }

      let loaded = 0;
      const results = await Promise.all(
        Array.from({ length: 60 }, (_, index) => {
          if (index === 0) {
            loaded += 1;
            callbacks.current.onProgress(Math.round((loaded / 60) * 100));
            return Promise.resolve<HTMLImageElement | null>(first);
          }
          const image = new Image();
          return new Promise<HTMLImageElement | null>((resolve) => {
            image.onload = () => {
              loaded += 1;
              callbacks.current.onProgress(Math.round((loaded / 60) * 100));
              resolve(image);
            };
            image.onerror = () => {
              loaded += 1;
              callbacks.current.onProgress(Math.round((loaded / 60) * 100));
              resolve(null);
            };
            image.src = `/frames/frame_${String(index + 1).padStart(3, "0")}.webp`;
          });
        }),
      );

      if (disposed) return;
      if (results.every(Boolean)) {
        frames.push(...(results as HTMLImageElement[]));
        sequenceReady = true;
        setMode("FRAME SEQUENCE / 060");
      } else {
        setMode("PROCEDURAL / LIVE");
      }
      callbacks.current.onProgress(100);
      callbacks.current.onReady();
    };

    loadSequence();

    gsap.set(stage, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 1.12, opacity: 1 });
    const timeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#core-story",
        start: "top top",
        end: "bottom bottom",
        scrub: reduceMotion ? true : 0.6,
        invalidateOnRefresh: true,
      },
    });

    timeline
      .to(stage, { x: 0, scale: 1.12, opacity: 1, duration: 0.18 }, 0)
      .to(scene, { rotation: 65, explosion: 0.06, duration: 0.18 }, 0)
      .to(stage, { x: () => window.innerWidth * 0.22, scale: 0.96, duration: 0.27 }, 0.18)
      .to(scene, { rotation: 162, explosion: 0.72, duration: 0.27 }, 0.18)
      .to(stage, { x: () => -window.innerWidth * 0.22, scale: 0.9, duration: 0.27 }, 0.45)
      .to(scene, { rotation: 259, explosion: 1, duration: 0.27 }, 0.45)
      .to(stage, { x: 0, scale: 0.76, opacity: 0, duration: 0.28 }, 0.72)
      .to(scene, { rotation: 360, explosion: 0.3, duration: 0.28 }, 0.72);

    const polygon = (points: Projected[], fill: string, stroke: string, lineWidth = 1) => {
      if (!points.length) return;
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i].x, points[i].y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const render = (time: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(render);
      const delta = Math.min(40, time - previousTime);
      previousTime = time;
      if (document.hidden || !coreVisible) return;
      if (!reduceMotion) ambient += delta * 0.000055;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const angle = ((scene.rotation * Math.PI) / 180 + ambient) % TAU;
      const explosion = scene.explosion;
      const unit = Math.min(width, height) * (width < 520 ? 0.14 : 0.155);
      const cx = width * 0.5;
      const cy = height * 0.49;

      const project = ({ x, y, z }: Point3): Projected => {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const rx = x * cos - z * sin;
        const rz = x * sin + z * cos;
        const tilt = 0.54;
        const yy = y * Math.cos(tilt) - rz * Math.sin(tilt);
        const depth = y * Math.sin(tilt) + rz * Math.cos(tilt);
        const perspective = 1 / (1 + depth * 0.055);
        return {
          x: cx + rx * unit * perspective,
          y: cy + yy * unit * perspective,
          depth,
          scale: perspective,
        };
      };

      const drawHud = () => {
        const rotation = Math.round(scene.rotation) % 361;
        const exploded = Math.round(explosion * 100);
        ctx.save();
        ctx.font = "500 9px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(226, 180, 178, 0.66)";
        ctx.fillText("SIO / AGENCY CORE", 22, 26);
        ctx.fillStyle = "rgba(246, 130, 81, 0.9)";
        ctx.fillText("360° ROTATION", 22, 45);
        ctx.textAlign = "right";
        ctx.fillStyle = "rgba(226, 184, 178, 0.66)";
        ctx.fillText(`${String(rotation).padStart(3, "0")}° / 360°`, width - 22, 26);
        ctx.fillStyle = "rgba(255, 121, 116, 0.95)";
        ctx.fillText(`EXPLOSION ${String(exploded).padStart(3, "0")}%`, width - 22, 45);
        ctx.textAlign = "left";
        const lineY = height - 30;
        ctx.strokeStyle = "rgba(198, 122, 122, 0.22)";
        ctx.beginPath();
        ctx.moveTo(22, lineY);
        ctx.lineTo(width - 22, lineY);
        ctx.stroke();
        ctx.strokeStyle = "rgba(225, 72, 69, 0.72)";
        ctx.beginPath();
        ctx.moveTo(22, lineY);
        ctx.lineTo(22 + (width - 44) * (scene.rotation / 360), lineY);
        ctx.stroke();
        for (let i = 0; i <= 8; i += 1) {
          const x = 22 + ((width - 44) / 8) * i;
          ctx.fillStyle = "rgba(211, 146, 146, 0.45)";
          ctx.fillRect(x, lineY - 3, 1, 7);
        }
        ctx.restore();
      };

      if (sequenceReady && frames.length === 60) {
        const frameIndex = Math.min(59, Math.max(0, Math.floor((scene.rotation / 360) * 60)));
        const image = frames[frameIndex];
        const ratio = Math.min(width / image.width, height / image.height) * 0.94;
        const drawWidth = image.width * ratio;
        const drawHeight = image.height * ratio;
        ctx.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
        drawHud();
        return;
      }

      // Ambient bloom and architectural light columns.
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * 3.3);
      glow.addColorStop(0, `rgba(42, 107, 255, ${0.14 + explosion * 0.04})`);
      glow.addColorStop(0.42, "rgba(215, 82, 20, 0.06)");
      glow.addColorStop(1, "rgba(13, 7, 4, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      [-0.9, 0, 0.9].forEach((x, index) => {
        const bottom = project({ x, y: 2.1, z: 0 });
        const top = project({ x: x * 0.45, y: -3.3 - explosion, z: 0 });
        const beam = ctx.createLinearGradient(bottom.x, bottom.y, top.x, top.y);
        beam.addColorStop(0, "rgba(255, 110, 53, 0)");
        beam.addColorStop(0.5, index === 1 ? "rgba(217, 108, 54, 0.09)" : "rgba(70, 104, 255, .055)");
        beam.addColorStop(1, "rgba(228, 73, 73, 0)");
        ctx.strokeStyle = beam;
        ctx.lineWidth = index === 1 ? unit * 0.24 : unit * 0.12;
        ctx.beginPath();
        ctx.moveTo(bottom.x, bottom.y);
        ctx.lineTo(top.x, top.y);
        ctx.stroke();
      });
      ctx.restore();

      // Perspective floor grid.
      ctx.save();
      ctx.lineWidth = 0.65;
      for (let i = -5; i <= 5; i += 1) {
        const a = project({ x: i * 0.58, y: 2.25, z: -3.2 });
        const b = project({ x: i * 0.58, y: 2.25, z: 3.2 });
        ctx.strokeStyle = "rgba(180, 85, 85, 0.1)";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        const c = project({ x: -3.2, y: 2.25, z: i * 0.58 });
        const d = project({ x: 3.2, y: 2.25, z: i * 0.58 });
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();
      }
      ctx.restore();

      // Orbiting code rings, with interrupted arc segments.
      const drawRing = (radius: number, y: number, tilt: number, color: string, offset: number) => {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        for (let segment = 0; segment < 12; segment += 1) {
          if (segment % 4 === 3) continue;
          const start = (segment / 12) * TAU + ambient * offset;
          const end = start + TAU / 12 - 0.055;
          ctx.beginPath();
          for (let step = 0; step <= 9; step += 1) {
            const t = start + ((end - start) * step) / 9;
            const p = project({
              x: Math.cos(t) * radius,
              y: y + Math.sin(t) * tilt,
              z: Math.sin(t) * radius,
            });
            if (step === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = segment % 3 === 0 ? 1.3 : 0.65;
          ctx.stroke();
        }
        ctx.restore();
      };

      drawRing(2.32 + explosion * 0.28, 0.05, 0.48, "rgba(255, 75, 75, 0.42)", 3.2);
      drawRing(1.86 + explosion * 0.18, -0.22, -0.32, "rgba(231, 132, 45, 0.38)", -2.4);

      // Small syntax glyphs turn the orbit paths into live code rings.
      const glyphs = ["</>", "{ }", "01", "API", "UX", "++"];
      ctx.save();
      ctx.font = "500 7px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      glyphs.forEach((glyph, index) => {
        const t = (index / glyphs.length) * TAU + ambient * 2.2;
        const p = project({ x: Math.cos(t) * 2.32, y: 0.05 + Math.sin(t) * 0.48, z: Math.sin(t) * 2.32 });
        ctx.fillStyle = index % 2 ? "rgba(237, 100, 93, 0.58)" : "rgba(255, 130, 130, 0.58)";
        ctx.fillText(glyph, p.x, p.y - 7);
      });
      ctx.restore();

      // Five glass layers form the software architecture stack.
      for (let i = 4; i >= 0; i -= 1) {
        const centered = i - 2;
        const y = centered * (0.51 + explosion * 0.66) + 0.28;
        const size = 1.42 - Math.abs(centered) * 0.075 + (i === 2 ? 0.12 : 0);
        const spread = centered * explosion * 0.12;
        const top = y - 0.15;
        const bottom = y + 0.16;
        const corners = [
          { x: -size + spread, z: -size },
          { x: size + spread, z: -size },
          { x: size + spread, z: size },
          { x: -size + spread, z: size },
        ];
        const topPoints = corners.map((p) => project({ ...p, y: top }));
        const bottomPoints = corners.map((p) => project({ ...p, y: bottom }));
        const hue = i % 2 === 0 ? "68, 121, 255" : "34, 215, 194";

        [0, 1, 2, 3]
          .sort((a, b) => {
            const depthA = (topPoints[a].depth + topPoints[(a + 1) % 4].depth) / 2;
            const depthB = (topPoints[b].depth + topPoints[(b + 1) % 4].depth) / 2;
            return depthB - depthA;
          })
          .forEach((face) => {
            const next = (face + 1) % 4;
            polygon(
              [topPoints[face], topPoints[next], bottomPoints[next], bottomPoints[face]],
              `rgba(${hue}, ${face % 2 ? 0.055 : 0.085})`,
              `rgba(${hue}, .30)`,
              0.8,
            );
          });

        const topGradient = ctx.createLinearGradient(topPoints[0].x, topPoints[0].y, topPoints[2].x, topPoints[2].y);
        topGradient.addColorStop(0, `rgba(${hue}, .045)`);
        topGradient.addColorStop(0.5, `rgba(${hue}, .16)`);
        topGradient.addColorStop(1, "rgba(157, 217, 255, .025)");
        ctx.beginPath();
        ctx.moveTo(topPoints[0].x, topPoints[0].y);
        topPoints.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.closePath();
        ctx.fillStyle = topGradient;
        ctx.fill();
        ctx.strokeStyle = `rgba(${hue}, .72)`;
        ctx.lineWidth = i === 2 ? 1.5 : 0.85;
        ctx.stroke();

        // Inset circuit paths on each glass plane.
        for (let path = -1; path <= 1; path += 1) {
          const p1 = project({ x: -size * 0.68 + spread, y: top - 0.006, z: path * size * 0.38 });
          const p2 = project({ x: size * 0.58 + spread, y: top - 0.006, z: path * size * 0.38 });
          ctx.strokeStyle = `rgba(${hue}, .22)`;
          ctx.lineWidth = 0.55;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }

      // Data nodes remain spatially attached to the rotating system.
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 18; i += 1) {
        const t = (i / 18) * TAU + ambient * (i % 2 ? 2.1 : -1.4);
        const radius = 1.85 + (i % 3) * 0.24 + explosion * 0.15;
        const p = project({
          x: Math.cos(t) * radius,
          y: Math.sin(t * 2.0) * 1.05 + ((i % 4) - 1.5) * explosion * 0.3,
          z: Math.sin(t) * radius,
        });
        const nodeRadius = (i % 5 === 0 ? 2.6 : 1.35) * p.scale;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius * 4, 0, TAU);
        ctx.fillStyle = i % 2 ? "rgba(227, 49, 49, 0.04)" : "rgba(255, 139, 77, 0.04)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, TAU);
        ctx.fillStyle = i % 2 ? "rgba(255, 135, 105, 0.9)" : "rgba(255, 137, 137, 0.9)";
        ctx.fill();
      }
      ctx.restore();

      // Central bright core.
      const core = project({ x: 0, y: 0, z: 0 });
      const coreGlow = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, unit * 0.38);
      coreGlow.addColorStop(0, "rgba(255, 216, 205, 0.55)");
      coreGlow.addColorStop(0.12, "rgba(236, 54, 54, 0.24)");
      coreGlow.addColorStop(1, "rgba(34, 108, 255, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(core.x - unit * 0.4, core.y - unit * 0.4, unit * 0.8, unit * 0.8);

      drawHud();
    };

    raf = requestAnimationFrame(render);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(refresh);
      observer.disconnect();
      visibilityObserver.disconnect();
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <div className="core-stage" aria-hidden="true">
      <div className="core-viewport" ref={stageRef}>
        <canvas ref={canvasRef} className="core-canvas" />
        <div className="core-mode"><span />{mode}</div>
      </div>
    </div>
  );
}
