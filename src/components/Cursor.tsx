import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const dot = dotRef.current!;
    const light = lightRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let lx = x;
    let ly = y;
    let px = x;
    let py = y;

    type Drop = { x: number; y: number; vy: number; r: number; life: number };
    const drops: Drop[] = [];

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const speed = Math.hypot(x - px, y - py);
      px = x;
      py = y;
      // spawn blood when moving fast
      if (speed > 6 && Math.random() < 0.6) {
        drops.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vy: 0.2 + Math.random() * 0.6,
          r: 1 + Math.random() * 3,
          life: 1,
        });
      }
    };
    window.addEventListener("mousemove", onMove);

    const onDown = () => {
      for (let i = 0; i < 14; i++) {
        drops.push({
          x,
          y,
          vy: Math.random() * 1.5,
          r: 1 + Math.random() * 4,
          life: 1,
        });
      }
      dot.style.transform += " scale(2.4)";
    };
    window.addEventListener("mousedown", onDown);

    let raf = 0;
    const loop = () => {
      lx += (x - lx) * 0.12;
      ly += (y - ly) * 0.12;
      dot.style.left = x + "px";
      dot.style.top = y + "px";
      light.style.left = lx + "px";
      light.style.top = ly + "px";

      // fade canvas slightly each frame -> smear/decay
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += d.vy;
        d.vy += 0.02;
        d.life -= 0.006;
        if (d.life <= 0) {
          drops.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(138,3,3,${d.life * 0.8})`;
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0"
        style={{ zIndex: 70, mixBlendMode: "screen" }}
      />
      {/* flashlight radial light */}
      <div
        ref={lightRef}
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2"
        style={{
          zIndex: 65,
          width: 460,
          height: 460,
          background:
            "radial-gradient(circle, rgba(198,255,0,0.10) 0%, rgba(198,255,0,0.04) 30%, transparent 65%)",
          mixBlendMode: "screen",
        }}
      />
      {/* hard cursor reticle */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 transition-transform duration-150"
        style={{ zIndex: 80 }}
      >
        <div className="relative h-6 w-6">
          <div className="absolute left-1/2 top-0 h-6 w-px -translate-x-1/2 bg-[#c6ff00]" />
          <div className="absolute top-1/2 left-0 h-px w-6 -translate-y-1/2 bg-[#c6ff00]" />
          <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8a0303]" />
        </div>
      </div>
    </>
  );
}
