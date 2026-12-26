"use client";

import { useEffect, useState } from "react";
import { PLAYON_REG_OPEN_AT } from "@/lib/constants";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function calcTimeLeft(): TimeLeft {
  const target = Date.parse(PLAYON_REG_OPEN_AT);
  const diff = Math.max(0, target - Date.now());
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, done: false };
}

interface CountdownTimerProps {
  variant?: "dark" | "light";
  onOpen?: () => void;
}

export default function CountdownTimer({
  variant = "dark",
  onOpen,
}: CountdownTimerProps) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => {
      const next = calcTimeLeft();
      setTime(next);
      if (next.done) onOpen?.();
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [onOpen]);

  const boxClass =
    variant === "dark"
      ? "bg-white/10 border border-white/15 text-white"
      : "bg-[#071d16] border border-emerald-900 text-white";

  const labelClass =
    variant === "dark" ? "text-emerald-200/75" : "text-lime-400";

  const pad = (n: number) => String(n).padStart(2, "0");

  const items = [
    { label: "Hari", value: time ? pad(time.days) : "--" },
    { label: "Jam", value: time ? pad(time.hours) : "--" },
    { label: "Menit", value: time ? pad(time.minutes) : "--" },
    { label: "Detik", value: time ? pad(time.seconds) : "--" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className={`rounded-xl px-2 py-2.5 text-center ${boxClass}`}
        >
          <p className="font-display italic text-2xl sm:text-3xl font-extrabold leading-none tabular-nums">
            {item.value}
          </p>
          <p
            className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mt-1 ${labelClass}`}
          >
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
