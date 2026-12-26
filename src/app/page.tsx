"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  Shirt,
  HeartPulse,
  Timer,
  Flame,
  TicketPercent,
  Clock,
  Hash,
  Droplets,
  Coffee,
  Stethoscope,
  Gift,
  Trophy,
} from "lucide-react";
import { fetchPlayOnInfo } from "@/lib/api";
import {
  formatRupiah,
  isPlayOnRegistrationOpen,
  PLAYON_NORMAL_PRICE,
  PLAYON_EARLYBIRD_DISCOUNT,
  PLAYON_EARLYBIRD_PRICE,
  PLAYON_EARLYBIRD_QUOTA,
  PLAYON_REG_OPEN_LABEL,
} from "@/lib/constants";
import type { PlayOnPackage } from "@/lib/types";
import JerseySizeChart from "@/components/JerseySizeChart";
import CountdownTimer from "@/components/CountdownTimer";

export default function HomePage() {
  const [pkg, setPkg] = useState<PlayOnPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [regOpen, setRegOpen] = useState(false);

  useEffect(() => {
    setRegOpen(isPlayOnRegistrationOpen());
    fetchPlayOnInfo()
      .then((info) => setPkg(info.pkg))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const terisi = pkg?.terisi ?? 0;
  const kuota = pkg?.kuota ?? 0;
  const sisaKuota = pkg ? Math.max(0, kuota - terisi) : null;
  const pctTerisi =
    pkg && kuota > 0 ? Math.min(100, Math.round((terisi / kuota) * 100)) : 0;
  const hargaDisplay = formatRupiah(PLAYON_NORMAL_PRICE);
  const sisaEarlyBird = Math.max(0, PLAYON_EARLYBIRD_QUOTA - terisi);
  const isClosed = pkg?.status === "TUTUP";

  return (
    <div>
      {/* Hero Section — Full Official Banner + Sporty CTA Strip */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
        <div className="absolute inset-0 bg-sport-grid pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-10 sm:pb-16 space-y-8">
          {/* Full Official Banner */}
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-emerald-950/5 overflow-hidden">
            <img
              src="/images/apotekerun-banner.png"
              alt="Apoteker Run 2027 — Run For Health, Care With Heart, 31 Januari 2027"
              className="w-full h-auto block object-contain"
            />
          </div>

          {/* Info & Action Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                {regOpen
                  ? "Pendaftaran Umum Resmi • Apotekerun"
                  : `Pendaftaran Dibuka ${PLAYON_REG_OPEN_LABEL}`}
              </div>

              <h1 className="font-display italic font-extrabold uppercase text-4xl sm:text-5xl tracking-tight leading-[0.98] text-[#071d16]">
                Lari Bareng,{" "}
                <span className="text-emerald-600">Sehat Bareng</span> Apoteker.
              </h1>

              <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
                Ikuti keseruan lari santai{" "}
                <strong className="text-[#071d16]">5 Kilometer</strong> di
                jantung Banjarnegara dalam rangkaian{" "}
                <strong className="text-[#071d16]">
                  KONFERDA IAI Jawa Tengah 2027
                </strong>
                . Terbuka untuk masyarakat umum &amp; komunitas lari.
              </p>

              {/* Event Meta Strip */}
              <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm font-semibold text-[#071d16]">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200/80">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  31 Januari 2027
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200/80">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  Alun-Alun Banjarnegara
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-lime-300/60 border border-lime-400/60 font-bold">
                  <Timer className="w-4 h-4 text-[#071d16]" />
                  Kategori 5K
                </span>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/daftar"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#071d16] text-white font-extrabold text-sm uppercase tracking-wide hover:bg-emerald-800 transition shadow-sm"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4 text-lime-400" />
                </Link>
                <Link
                  href="/cek-status"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-[#071d16] font-bold text-sm hover:border-[#071d16] transition"
                >
                  Cek Status / E-Ticket
                </Link>
              </div>
            </div>

            {/* Right Race Pass Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#071d16] text-white overflow-hidden shadow-xl shadow-emerald-950/15 border border-emerald-900/70">
              {/* Volt lime accent bar */}
              <div className="h-1.5 bg-lime-400" />

              <div className="p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-lime-400" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                      Race Pass • Umum 5K
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                      isClosed
                        ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                        : !regOpen
                          ? "bg-amber-400 text-[#071d16]"
                          : "bg-lime-400 text-[#071d16]"
                    }`}
                  >
                    {isClosed ? "Ditutup" : !regOpen ? "Segera Dibuka" : "Dibuka"}
                  </span>
                </div>

                {!regOpen && (
                  <div className="rounded-xl bg-white/5 border border-lime-400/30 p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-lime-300">
                      <Clock className="w-3.5 h-3.5" />
                      Dibuka {PLAYON_REG_OPEN_LABEL} • 00.00 WIB
                    </div>
                    <CountdownTimer
                      variant="dark"
                      onOpen={() => setRegOpen(true)}
                    />
                  </div>
                )}

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-200/70">
                    Harga Normal
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <p className="font-display italic text-5xl font-extrabold tracking-tight text-white tabular-nums">
                      {hargaDisplay}
                    </p>
                    <span className="text-xs text-emerald-200/70 font-medium">
                      / peserta
                    </span>
                  </div>
                </div>

                {/* Early Bird Voucher Banner */}
                <div className="rounded-xl bg-orange-500/15 border border-orange-400/40 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-orange-300">
                      <TicketPercent className="w-3.5 h-3.5" />
                      Voucher Early Bird • 27–29
                    </span>
                    <span className="px-2 py-0.5 rounded bg-orange-500 text-white text-[10px] font-extrabold uppercase">
                      Diskon {formatRupiah(PLAYON_EARLYBIRD_DISCOUNT)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-display italic text-2xl font-extrabold text-lime-300 tabular-nums">
                      {formatRupiah(PLAYON_EARLYBIRD_PRICE)}
                    </p>
                    <p className="text-[11px] text-orange-100/90 font-medium">
                      {loading
                        ? `${PLAYON_EARLYBIRD_QUOTA} orang pertama`
                        : sisaEarlyBird > 0
                          ? `Sisa ${sisaEarlyBird}/${PLAYON_EARLYBIRD_QUOTA} slot pertama`
                          : "Kuota Early Bird habis"}
                    </p>
                  </div>
                </div>

                {/* Live Quota Meter */}
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2.5">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-200/70">
                        Sisa Kuota Live
                      </p>
                      <p className="font-display italic text-2xl font-extrabold text-white tabular-nums leading-tight mt-0.5">
                        {loading
                          ? "Memuat..."
                          : sisaKuota !== null
                            ? `${sisaKuota} Slot Tersisa`
                            : "Tersedia"}
                      </p>
                    </div>
                    {!loading && pkg && kuota > 0 && (
                      <span className="text-[11px] font-mono text-lime-300 tabular-nums">
                        {terisi}/{kuota}
                      </span>
                    )}
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-lime-400 transition-all duration-500"
                      style={{ width: loading ? "25%" : `${Math.max(4, pctTerisi)}%` }}
                    />
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-emerald-50/90">
                  {[
                    "Jersey Dry-Fit eksklusif (XXS – XXL)",
                    "Nomor BIB resmi & Medali Finisher 5K",
                    "Refreshment, hidrasi & E-Ticket QR",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/daftar"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-lime-400 text-[#071d16] font-extrabold text-sm uppercase tracking-wide hover:bg-lime-300 transition"
                >
                  {regOpen
                    ? "Amankan Slot Sekarang"
                    : `Lihat Jadwal Buka (${PLAYON_REG_OPEN_LABEL})`}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Fasilitas Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <div className="space-y-6">
          <div className="space-y-1.5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              Yang Anda Dapatkan
            </span>
            <h2 className="font-display italic uppercase text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071d16] leading-none">
              Fasilitas Peserta
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                icon: Shirt,
                title: "Jersey",
                desc: "Bahan Dry-Fit ringan, adem & cepat kering. Tersedia ukuran XXS hingga XXL.",
              },
              {
                num: "02",
                icon: Hash,
                title: "BIB",
                desc: "Nomor dada anti air.",
              },
              {
                num: "03",
                icon: Award,
                title: "Medali Finisher",
                desc: "Berbahan logam campuran.",
              },
              {
                num: "04",
                icon: Droplets,
                title: "WS (Water Station)",
                desc: "Terdapat 1 titik water station di rute.",
              },
              {
                num: "05",
                icon: Coffee,
                title: "Refreshment",
                desc: "Terdapat 1 titik refreshment setelah finish.",
              },
              {
                num: "06",
                icon: HeartPulse,
                title: "Medic",
                desc: "Tim medis siaga di rute dan area finish.",
              },
              {
                num: "07",
                icon: Gift,
                title: "Doorprize",
                desc: "Kesempatan memenangkan doorprize menarik bagi peserta.",
              },
              {
                num: "08",
                icon: Stethoscope,
                title: "Cek Kesehatan",
                desc: "Layanan cek kesehatan bagi peserta di area acara.",
              },
              {
                num: "09",
                icon: Trophy,
                title: "Podium",
                desc: "Terdapat podium Male/Female untuk kategori Umum dan Pelajar.",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 hover:border-emerald-500/60 transition"
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#071d16] text-lime-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display italic font-extrabold text-2xl text-slate-200 group-hover:text-emerald-200 transition tabular-nums">
                      {feat.num}
                    </span>
                  </div>
                  <h3 className="font-display uppercase text-xl font-extrabold tracking-tight text-[#071d16]">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Size Chart */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              Fasilitas &amp; Racepack
            </span>
            <h2 className="font-display italic uppercase text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071d16] leading-none">
              Size Chart Jersey Apotekerun
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pastikan ukuran jersey sesuai sebelum mengisi formulir
              pendaftaran. Satuan dalam sentimeter (cm) dengan toleransi ±1 cm.
            </p>
          </div>
          <JerseySizeChart />
        </div>
      </section>
    </div>
  );
}
