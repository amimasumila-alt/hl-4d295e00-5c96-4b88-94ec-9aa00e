import { useEffect, useRef, useState } from "react";
import type { NightmareAudio } from "../audio";

type Props = {
  audio: React.MutableRefObject<NightmareAudio | null>;
};

export default function FourthWall({ audio }: Props) {
  const [active, setActive] = useState(false);
  const [typed, setTyped] = useState("");
  const fired = useRef(false);

  // Build a deeply personal line from local signals.
  const buildLine = () => {
    const now = new Date();
    const h = now.getHours();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "your timezone";
    const hhmm = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    let part = "";
    if (h < 5) part = "It is " + hhmm + ". You should not be awake.";
    else if (h < 12) part = "It is " + hhmm + ". You came here before the day even started.";
    else if (h < 18) part = "It is " + hhmm + ". Somewhere in " + tz + ", you chose this over everything else.";
    else part = "It is " + hhmm + ". The dark suits you.";
    return part;
  };

  useEffect(() => {
    const onScroll = () => {
      if (fired.current) return;
      const max = document.body.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (p > 0.42) {
        fired.current = true;
        trigger();
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const trigger = () => {
    audio.current?.toggleMute(true);
    audio.current?.stab();
    document.body.style.overflow = "hidden";
    setActive(true);

    const line = "I KNOW YOU ARE THERE.   " + buildLine();
    let i = 0;
    const type = () => {
      if (i <= line.length) {
        setTyped(line.slice(0, i));
        i++;
        const ch = line[i - 1];
        const delay = ch === "." ? 420 : 38 + Math.random() * 70;
        setTimeout(type, delay);
      } else {
        setTimeout(release, 2600);
      }
    };
    setTimeout(type, 1400);
  };

  const release = () => {
    setActive(false);
    document.body.style.overflow = "";
    audio.current?.toggleMute(false);
  };

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black px-8"
      style={{ zIndex: 90 }}
    >
      <p className="font-mono2 max-w-3xl text-center text-2xl leading-relaxed text-[#c6ff00] md:text-4xl">
        {typed}
        <span className="ml-1 inline-block h-7 w-3 animate-pulse bg-[#c6ff00] align-middle md:h-9" />
      </p>
    </div>
  );
}
