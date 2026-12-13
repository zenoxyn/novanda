import { useEffect, useRef } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

interface Cell {
  bx: number;
  by: number;
  fx: number;
  fy: number;
  energy: number;
}

interface Wave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

export function TerrainCanvas() {
  const { isLight } = useTheme();
  const lightRef = useRef(isLight);
  const reducedRef = useRef(false);

  useEffect(() => {
    lightRef.current = isLight;
    if (typeof window !== 'undefined' && window.__redrawBgTerrain) {
      window.__redrawBgTerrain();
    }
  }, [isLight]);

  useEffect(() => {
    const canvas = document.getElementById(
      'bg-terrain-canvas'
    ) as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );
    const pointerFineQuery = window.matchMedia('(pointer: fine)');
    reducedRef.current = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let spacing = 36;
    let cols = 0;
    let rows = 0;
    let cells: Cell[] = [];

    const mouse = {
      x: width * 0.65,
      y: height * 0.4,
      targetX: width * 0.65,
      targetY: height * 0.4,
      prevX: width * 0.65,
      prevY: height * 0.4,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
    };

    const waves: Wave[] = [];
    let rafId = 0;

    const buildField = () => {
      spacing = width < 640 ? 44 : width < 1024 ? 38 : 34;
      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          cells.push({
            bx: offsetX + c * spacing,
            by: offsetY + r * spacing,
            fx: 0,
            fy: 0,
            energy: 0,
          });
        }
      }
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildField();
    };

    resizeCanvas();

    const triggerRipple = (x: number, y: number) => {
      if (reducedMotionQuery.matches) return;
      waves.push({
        x,
        y,
        radius: 12,
        maxRadius: Math.max(width, height) * 0.48,
        strength: 1,
      });
      if (waves.length > 4) waves.shift();
    };

    window.__triggerBgRipple = triggerRipple;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      triggerRipple(e.clientX, e.clientY);
    };

    const onDocumentLeave = () => {
      mouse.active = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        triggerRipple(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    if (pointerFineQuery.matches) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('pointerleave', onDocumentLeave);
    } else {
      window.addEventListener('touchstart', onTouchStart, { passive: true });
    }

    const sampleWind = (x: number, y: number, t: number) => {
      const nx = x * 0.0024;
      const ny = y * 0.0024;
      const waveA = Math.sin(
        nx * 1.4 - t * 0.9 + Math.cos(ny * 1.1 + t * 0.4)
      );
      const waveB = Math.cos(ny * 1.6 + nx * 0.8 - t * 0.65);
      const angle = -0.45 + (waveA * 0.55 + waveB * 0.35);
      const gust = Math.max(0, (waveA * 0.5 + waveB * 0.5 + 1) * 0.5);
      return { angle, gust };
    };

    const drawFrame = (timeMs: number) => {
      const reduced = reducedRef.current;
      const light = lightRef.current;
      const t = reduced ? 0 : timeMs * 0.00075;
      const scrollY = window.scrollY || 0;
      const parallaxOffset = (scrollY * 0.18) % spacing;

      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;
      mouse.x += (mouse.targetX - mouse.x) * 0.22;
      mouse.y += (mouse.targetY - mouse.y) * 0.22;
      mouse.vx = mouse.x - mouse.prevX;
      mouse.vy = mouse.y - mouse.prevY;
      mouse.speed = Math.hypot(mouse.vx, mouse.vy);

      ctx.clearRect(0, 0, width, height);

      // 1. Volumetric Atmospheric Wash
      const wash1X = width * (0.76 + Math.sin(t * 0.45) * 0.08);
      const wash1Y = height * (0.24 + Math.cos(t * 0.38) * 0.07);
      const wash1 = ctx.createRadialGradient(
        wash1X,
        wash1Y,
        0,
        wash1X,
        wash1Y,
        Math.max(width, height) * 0.56
      );
      if (light) {
        wash1.addColorStop(0, 'rgba(61, 92, 46, 0.075)');
        wash1.addColorStop(0.5, 'rgba(126, 98, 34, 0.035)');
        wash1.addColorStop(1, 'rgba(244, 241, 232, 0)');
      } else {
        wash1.addColorStop(0, 'rgba(146, 173, 116, 0.095)');
        wash1.addColorStop(0.5, 'rgba(66, 86, 56, 0.038)');
        wash1.addColorStop(1, 'rgba(11, 14, 12, 0)');
      }
      ctx.fillStyle = wash1;
      ctx.fillRect(0, 0, width, height);

      const wash2X = width * (0.18 + Math.cos(t * 0.35) * 0.07);
      const wash2Y = height * (0.78 + Math.sin(t * 0.42) * 0.06);
      const wash2 = ctx.createRadialGradient(
        wash2X,
        wash2Y,
        0,
        wash2X,
        wash2Y,
        Math.max(width, height) * 0.52
      );
      if (light) {
        wash2.addColorStop(0, 'rgba(156, 126, 52, 0.065)');
        wash2.addColorStop(0.55, 'rgba(61, 92, 46, 0.025)');
        wash2.addColorStop(1, 'rgba(244, 241, 232, 0)');
      } else {
        wash2.addColorStop(0, 'rgba(214, 198, 144, 0.065)');
        wash2.addColorStop(0.55, 'rgba(146, 173, 116, 0.025)');
        wash2.addColorStop(1, 'rgba(11, 14, 12, 0)');
      }
      ctx.fillStyle = wash2;
      ctx.fillRect(0, 0, width, height);

      // 2. Cursor Atmospheric Glow
      if (mouse.active && pointerFineQuery.matches && !reduced) {
        const lantern = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          320
        );
        if (light) {
          // Light bg is already bright, so the lantern darkens with a warm tint instead of brightening.
          lantern.addColorStop(0, 'rgba(126, 98, 34, 0.22)');
          lantern.addColorStop(0.42, 'rgba(61, 92, 46, 0.11)');
          lantern.addColorStop(1, 'rgba(244, 241, 232, 0)');
        } else {
          lantern.addColorStop(0, 'rgba(214, 198, 144, 0.09)');
          lantern.addColorStop(0.4, 'rgba(146, 173, 116, 0.055)');
          lantern.addColorStop(1, 'rgba(11, 14, 12, 0)');
        }
        ctx.fillStyle = lantern;
        ctx.fillRect(0, 0, width, height);
      }

      for (let w = waves.length - 1; w >= 0; w--) {
        const wv = waves[w];
        wv.radius += 7.2;
        wv.strength *= 0.962;
        if (wv.radius > wv.maxRadius || wv.strength < 0.02) {
          waves.splice(w, 1);
        }
      }

      // 3. Kinetic Savanna Vector Matrix
      const cursorRadius = 215;
      const cursorRadiusSq = cursorRadius * cursorRadius;
      const speedBoost = Math.min(2.2, 0.45 + mouse.speed * 0.09);

      ctx.lineCap = 'round';

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const px = cell.bx;
        const py = cell.by - parallaxOffset;

        cell.fx *= 0.91;
        cell.fy *= 0.91;
        cell.energy *= 0.935;

        if (mouse.active && pointerFineQuery.matches && !reduced) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < cursorRadiusSq) {
            const dist = Math.sqrt(distSq) || 1;
            const falloff = 1 - dist / cursorRadius;
            const smoothF = falloff * falloff;

            cell.fx += (mouse.vx * 0.16 + (dx / dist) * 0.35) * smoothF;
            cell.fy += (mouse.vy * 0.16 + (dy / dist) * 0.35) * smoothF;
            const targetEnergy = Math.min(1, smoothF * speedBoost);
            if (targetEnergy > cell.energy) {
              cell.energy += (targetEnergy - cell.energy) * 0.45;
            }
          }
        }

        for (let w = 0; w < waves.length; w++) {
          const wv = waves[w];
          const wdx = px - wv.x;
          const wdy = py - wv.y;
          const wdist = Math.hypot(wdx, wdy) || 1;
          const band = Math.abs(wdist - wv.radius);
          if (band < 42) {
            const wf = (1 - band / 42) * wv.strength;
            cell.fx += (wdx / wdist) * wf * 3.4;
            cell.fy += (wdy / wdist) * wf * 3.4;
            cell.energy = Math.min(1, Math.max(cell.energy, wf * 0.95));
          }
        }

        const wind = sampleWind(px, py + scrollY * 0.12, t);
        const finalVx = Math.cos(wind.angle) + cell.fx;
        const finalVy = Math.sin(wind.angle) + cell.fy;
        const angle = Math.atan2(finalVy, finalVx);

        const totalEnergy = Math.min(1, cell.energy + wind.gust * 0.24);
        const halfLen = 3.2 + totalEnergy * 8.2;
        const cosA = Math.cos(angle) * halfLen;
        const sinA = Math.sin(angle) * halfLen;

        let strokeStyle: string;
        if (light) {
          if (cell.energy > 0.38) {
            const mix = Math.min(1, (cell.energy - 0.38) / 0.62);
            const r = Math.round(61 + (126 - 61) * mix);
            const g = Math.round(92 + (98 - 92) * mix);
            const b = Math.round(46 + (34 - 46) * mix);
            const a = 0.24 + cell.energy * 0.42;
            strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
          } else {
            const a = 0.1 + totalEnergy * 0.2;
            strokeStyle = `rgba(61, 92, 46, ${a.toFixed(3)})`;
          }
        } else {
          if (cell.energy > 0.38) {
            const mix = Math.min(1, (cell.energy - 0.38) / 0.62);
            const r = Math.round(146 + (235 - 146) * mix);
            const g = Math.round(173 + (222 - 173) * mix);
            const b = Math.round(116 + (168 - 116) * mix);
            const a = 0.28 + cell.energy * 0.48;
            strokeStyle = `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`;
          } else {
            const a = 0.11 + totalEnergy * 0.26;
            strokeStyle = `rgba(146, 173, 116, ${a.toFixed(3)})`;
          }
        }

        ctx.beginPath();
        ctx.moveTo(px - cosA, py - sinA);
        ctx.lineTo(px + cosA, py + sinA);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 0.9 + cell.energy * 0.9;
        ctx.stroke();

        if (cell.energy > 0.55) {
          ctx.fillStyle = light
            ? `rgba(20, 25, 21, ${((cell.energy - 0.55) * 0.85).toFixed(3)})`
            : `rgba(243, 239, 226, ${((cell.energy - 0.55) * 1.15).toFixed(3)})`;
          ctx.fillRect(px + cosA - 0.85, py + sinA - 0.85, 1.7, 1.7);
        }
      }

      // 4. Subtle Edge Vignette
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.25,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      if (light) {
        vignette.addColorStop(0, 'rgba(244, 241, 232, 0)');
        vignette.addColorStop(1, 'rgba(220, 214, 198, 0.42)');
      } else {
        vignette.addColorStop(0, 'rgba(11, 14, 12, 0)');
        vignette.addColorStop(1, 'rgba(11, 14, 12, 0.58)');
      }
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    window.__redrawBgTerrain = () => {
      if (reducedRef.current) {
        drawFrame(0);
      }
    };

    const onResize = () => {
      resizeCanvas();
      if (reducedRef.current) {
        drawFrame(0);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    const onReducedMotionChange = () => {
      reducedRef.current = reducedMotionQuery.matches;
      if (reducedRef.current) {
        if (rafId) cancelAnimationFrame(rafId);
        drawFrame(0);
      } else {
        rafId = requestAnimationFrame(drawFrame);
      }
    };
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('pointerleave', onDocumentLeave);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
      delete window.__redrawBgTerrain;
      delete window.__triggerBgRipple;
    };
  }, []);

  return (
    <canvas
      id="bg-terrain-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
