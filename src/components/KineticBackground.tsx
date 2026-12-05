import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  born: number;
}

export function KineticBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    const CELL_SIZE = 55;
    const INFLUENCE_RADIUS = 260;
    const MAX_WARP = 24;
    const DOT_SPACING = 28;
    const LERP_SPEED = 0.08;
    const LINE_BASE = { r: 255, g: 255, b: 255, a: 0.1 };
    const NODE_BASE_RADIUS = 1.6;
    const NODE_ACTIVE_RADIUS = 3.0;

    const theme = {
      bg: '#070B14',
      lineActive: { r: 59, g: 130, b: 246, a: 0.85 },
      nodeActive: { r: 59, g: 130, b: 246, a: 1.0 },
      glow: '59,130,246',
      ripple: '34,211,238',
    };

    const mouse = { x: -9999, y: -9999 };
    let targetMouse = { x: -9999, y: -9999 };
    const ripples: Ripple[] = [];
    let size = { w: window.innerWidth, h: window.innerHeight };
    let rafId: number | null = null;
    let running = false;

    const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;

    const lerpColor = (
      base: { r: number; g: number; b: number; a: number },
      active: { r: number; g: number; b: number; a: number },
      t: number
    ) => {
      const r = Math.round(lerpN(base.r, active.r, t));
      const g = Math.round(lerpN(base.g, active.g, t));
      const b = Math.round(lerpN(base.b, active.b, t));
      const a = lerpN(base.a, active.a, t);
      return `rgba(${r},${g},${b},${a.toFixed(3)})`;
    };

    const getWarpedPoint = (
      gx: number,
      gy: number,
      col: number,
      row: number,
      cols: number,
      rows: number
    ) => {
      const edgeMargin = 1.5;
      const colPin = Math.min(
        col / edgeMargin,
        (cols - 1 - col) / edgeMargin,
        1
      );
      const rowPin = Math.min(
        row / edgeMargin,
        (rows - 1 - row) / edgeMargin,
        1
      );
      const pinFactor = colPin * colPin * rowPin * rowPin;

      const dx = gx - mouse.x;
      const dy = gy - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const proximity = Math.max(0, 1 - dist / INFLUENCE_RADIUS) * pinFactor;

      let rx = 0;
      let ry = 0;
      for (let i = 0; i < ripples.length; i++) {
        const r = ripples[i];
        const rdx = gx - r.x;
        const rdy = gy - r.y;
        const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
        const waveWidth = 55;
        const diff = rdist - r.radius;
        if (Math.abs(diff) < waveWidth) {
          const strength =
            (1 - Math.abs(diff) / waveWidth) * r.opacity * 18 * pinFactor;
          const angle2 = Math.atan2(rdy, rdx);
          const sign = diff < 0 ? -1 : 1;
          rx += Math.cos(angle2) * strength * sign * -1;
          ry += Math.sin(angle2) * strength * sign * -1;
        }
      }

      if (dist < INFLUENCE_RADIUS && dist > 0 && pinFactor > 0) {
        const t = dist / INFLUENCE_RADIUS;
        const eased =
          t < 0.01 ? 0 : (1 - t) * (1 - t) * Math.min(1, dist / 60);
        const warpAmt = eased * MAX_WARP * pinFactor;
        const angle = Math.atan2(dy, dx);
        return {
          pt: {
            x: gx - Math.cos(angle) * warpAmt + rx,
            y: gy - Math.sin(angle) * warpAmt + ry,
          },
          proximity,
        };
      }

      return { pt: { x: gx + rx, y: gy + ry }, proximity };
    };

    const draw = (now: number) => {
      const W = size.w;
      const H = size.h;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      for (let x = DOT_SPACING / 2; x < W; x += DOT_SPACING) {
        for (let y = DOT_SPACING / 2; y < H; y += DOT_SPACING) {
          ctx.beginPath();
          ctx.arc(x, y, 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const age = (now - r.born) / 1000;
        r.radius = Math.max(0, age * 400);
        r.opacity = Math.max(0, 1 - age * 1.2);
        if (r.opacity <= 0) ripples.splice(i, 1);
      }

      const cols = Math.max(2, Math.ceil(W / CELL_SIZE)) + 1;
      const rows = Math.max(2, Math.ceil(H / CELL_SIZE)) + 1;
      const cellW = W / (cols - 1);
      const cellH = H / (rows - 1);

      const pts: { x: number; y: number }[][] = [];
      const prox: number[][] = [];
      for (let row = 0; row < rows; row++) {
        pts[row] = [];
        prox[row] = [];
        for (let col = 0; col < cols; col++) {
          const res = getWarpedPoint(
            col * cellW,
            row * cellH,
            col,
            row,
            cols,
            rows
          );
          pts[row][col] = res.pt;
          prox[row][col] = res.proximity;
        }
      }

      const drawSeg = (
        p1: { x: number; y: number },
        p2: { x: number; y: number },
        pr1: number,
        pr2: number
      ) => {
        const avg = (pr1 + pr2) / 2;
        const t = avg * avg * (3 - 2 * avg);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = lerpColor(LINE_BASE, theme.lineActive, t);
        ctx.lineWidth = lerpN(0.8, 1.4, t);
        ctx.stroke();
      };

      ctx.lineCap = 'butt';
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols - 1; col++) {
          drawSeg(
            pts[row][col],
            pts[row][col + 1],
            prox[row][col],
            prox[row][col + 1]
          );
        }
      }
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows - 1; row++) {
          drawSeg(
            pts[row][col],
            pts[row + 1][col],
            prox[row][col],
            prox[row + 1][col]
          );
        }
      }

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const p = pts[row][col];
          const pr = prox[row][col];
          const t = pr * pr * (3 - 2 * pr);
          const rad = lerpN(NODE_BASE_RADIUS, NODE_ACTIVE_RADIUS, t);

          if (t > 0.3) {
            const glowR = rad + lerpN(0, 6, (t - 0.3) / 0.7);
            const grd = ctx.createRadialGradient(
              p.x,
              p.y,
              rad * 0.5,
              p.x,
              p.y,
              glowR
            );
            grd.addColorStop(
              0,
              `rgba(${theme.glow},${(t * 0.3).toFixed(3)})`
            );
            grd.addColorStop(1, `rgba(${theme.glow},0)`);
            ctx.beginPath();
            ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
            ctx.fillStyle = grd;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = lerpColor(
            { r: 255, g: 255, b: 255, a: 0.18 },
            theme.nodeActive,
            t
          );
          ctx.fill();
        }
      }

      for (let i = 0; i < ripples.length; i++) {
        const rr = ripples[i];
        ctx.beginPath();
        ctx.arc(rr.x, rr.y, Math.max(0, rr.radius), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${theme.ripple},${(rr.opacity * 0.25).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const setSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = { w, h };
    };

    const animate = (now: number) => {
      mouse.x = lerpN(mouse.x, targetMouse.x, LERP_SPEED);
      mouse.y = lerpN(mouse.y, targetMouse.y, LERP_SPEED);
      draw(now);
      if (!running) return;
      rafId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (running || reducedMotion || isTouch) return;
      running = true;
      rafId = requestAnimationFrame(animate);
    };

    const stop = () => {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setSize();
        if (!running) draw(performance.now());
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse = { x: e.clientX, y: e.clientY };
    };

    const handleClick = (e: MouseEvent) => {
      if (!running) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 0,
        opacity: 1,
        born: performance.now(),
      });
    };

    const handleVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    setSize();
    if (reducedMotion || isTouch) {
      draw(performance.now());
    } else {
      start();
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id='kinetic-bg'
      aria-hidden='true'
      className='pointer-events-none fixed inset-0 z-0 block h-screen w-screen'
    />
  );
}
