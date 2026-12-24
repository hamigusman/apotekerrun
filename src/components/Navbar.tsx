"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/cek-status", label: "Cek Status" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/images/logo-apotekerun.png"
            alt="Logo Apotekerun IAI"
            className="w-10 h-10 object-contain shrink-0"
          />
          <div className="leading-none">
            <span className="block font-display italic text-xl font-extrabold tracking-tight text-[#071d16]">
              APOTEKER<span className="text-emerald-600">UN</span>
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 mt-0.5">
              PlayOn 5K • Banjarnegara
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  active
                    ? "bg-slate-100 text-[#071d16]"
                    : "text-slate-600 hover:text-[#071d16] hover:bg-slate-100/70"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/daftar"
            className={`ml-1 inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wide transition ${
              pathname === "/daftar"
                ? "bg-lime-400 text-[#071d16]"
                : "bg-[#071d16] text-white hover:bg-emerald-800"
            }`}
          >
            Daftar
            <ArrowUpRight
              className={`w-3.5 h-3.5 ${
                pathname === "/daftar" ? "text-[#071d16]" : "text-lime-400"
              }`}
            />
          </Link>
        </nav>
      </div>
    </header>
  );
}
