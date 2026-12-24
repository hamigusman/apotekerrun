"use client";

import { Ruler } from "lucide-react";
import { JERSEY_SIZES } from "@/lib/constants";

interface JerseySizeChartProps {
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
}

export default function JerseySizeChart({
  selectedSize,
  onSelectSize,
}: JerseySizeChartProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
      <div className="md:col-span-5 bg-slate-50 rounded-xl border border-slate-200/90 p-4 flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 220 185"
          className="w-full max-w-44 h-auto"
          role="img"
          aria-label="Diagram ukuran jersey A lebar, B panjang depan, C panjang belakang"
        >
          <path
            d="M72 22 L42 36 L22 72 L46 84 L58 62 L58 158 L150 158 L150 62 L162 84 L186 72 L166 36 L136 22 Q104 38 72 22 Z"
            fill="#ffffff"
            stroke="#071d16"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M78 24 Q104 42 130 24"
            fill="none"
            stroke="#071d16"
            strokeWidth="2"
          />
          <path
            d="M58 158 L58 165 L150 165 L150 158"
            fill="#ecfccb"
            stroke="#071d16"
            strokeWidth="2"
          />
          <line
            x1="58"
            y1="78"
            x2="150"
            y2="78"
            stroke="#65a30d"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <circle cx="58" cy="78" r="2.5" fill="#65a30d" />
          <circle cx="150" cy="78" r="2.5" fill="#65a30d" />
          <rect x="81" y="68" width="46" height="16" rx="4" fill="#d9f99d" />
          <text
            x="104"
            y="79"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="#1a2e05"
          >
            A (Lebar)
          </text>
          <line
            x1="126"
            y1="28"
            x2="126"
            y2="158"
            stroke="#059669"
            strokeWidth="2"
          />
          <circle cx="126" cy="28" r="2.5" fill="#059669" />
          <circle cx="126" cy="158" r="2.5" fill="#059669" />
          <text x="132" y="122" fontSize="8.5" fontWeight="700" fill="#065f46">
            B
          </text>
          <line
            x1="196"
            y1="22"
            x2="196"
            y2="165"
            stroke="#071d16"
            strokeWidth="1.5"
          />
          <line
            x1="136"
            y1="22"
            x2="200"
            y2="22"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <line
            x1="150"
            y1="165"
            x2="200"
            y2="165"
            stroke="#94a3b8"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          <text x="203" y="96" fontSize="9" fontWeight="700" fill="#071d16">
            C
          </text>
        </svg>
        <p className="text-[11px] text-slate-500 text-center mt-1">
          *Satuan dalam <strong>cm</strong> • Toleransi ±1 cm
        </p>
      </div>

      <div className="md:col-span-7 overflow-hidden rounded-xl border border-slate-200/90 bg-white">
        <div className="px-4 py-2.5 bg-[#071d16] text-white flex items-center justify-between">
          <span className="font-display italic uppercase text-sm font-extrabold tracking-wide flex items-center gap-1.5">
            <Ruler className="w-3.5 h-3.5 text-lime-400" />
            Size Chart Resmi
          </span>
          {onSelectSize && (
            <span className="text-[10px] font-medium text-emerald-200/80">
              Klik baris untuk pilih
            </span>
          )}
        </div>
        <table className="w-full text-center text-xs tabular-nums">
          <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2.5 px-2 font-bold">Size</th>
              <th className="py-2.5 px-2 font-bold">A (Lebar)</th>
              <th className="py-2.5 px-2 font-bold">B (Depan)</th>
              <th className="py-2.5 px-2 font-bold">C (Belakang)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {JERSEY_SIZES.map((row) => {
              const active = selectedSize === row.size;
              return (
                <tr
                  key={row.size}
                  onClick={() => onSelectSize?.(row.size)}
                  className={`${onSelectSize ? "cursor-pointer" : ""} transition ${
                    active
                      ? "bg-lime-100/80 font-bold text-[#071d16]"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <td className="py-2 px-2">
                    <span
                      className={`inline-block min-w-10 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold ${
                        active
                          ? "bg-[#071d16] text-lime-400"
                          : "bg-slate-100 text-[#071d16]"
                      }`}
                    >
                      {row.size}
                    </span>
                  </td>
                  <td className="py-2 px-2 font-mono">{row.a}</td>
                  <td className="py-2 px-2 font-mono">{row.b}</td>
                  <td className="py-2 px-2 font-mono">{row.c}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
