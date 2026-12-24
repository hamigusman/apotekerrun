"use client";

import { useRef, useState } from "react";
import { Calendar } from "lucide-react";

interface DateInputDDMMYYYYProps {
  value: string;
  onChange: (isoDate: string) => void;
  className?: string;
}

export function isoToDdmmyyyy(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((iso ?? "").trim());
  if (!m) return "";
  return `${m[3]}/${m[2]}/${m[1]}`;
}

function ddmmyyyyToIso(display: string): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(display.trim());
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  if (
    year < 1900 ||
    year > 2100 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return null;
  }
  const dt = new Date(year, month - 1, day);
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== month - 1 ||
    dt.getDate() !== day
  ) {
    return null;
  }
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDigitsToDdmmyyyy(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export default function DateInputDDMMYYYY({
  value,
  onChange,
  className = "w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 transition",
}: DateInputDDMMYYYYProps) {
  const [draft, setDraft] = useState(() => isoToDdmmyyyy(value));
  const [lastValue, setLastValue] = useState(value);
  const pickerRef = useRef<HTMLInputElement>(null);

  if (value !== lastValue) {
    setLastValue(value);
    const formatted = isoToDdmmyyyy(value);
    if (formatted) {
      setDraft(formatted);
    } else if (!value && ddmmyyyyToIso(draft)) {
      setDraft("");
    }
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatDigitsToDdmmyyyy(e.target.value);
    setDraft(formatted);
    const iso = ddmmyyyyToIso(formatted);
    onChange(iso ?? "");
  };

  const handlePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const iso = e.target.value;
    setDraft(isoToDdmmyyyy(iso));
    setLastValue(iso);
    onChange(iso);
  };

  const openPicker = () => {
    const el = pickerRef.current;
    if (!el) return;
    if (typeof el.showPicker === "function") {
      try {
        el.showPicker();
        return;
      } catch {
        // Fallback below
      }
    }
    el.focus();
    el.click();
  };

  return (
    <div className="relative">
      <input
        type="text"
        inputMode="numeric"
        maxLength={10}
        value={draft}
        onChange={handleTextChange}
        placeholder="dd/mm/yyyy"
        className={className}
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label="Pilih tanggal dari kalender"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-emerald-700 cursor-pointer"
      >
        <Calendar className="w-4 h-4" />
      </button>
      <input
        ref={pickerRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={/^\d{4}-\d{2}-\d{2}$/.test(value) ? value : ""}
        onChange={handlePickerChange}
        className="sr-only"
      />
    </div>
  );
}
