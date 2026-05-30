import { useState } from "react";

const LINKS = [
  "THE DESCENT",
  "HALLUCINATIONS",
  "HOSTILE INPUT",
  "NIGHTMARE ENGINE",
  "FOURTH WALL",
  "ANTI-UX",
  "THE APPARATUS",
];

export default function ShatterNav() {
  const [hits, setHits] = useState(0);
  const [broken, setBroken] = useState(false);
  const [shake, setShake] = useState(false);

  const strike = () => {
    const n = hits + 1;
    setHits(n);
    setShake(true);
    setTimeout(() => setShake(false), 120);
    if (n >= 3) setBroken(true);
  };

  // crack overlay grows with hits
  const cracks = (
    <svg className="pointer-events-none absolute inset-0 h-full w-full">
      {hits >= 1 && (
        <polyline
          points="50,8 40,30 55,48 35,64"
          fill="none"
          stroke="#c6ff00"
          strokeWidth="1"
          opacity="0.8"
        />
      )}
      {hits >= 2 && (
        <polyline
          points="10,20 35,35 22,55 48,70 30,90"
          fill="none"
          stroke="#d8d2c4"
          strokeWidth="0.8"
          opacity="0.7"
        />
      )}
      {hits >= 2 && (
        <polyline
          points="60,12 50,40 70,52 60,80"
          fill="none"
          stroke="#8a0303"
          strokeWidth="0.8"
          opacity="0.7"
        />
      )}
    </svg>
  );

  return (
    <div className="fixed right-5 top-5 z-[88]">
      {!broken ? (
        <button
          onClick={strike}
          className="relative h-20 w-44 overflow-hidden border border-[#c6ff00]/30 bg-white/5 backdrop-blur-md"
          style={{
            transform: shake ? "translate(2px,-1px)" : "none",
            boxShadow: "inset 0 0 30px rgba(255,255,255,0.06)",
          }}
        >
          {cracks}
          <span className="font-mono2 absolute inset-0 flex items-center justify-center text-[9px] tracking-[0.3em] text-[#d8d2c4]/70">
            {hits === 0
              ? "BREAK GLASS // INDEX"
              : hits === 1
                ? "AGAIN."
                : "ONE MORE."}
          </span>
        </button>
      ) : (
        <nav className="w-52 border border-[#8a0303]/50 bg-black/80 p-4 backdrop-blur-md">
          <p className="font-black mb-3 text-[10px] tracking-[0.3em] text-[#c6ff00]">
            ░ INDEX ░ SHATTERED
          </p>
          <ul className="font-mono2 space-y-2">
            {LINKS.map((l, i) => (
              <li key={l}>
                <button
                  onClick={() => {
                    const target = document.querySelectorAll("section")[i + 2];
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block w-full text-left text-[11px] tracking-widest text-[#d8d2c4]/70 hover:text-[#c6ff00]"
                >
                  ↳ {l}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
