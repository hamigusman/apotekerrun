"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X, Check } from "lucide-react";

interface SearchableSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
  required?: boolean;
  emptyText?: string;
}

export default function SearchableSelect({
  value,
  onChange,
  options,
  placeholder = "Cari atau pilih...",
  required = false,
  emptyText = "Tidak ditemukan — tekan Enter untuk pakai ketikan",
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const [isTyping, setIsTyping] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setIsTyping(false);
        setQuery(value);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [value]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !isTyping) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query, isTyping]);

  const handleSelect = (opt: string) => {
    onChange(opt);
    setQuery(opt);
    setIsTyping(false);
    setOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange("");
    setQuery("");
    setIsTyping(false);
    setOpen(true);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          required={required}
          value={open ? query : value}
          onFocus={() => {
            setQuery(value);
            setIsTyping(false);
            setOpen(true);
          }}
          onChange={(e) => {
            const next = e.target.value;
            setQuery(next);
            setIsTyping(true);
            onChange(next);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              setIsTyping(false);
              setQuery(value);
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              if (filtered.length > 0) {
                handleSelect(filtered[0]);
              } else if (query.trim()) {
                handleSelect(query.trim());
              }
            }
          }}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full pl-8 pr-12 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#071d16] focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition"
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Hapus pilihan"
              className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Buka daftar"
            className="p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <ul className="absolute z-30 mt-1.5 w-full max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg shadow-emerald-950/10 py-1 text-sm">
          {filtered.length > 0 ? (
            filtered.slice(0, 80).map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(opt);
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center justify-between gap-2 transition cursor-pointer ${
                      selected
                        ? "bg-lime-100/80 text-[#071d16] font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="truncate">{opt}</span>
                    {selected && (
                      <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    )}
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-3.5 py-2.5 text-xs text-slate-500">
              {emptyText}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
