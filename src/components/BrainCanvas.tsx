import { useEffect, useRef } from "react";

const BrainCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 800;
    const H = 880;
    canvas.width = W;
    canvas.height = H;

    const cx = W * 0.5;
    const cy = H * 0.5;
    const RX = 260;
    const RY = 325;

    const brainEdges: Record<string, [number, number]> = {
      '-0.8': [-0.344, 0.239],
      '-0.7': [-0.457, 0.406],
      '-0.6': [-0.543, 0.508],
      '-0.5': [-0.583, 0.563],
      '-0.4': [-0.602, 0.597],
      '-0.3': [-0.675, 0.671],
      '-0.2': [-0.705, 0.713],
      '-0.1': [-0.747, 0.737],
      '0.0': [-0.754, 0.791],
      '0.1': [-0.776, 0.793],
      '0.2': [-0.775, 0.784],
      '0.3': [-0.780, 0.765],
      '0.4': [-0.764, 0.769],
      '0.5': [-0.709, 0.708],
      '0.6': [-0.657, 0.655],
      '0.7': [-0.537, 0.553],
      '0.8': [-0.382, 0.449],
    };

    function getEdge(ny: number): [number, number] | null {
      const keys = Object.keys(brainEdges).map(Number).sort((a, b) => a - b);
      let k0 = keys[0], k1 = keys[keys.length - 1];
      for (let i = 0; i < keys.length - 1; i++) {
        if (ny >= keys[i] && ny <= keys[i + 1]) { k0 = keys[i]; k1 = keys[i + 1]; break; }
      }
      const t = k1 === k0 ? 0 : (ny - k0) / (k1 - k0);
      const e0 = brainEdges[k0.toFixed(1)];
      const e1 = brainEdges[k1.toFixed(1)];
      if (!e0 || !e1) return null;
      return [e0[0] + (e1[0] - e0[0]) * t, e0[1] + (e1[1] - e0[1]) * t];
    }

    function inBrain(x: number, y: number) {
      const ny = (y - cy) / RY;
      if (ny < -0.82 || ny > 0.85) return false;
      const edge = getEdge(Math.max(-0.8, Math.min(0.8, ny)));
      if (!edge) return false;
      const nx = (x - cx) / RX;
      return nx >= edge[0] && nx <= edge[1];
    }

    function getDivX(y: number) {
      const ny = (y - cy) / RY;
      return cx + RX * (0.01 + Math.sin(ny * 2.1) * 0.03);
    }

    const colorStops = [
      { ny: -1.00, r: 226, g: 82, b: 89 },
      { ny: -0.85, r: 235, g: 109, b: 118 },
      { ny: -0.70, r: 238, g: 100, b: 113 },
      { ny: -0.55, r: 226, g: 119, b: 105 },
      { ny: -0.40, r: 211, g: 144, b: 87 },
      { ny: -0.25, r: 211, g: 167, b: 86 },
      { ny: -0.10, r: 190, g: 177, b: 80 },
      { ny: 0.05, r: 136, g: 184, b: 114 },
      { ny: 0.20, r: 73, g: 157, b: 178 },
      { ny: 0.35, r: 69, g: 136, b: 187 },
      { ny: 0.50, r: 79, g: 136, b: 198 },
      { ny: 0.65, r: 103, g: 92, b: 179 },
      { ny: 0.80, r: 126, g: 67, b: 166 },
      { ny: 1.00, r: 120, g: 50, b: 155 },
    ];

    function getColor(x: number, y: number): [number, number, number] | null {
      const divX = getDivX(y);
      if (x <= divX) return null;
      const ny = (y - cy) / RY;
      let s0 = colorStops[0], s1 = colorStops[colorStops.length - 1];
      for (let i = 0; i < colorStops.length - 1; i++) {
        if (ny >= colorStops[i].ny && ny <= colorStops[i + 1].ny) {
          s0 = colorStops[i]; s1 = colorStops[i + 1]; break;
        }
      }
      const f = s1.ny === s0.ny ? 0 : (ny - s0.ny) / (s1.ny - s0.ny);
      return [
        Math.round(s0.r + (s1.r - s0.r) * f),
        Math.round(s0.g + (s1.g - s0.g) * f),
        Math.round(s0.b + (s1.b - s0.b) * f)
      ];
    }

    const MathRandom = Math.random;

    const STEP = 5;
    const particles: any[] = [];
    const mouse = { x: -9999, y: -9999 };

    for (let y = cy - RY * 0.87; y < cy + RY * 0.87; y += STEP) {
      const edge = getEdge(Math.max(-0.8, Math.min(0.8, (y - cy) / RY)));
      if (!edge) continue;
      const xMin = cx + edge[0] * RX;
      const xMax = cx + edge[1] * RX;
      for (let x = xMin; x < xMax; x += STEP) {
        const jx = x + (MathRandom() - 0.5) * STEP * 1.2;
        const jy = y + (MathRandom() - 0.5) * STEP * 1.2;
        if (!inBrain(jx, jy)) continue;
        const col = getColor(jx, jy);
        if (!col && MathRandom() < 0.08) continue;
        particles.push({
          ox: jx, oy: jy, x: jx, y: jy, vx: 0, vy: 0,
          color: col,
          r: 1.5 + MathRandom() * 1.0
        });
      }
    }

    const connections: [number, number][] = [];
    const GS = STEP * 2.8;
    const grid: Record<string, number[]> = {};
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const gk = `${Math.floor(p.ox / GS)},${Math.floor(p.oy / GS)}`;
      if (!grid[gk]) grid[gk] = [];
      grid[gk].push(i);
    }
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const gx = Math.floor(p.ox / GS), gy = Math.floor(p.oy / GS);
      let cnt = 0;
      for (let dx = -1; dx <= 1 && cnt < 3; dx++) {
        for (let dy = -1; dy <= 1 && cnt < 3; dy++) {
          for (const j of (grid[`${gx + dx},${gy + dy}`] || [])) {
            if (j <= i) continue;
            const q = particles[j];
            const d = Math.hypot(p.ox - q.ox, p.oy - q.oy);
            if (d < STEP * 2.8 && MathRandom() < 0.20) {
              connections.push([i, j]);
              cnt++;
            }
          }
        }
      }
    }

    let animationId: number;

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, W, H);

      const REPEL = 100;
      for (const p of particles) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REPEL && dist > 0.5) {
          const f = ((REPEL - dist) / REPEL) * 9;
          p.vx += (dx / dist) * f; p.vy += (dy / dist) * f;
        }
        p.vx += (p.ox - p.x) * 0.07;
        p.vy += (p.oy - p.y) * 0.07;
        p.vx *= 0.78; p.vy *= 0.78;
        p.x += p.vx; p.y += p.vy;
      }

      for (const [i, j] of connections) {
        const a = particles[i], b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const alpha = Math.max(0, 0.55 - d / (STEP * 13));
        if (alpha < 0.015) continue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = 0.6;
        if (!a.color) {
          ctx.strokeStyle = `rgba(50,50,50,${alpha * 1.5})`; // Escurecido
        } else {
          ctx.strokeStyle = `rgba(${a.color[0]},${a.color[1]},${a.color[2]},${alpha})`;
        }
        ctx.stroke();
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (!p.color) {
          ctx.fillStyle = 'rgba(30,30,30,0.92)'; // Escurecido 
        } else {
          ctx.fillStyle = `rgb(${p.color[0]},${p.color[1]},${p.color[2]})`;
        }
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    }

    animate();

    function getPos(e: MouseEvent | Touch) {
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (W / rect.width),
        y: (e.clientY - rect.top) * (H / rect.height)
      };
    }

    const onMouseMove = (e: MouseEvent) => { const p = getPos(e); mouse.x = p.x; mouse.y = p.y; };
    const onMouseLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onTouchMove = (e: TouchEvent) => {
      const p = getPos(e.touches[0]);
      mouse.x = p.x; mouse.y = p.y;
    };
    const onTouchEnd = () => { mouse.x = -9999; mouse.y = -9999; };

    canvas.addEventListener('mousemove', onMouseMove as any);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('touchmove', onTouchMove as any, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener('mousemove', onMouseMove as any);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('touchmove', onTouchMove as any);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
      <canvas
        ref={canvasRef}
        id="c"
        className="block  max-w-none w-auto h-[calc(100vh-92px)] md:w-full md:h-auto md:max-w-[800px] object-contain cursor-crosshair pointer-events-auto"
      />
    </div>
  );
};

export default BrainCanvas;
