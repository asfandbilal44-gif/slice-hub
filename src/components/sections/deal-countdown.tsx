"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

function nextMidnight(): number {
  const t = new Date();
  t.setHours(23, 59, 59, 999);
  return t.getTime();
}

const pad = (n: number) => n.toString().padStart(2, "0");

export function DealCountdown() {
  const [mounted, setMounted] = useState(false);
  const [target, setTarget] = useState<number>(0);
  const [now, setNow] = useState<number>(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setTarget(nextMidnight());
    setNow(Date.now());
    const id = setInterval(() => {
      const n = Date.now();
      setNow(n);
      setTarget((prev) => (n > prev ? nextMidnight() : prev));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const ms = Math.max(0, target - now);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const label = mounted ? `${pad(h)}:${pad(m)}:${pad(s)}` : "--:--:--";

  return (
    <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-tomato bg-tomato/10 px-2 py-0.5 rounded-full">
      <Timer className="h-3 w-3" />
      Ends in {label}
    </span>
  );
}
