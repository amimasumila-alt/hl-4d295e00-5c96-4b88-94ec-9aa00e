import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  index: string;
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function Section({ index, title, subtitle, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const [tilt, setTilt] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([e]) => setVis(e.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);

    // vertigo: tilt the panel based on its position in viewport
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const off = (center - window.innerHeight / 2) / window.innerHeight;
      setTilt(off * 6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="flex min-h-screen items-center justify-center px-6 py-24"
    >
      <div
        className="w-full max-w-3xl border border-white/5 bg-black/50 p-8 backdrop-blur-sm md:p-14"
        style={{
          transform: `perspective(1200px) rotateX(${tilt}deg) translateY(${vis ? 0 : 60}px)`,
          opacity: vis ? 1 : 0,
          transition: "opacity 0.8s ease, transform 0.6s ease",
          boxShadow: "0 0 80px rgba(198,255,0,0.04)",
        }}
      >
        <div className="mb-8 flex items-baseline justify-between border-b border-[#8a0303]/40 pb-4">
          <div>
            <h3 className="font-black text-2xl tracking-tight text-[#c6ff00] md:text-4xl">
              {title}
            </h3>
            <p className="font-mono2 mt-1 text-[10px] tracking-[0.4em] text-[#d8d2c4]/40 uppercase">
              {subtitle}
            </p>
          </div>
          <span className="font-display flicker text-3xl text-[#8a0303] md:text-5xl">
            {index}
          </span>
        </div>
        <div className="font-mono2 space-y-5 text-sm leading-relaxed text-[#d8d2c4]/75 md:text-base [&_p]:leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  );
}
