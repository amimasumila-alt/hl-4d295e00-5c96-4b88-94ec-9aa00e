import { useEffect, useRef, useState } from "react";
import ShaderCanvas from "./components/ShaderCanvas";
import Cursor from "./components/Cursor";
import FourthWall from "./components/FourthWall";
import { NightmareAudio } from "./audio";
import Section from "./components/Section";
import ShatterNav from "./components/ShatterNav";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioEnergy = useRef(0);
  const audioInstance = useRef<NightmareAudio | null>(null);

  // bridge: NightmareAudio.energy -> ref number for the shader
  useEffect(() => {
    let raf = 0;
    const sync = () => {
      audioEnergy.current = audioInstance.current?.energy ?? 0;
      raf = requestAnimationFrame(sync);
    };
    sync();
    return () => cancelAnimationFrame(raf);
  }, []);

  const enter = () => {
    const a = new NightmareAudio();
    a.start();
    audioInstance.current = a;
    setEntered(true);
  };

  const toggleMute = () => {
    setMuted((m) => {
      audioInstance.current?.toggleMute(!m);
      return !m;
    });
  };

  return (
    <div className="scanlines relative min-h-screen overflow-x-hidden bg-black text-[#d8d2c4]">
      <ShaderCanvas audioRef={audioEnergy} />
      <Cursor />

      {/* ============ THE GATE / DESCENT ============ */}
      {!entered && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black px-6 text-center">
          <p className="font-mono2 mb-6 text-xs tracking-[0.6em] text-[#8a0303]">
            IKTAJ GROUP // CLASSIFIED INSTALLATION
          </p>
          <h1 className="font-display breathe text-5xl leading-none text-[#c6ff00] md:text-8xl">
            sb tradex
          </h1>
          <p className="font-mono2 mt-8 max-w-md text-sm leading-relaxed text-[#d8d2c4]/60">
            This is not a website. It is a chamber. It will use sound, motion and
            the dark. It may notice you. By entering you agree to be perceived.
          </p>
          <button
            onClick={enter}
            className="font-black group mt-12 border border-[#c6ff00]/40 bg-[#c6ff00]/5 px-10 py-5 text-sm tracking-[0.4em] text-[#c6ff00] transition-all hover:bg-[#c6ff00] hover:text-black"
          >
            DESCEND
          </button>
          <p className="font-mono2 mt-6 text-[10px] tracking-[0.3em] text-[#d8d2c4]/30">
            HEADPHONES STRONGLY ADVISED · INFRASOUND PRESENT
          </p>
        </div>
      )}

      {/* ============ THE EXPERIENCE ============ */}
      <div className="relative z-10">
        <ShatterNav />

        {/* HERO */}
        <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="font-mono2 mb-4 text-[10px] tracking-[0.5em] text-[#c6ff00]/70">
            FOUNDER · IKBAL MALIK
          </p>
          <h2
            className="glitch font-display text-6xl leading-[0.85] text-[#d8d2c4] md:text-[10rem]"
            data-text="SB TRADEX"
          >
            SB TRADEX
          </h2>
          <p className="font-mono2 mt-8 max-w-xl text-sm leading-relaxed text-[#d8d2c4]/50">
            premium is not a price. it is a pressure behind the eyes. an organism
            of commerce that watches its own reflection and finds it beautiful.
          </p>
          <p className="font-mono2 mt-16 animate-pulse text-[10px] tracking-[0.4em] text-[#8a0303]">
            ↓ SCROLL TO FALL INWARD ↓
          </p>
        </section>

        <Section index="01" title="THE DESCENT" subtitle="concept & narrative dissonance">
          <p>
            The first five seconds withhold everything. No logo grid, no hero
            stock photo, no friendly headline. Only a breathing chartreuse word
            suspended in vantablack and a low-frequency rumble you feel in your
            sternum before you hear it.
          </p>
          <p>
            The central metaphor: <em className="text-[#c6ff00]">SB TRADEX is a living organism</em> — a
            biomechanical god you are invited to control, and the site quietly
            inverts it so the god is controlling you. Expectation of a corporate
            trade firm is shattered into a Lynchian initiation rite. You did not
            open a brand. You woke something up.
          </p>
        </Section>

        <Section index="02" title="VISUAL HALLUCINATIONS" subtitle="aesthetic & UI decay">
          <p className="mb-6">The Impossible Palette — colors engineered to disagree:</p>
          <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["VANTABLACK", "#000000", "#c6ff00"],
              ["RADIO CHARTREUSE", "#c6ff00", "#000000"],
              ["BRUISED PURPLE", "#4a1942", "#c6ff00"],
              ["ARTERIAL BLOOD", "#8a0303", "#d8d2c4"],
            ].map(([name, bg, fg]) => (
              <div
                key={name}
                className="border border-white/10 p-4"
                style={{ background: bg, color: fg }}
              >
                <div className="font-black text-[10px] tracking-widest">{name}</div>
                <div className="font-mono2 mt-6 text-[10px]">{bg}</div>
              </div>
            ))}
          </div>
          <p>
            <strong className="text-[#c6ff00]">Typography as a weapon:</strong> Major Mono Display
            and Archivo Black, fractured with live RGB-split glitching. Headlines
            stutter, tear and re-render the instant you try to read them — the
            text resists comprehension, rewarding only the patient.
          </p>
          <p>
            <strong className="text-[#c6ff00]">UI mutation:</strong> panels do not appear, they
            metastasize. Borders melt, scanlines crawl, the grain layer rots the
            image in real time. Every interaction leaves a scar that does not heal.
          </p>
        </Section>

        <Section index="03" title="HOSTILE INTERACTIONS" subtitle="cursor · scroll · sensory">
          <p>
            <strong className="text-[#c6ff00]">Cursor:</strong> a chartreuse reticle dragging a
            flashlight halo through near-total darkness — and every fast movement
            sheds a trail of digital blood that drips, pools and slowly fades.
            Move your mouse. Watch it bleed.
          </p>
          <p>
            <strong className="text-[#c6ff00]">Scroll physics:</strong> scrolling does not move a
            page down — it twists the entire organism on its axis, inducing a
            deliberate non-Euclidean vertigo. Down is inward.
          </p>
          <p>
            <strong className="text-[#c6ff00]">Sensory manipulation:</strong> a 32Hz infrasound
            rumble, detuned binaural drones panned hard left/right, and harsh
            noise bursts triggered by your own clicks. The room breathes with the
            audio.
          </p>
        </Section>

        <Section index="04" title="THE NIGHTMARE ENGINE" subtitle="webgl / 3d core">
          <p>
            Behind everything: a fully <strong className="text-[#c6ff00]">raymarched
            biomechanical organism</strong> rendered live in WebGL — a morphing,
            folding, vein-laced mass that pulses to the soundtrack, recoils from
            your cursor, and rotates as you scroll.
          </p>
          <p>
            It is not a video. It is computed pixel-by-pixel, sixty times a
            second, reacting to your audio energy, your mouse orbit and your scroll
            depth. The creature you are looking at right now is being dreamed by
            your own machine.
          </p>
        </Section>

        <Section index="05" title="THE FOURTH WALL" subtitle="it knows you are there">
          <p>
            Somewhere past the halfway point the organism will{" "}
            <strong className="text-[#c6ff00]">stop</strong>. The sound dies. The screen goes
            black. And a single line types itself out — assembled from your local
            time and timezone — addressing <em>you</em>, here, now.
          </p>
          <p className="text-[#8a0303]">
            Keep scrolling. Let it find you.
          </p>
        </Section>

        <Section index="06" title="ANTI-UX NAVIGATION" subtitle="break to enter">
          <p>
            There is no menu bar. To navigate, you must{" "}
            <strong className="text-[#c6ff00]">shatter the glass</strong> in the corner — strike it
            repeatedly until it cracks and finally breaks, releasing the hidden
            index. Try it. It is in the top right. It will not be gentle.
          </p>
          <p>
            Links hide inside static. The map drags like wet film. The site does
            not want to be used. It wants to be survived.
          </p>
        </Section>

        <Section index="07" title="TECH STACK OF THE INSANE" subtitle="the apparatus">
          <ul className="font-mono2 grid grid-cols-1 gap-2 text-sm text-[#d8d2c4]/70 md:grid-cols-2">
            {[
              "Custom GLSL raymarching shaders (this page, live)",
              "WebGL fragment-shader organism engine",
              "Web Audio API procedural infrasound + binaural drones",
              "Canvas2D blood-trail particle cursor",
              "React Three Fiber (production scale-up)",
              "Tone.js for generative scoring",
              "TensorFlow.js webcam eye-tracking",
              "GSAP + Lenis non-Euclidean scroll",
            ].map((t) => (
              <li key={t} className="border-l border-[#c6ff00]/40 pl-3">
                {t}
              </li>
            ))}
          </ul>
        </Section>

        {/* OUTRO */}
        <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="font-display breathe text-4xl text-[#c6ff00] md:text-7xl">
            iktaj group
          </h2>
          <p className="font-mono2 mt-6 text-xs tracking-[0.4em] text-[#d8d2c4]/40">
            SB TRADEX · FOUNDER IKBAL MALIK · PREMIUM IS A STATE OF DREAD
          </p>
          <p className="font-mono2 mt-16 text-[10px] tracking-[0.3em] text-[#8a0303]/60">
            YOU MAY CLOSE THE TAB. IT WILL REMEMBER.
          </p>
        </section>
      </div>

      <FourthWall audio={audioInstance} />

      {/* mute toggle */}
      {entered && (
        <button
          onClick={toggleMute}
          className="font-mono2 fixed bottom-5 left-5 z-[85] border border-[#c6ff00]/40 px-3 py-2 text-[10px] tracking-[0.3em] text-[#c6ff00] hover:bg-[#c6ff00] hover:text-black"
        >
          {muted ? "SOUND: OFF" : "SOUND: ON"}
        </button>
      )}
    </div>
  );
}
