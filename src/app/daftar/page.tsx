"use client";

import { useEffect, useState } from "react";
import { Loader2, ArrowLeft, CheckCircle2, AlertCircle, TicketPercent, Clock } from "lucide-react";
import Link from "next/link";
import DateInputDDMMYYYY from "@/components/DateInputDDMMYYYY";
import JerseySizeChart from "@/components/JerseySizeChart";
import InvoiceCard from "@/components/InvoiceCard";
import CountdownTimer from "@/components/CountdownTimer";
import SearchableSelect from "@/components/SearchableSelect";
import { createPlayOnRegistration, fetchPlayOnInfo } from "@/lib/api";
import {
  ALL_INDONESIA_CITIES,
  INDONESIA_PROVINCES,
  INDONESIA_REGIONS,
} from "@/lib/indonesia-regions";
import {
  formatRupiah,
  isPlayOnRegistrationOpen,
  JERSEY_SIZES,
  PLAYON_BLOOD_TYPES,
  PLAYON_CATEGORIES,
  PLAYON_EARLYBIRD_DISCOUNT,
  PLAYON_EARLYBIRD_PERIOD,
  PLAYON_EARLYBIRD_PRICE,
  PLAYON_EARLYBIRD_QUOTA,
  PLAYON_EMERGENCY_RELATIONS,
  PLAYON_GENDERS,
  PLAYON_IDENTITY_TYPES,
  PLAYON_NORMAL_PRICE,
  PLAYON_PACKAGE_ID,
  PLAYON_REG_OPEN_LABEL,
} from "@/lib/constants";
import type { AppSettings, PlayOnPackage, Registration } from "@/lib/types";

export default function DaftarPage() {
  const [pkg, setPkg] = useState<PlayOnPackage | null>(null);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [created, setCreated] = useState<{
    registration: Registration;
    settings: AppSettings;
  } | null>(null);

  const [namaLengkap, setNamaLengkap] = useState("");
  const [instansiDaerah, setInstansiDaerah] = useState("");
  const [email, setEmail] = useState("");
  const [noWhatsapp, setNoWhatsapp] = useState("");
  const [ukuranJersey, setUkuranJersey] = useState("L");

  const [namaBib, setNamaBib] = useState("");
  const [kategoriPeserta, setKategoriPeserta] = useState("UMUM");
  const [namaSekolah, setNamaSekolah] = useState("");
  const [nisn, setNisn] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState("");
  const [golonganDarah, setGolonganDarah] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [jenisIdentitas, setJenisIdentitas] = useState("KTP");
  const [nomorIdentitas, setNomorIdentitas] = useState("");
  const [alamatLengkap, setAlamatLengkap] = useState("");
  const [kabupatenKota, setKabupatenKota] = useState("");
  const [provinsi, setProvinsi] = useState("Jawa Tengah");
  const [negara, setNegara] = useState("Indonesia");
  const [kontakDaruratNama, setKontakDaruratNama] = useState("");
  const [kontakDaruratHubungan, setKontakDaruratHubungan] = useState("");
  const [kontakDaruratHp, setKontakDaruratHp] = useState("");
  const [namaKomunitas, setNamaKomunitas] = useState("");
  const [riwayatMedis, setRiwayatMedis] = useState("");
  const [persetujuan, setPersetujuan] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [regOpen, setRegOpen] = useState(false);

  const terisi = pkg?.terisi ?? 0;
  const sisaEarlyBird = Math.max(0, PLAYON_EARLYBIRD_QUOTA - terisi);
  const isEarlyBirdActive = sisaEarlyBird > 0;
  const activePrice = isEarlyBirdActive
    ? PLAYON_EARLYBIRD_PRICE
    : PLAYON_NORMAL_PRICE;

  useEffect(() => {
    setRegOpen(isPlayOnRegistrationOpen());
    fetchPlayOnInfo()
      .then((info) => {
        setPkg(info.pkg);
        setSettings(info.settings);
      })
      .catch(() => {});
  }, []);

  const isPelajarComplete =
    kategoriPeserta !== "PELAJAR" ||
    Boolean(namaSekolah.trim() && nisn.trim());

  const isFormComplete = Boolean(
    isPelajarComplete &&
      namaLengkap.trim() &&
      email.trim() &&
      noWhatsapp.trim() &&
      namaBib.trim() &&
      tanggalLahir &&
      jenisKelamin &&
      golonganDarah &&
      jenisIdentitas &&
      nomorIdentitas.trim() &&
      alamatLengkap.trim() &&
      kabupatenKota.trim() &&
      provinsi.trim() &&
      negara.trim() &&
      kontakDaruratNama.trim() &&
      kontakDaruratHubungan.trim() &&
      kontakDaruratHp.trim() &&
      persetujuan
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!namaLengkap.trim() || !email.trim() || !noWhatsapp.trim()) {
      setError("Harap lengkapi Nama Lengkap, Email, dan Nomor WhatsApp.");
      return;
    }
    if (kategoriPeserta === "PELAJAR" && (!namaSekolah.trim() || !nisn.trim())) {
      setError("Untuk kategori Pelajar, Nama Sekolah dan NISN wajib diisi.");
      return;
    }
    if (!namaBib.trim()) {
      setError("Nama BIB wajib diisi.");
      return;
    }
    if (!jenisKelamin || !golonganDarah || !tanggalLahir) {
      setError("Jenis kelamin, golongan darah, dan tanggal lahir wajib diisi.");
      return;
    }
    if (
      !nomorIdentitas.trim() ||
      !alamatLengkap.trim() ||
      !kabupatenKota.trim() ||
      !provinsi.trim() ||
      !negara.trim()
    ) {
      setError(
        "Nomor identitas, alamat lengkap, kabupaten/kota, provinsi, dan negara wajib diisi."
      );
      return;
    }
    if (
      !kontakDaruratNama.trim() ||
      !kontakDaruratHubungan.trim() ||
      !kontakDaruratHp.trim()
    ) {
      setError("Data kontak darurat wajib dilengkapi.");
      return;
    }
    if (!persetujuan) {
      setError("Silakan centang persetujuan pernyataan kesehatan Apoteker Run.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await createPlayOnRegistration({
        id_paket: PLAYON_PACKAGE_ID,
        sumber_pendaftaran: "APOTEKERUN",
        nama_lengkap: namaLengkap.trim(),
        instansi_daerah:
          kategoriPeserta === "PELAJAR"
            ? instansiDaerah.trim() || namaSekolah.trim()
            : instansiDaerah.trim() || kabupatenKota.trim(),
        email: email.trim(),
        no_whatsapp: noWhatsapp.trim(),
        ukuran_jersey: ukuranJersey,
        playon_kategori: kategoriPeserta,
        ...(kategoriPeserta === "PELAJAR"
          ? {
              playon_nama_sekolah: namaSekolah.trim(),
              playon_nisn: nisn.trim(),
            }
          : {}),
        playon_nama_bib: namaBib.trim(),
        playon_jenis_kelamin: jenisKelamin,
        playon_golongan_darah: golonganDarah,
        playon_tanggal_lahir: tanggalLahir,
        playon_jenis_identitas: jenisIdentitas,
        playon_nomor_identitas: nomorIdentitas.trim(),
        playon_alamat_lengkap: alamatLengkap.trim(),
        playon_kabupaten_kota: kabupatenKota.trim(),
        playon_provinsi: provinsi.trim(),
        playon_negara: negara.trim(),
        playon_kontak_darurat_nama: kontakDaruratNama.trim(),
        playon_kontak_darurat_hubungan: kontakDaruratHubungan.trim(),
        playon_kontak_darurat_hp: kontakDaruratHp.trim(),
        playon_nama_komunitas: namaKomunitas.trim(),
        playon_riwayat_medis: riwayatMedis.trim(),
        playon_persetujuan: persetujuan,
      });
      setCreated(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal memproses pendaftaran."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (created) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-900">
            <strong>Pendaftaran berhasil!</strong> Silakan transfer sesuai
            nominal unik di bawah ini lalu upload bukti transfer.
          </div>
        </div>
        <InvoiceCard
          registration={created.registration}
          settings={created.settings}
          onUpdated={(reg) => setCreated({ ...created, registration: reg })}
        />
      </div>
    );
  }

  if (!regOpen) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-6">
        <div className="rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-emerald-950/5 overflow-hidden">
          <div className="h-1.5 bg-lime-400" />
          <div className="p-6 sm:p-10 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-xs font-extrabold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5" />
              Segera Dibuka
            </div>

            <div className="space-y-2">
              <h1 className="font-display italic uppercase text-3xl sm:text-5xl font-extrabold tracking-tight text-[#071d16] leading-tight">
                Pendaftaran Dibuka
                <br />
                <span className="text-emerald-600">{PLAYON_REG_OPEN_LABEL}</span>
              </h1>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Link pendaftaran <strong>Apoteker Run</strong> akan
                otomatis terbuka pada{" "}
                <strong>{PLAYON_REG_OPEN_LABEL} pukul 09.00 WIB</strong>.
              </p>
            </div>

            <CountdownTimer variant="light" onOpen={() => setRegOpen(true)} />

            {isEarlyBirdActive && (
              <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#071d16] via-[#0c3527] to-[#071d16] text-white p-4 sm:p-5 border border-emerald-800/80 shadow-lg shadow-emerald-950/15 text-left">
                <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white" />
                <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        <TicketPercent className="w-3 h-3" />
                        Voucher Early Bird
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-lime-300">
                        {PLAYON_EARLYBIRD_PERIOD}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                      Hemat{" "}
                      <span className="text-orange-400 font-extrabold">
                        {formatRupiah(PLAYON_EARLYBIRD_DISCOUNT)}
                      </span>
                    </p>
                  </div>
                  <div className="sm:text-right sm:border-l sm:border-dashed sm:border-white/20 sm:pl-5 shrink-0">
                    <p className="text-[11px] font-semibold text-emerald-200/70 line-through tabular-nums">
                      {formatRupiah(PLAYON_NORMAL_PRICE)}
                    </p>
                    <p className="font-display italic text-3xl sm:text-4xl font-extrabold text-lime-400 leading-none tabular-nums mt-0.5">
                      {formatRupiah(PLAYON_EARLYBIRD_PRICE)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#071d16] text-white font-extrabold text-xs uppercase tracking-wide hover:bg-emerald-800 transition"
              >
                <ArrowLeft className="w-4 h-4 text-lime-400" />
                Kembali ke Beranda
              </Link>
              <Link
                href="/cek-status"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-300 text-[#071d16] font-bold text-xs hover:border-[#071d16] transition"
              >
                Cek Status / E-Ticket
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#071d16] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
        {pkg && (
          <span className="px-3 py-1 rounded-lg bg-[#071d16] text-lime-400 text-xs font-extrabold tabular-nums">
            {formatRupiah(PLAYON_NORMAL_PRICE)}
          </span>
        )}
      </div>

      {/* Early Bird Notice — hanya tampil selama kuota masih ada */}
      {isEarlyBirdActive && (
        <div className="rounded-xl bg-orange-50 border border-orange-200 px-4 py-3 flex items-center gap-2 text-xs font-bold text-orange-800">
          <TicketPercent className="w-4 h-4 text-orange-600 shrink-0" />
          <span>
            Voucher Early Bird ({PLAYON_EARLYBIRD_PERIOD}): Diskon{" "}
            {formatRupiah(PLAYON_EARLYBIRD_DISCOUNT)} jadi{" "}
            <strong className="text-[#071d16]">
              {formatRupiah(PLAYON_EARLYBIRD_PRICE)}
            </strong>
          </span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="h-1.5 bg-lime-400" />
        <div className="bg-[#071d16] text-white px-6 py-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-track-stripes opacity-40 pointer-events-none" />
          <div className="relative">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime-400">
              Formulir Pendaftaran
            </p>
            <h1 className="font-display italic uppercase text-3xl sm:text-4xl font-extrabold tracking-tight mt-0.5">
              Apoteker Run
            </h1>
            <p className="text-xs text-emerald-100/80 mt-1">
              Data pendaftaran terhubung langsung ke sistem resmi panitia KONFERDA
              IAI Jawa Tengah 2027.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-7">
          {/* 1. Data Utama */}
          <div className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wide text-[#071d16] border-b border-slate-100 pb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#071d16] text-lime-400 font-display italic text-xs font-extrabold flex items-center justify-center">
                01
              </span>
              Data Akun &amp; Kontak
            </h2>

            {/* Kategori Peserta */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Kategori Peserta <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PLAYON_CATEGORIES.map((cat) => {
                  const active = kategoriPeserta === cat.value;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => {
                        setKategoriPeserta(cat.value);
                        if (cat.value === "PELAJAR") {
                          setJenisIdentitas("KARTU PELAJAR");
                        } else if (jenisIdentitas === "KARTU PELAJAR") {
                          setJenisIdentitas("KTP");
                        }
                      }}
                      className={`px-4 py-3 rounded-xl border text-left transition cursor-pointer ${
                        active
                          ? "bg-[#071d16] text-white border-[#071d16]"
                          : "bg-white text-slate-700 border-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      <span
                        className={`block text-xs font-extrabold uppercase tracking-wide ${
                          active ? "text-lime-400" : "text-[#071d16]"
                        }`}
                      >
                        {cat.label}
                      </span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          active ? "text-emerald-100/80" : "text-slate-500"
                        }`}
                      >
                        {cat.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {kategoriPeserta === "PELAJAR" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-4">
                <div>
                  <label className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    Nama Sekolah <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={namaSekolah}
                    onChange={(e) => setNamaSekolah(e.target.value)}
                    placeholder="Contoh: SMA N 1 Banjarnegara"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    NISN <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    required
                    value={nisn}
                    onChange={(e) => setNisn(e.target.value.replace(/\D/g, ""))}
                    placeholder="10 digit NISN"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={namaLengkap}
                  onChange={(e) => setNamaLengkap(e.target.value)}
                  placeholder="Nama sesuai kartu identitas"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Asal Kota / Instansi
                </label>
                <input
                  type="text"
                  value={instansiDaerah}
                  onChange={(e) => setInstansiDaerah(e.target.value)}
                  placeholder="Contoh: Banjarnegara"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  No. WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={noWhatsapp}
                  onChange={(e) => setNoWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* 2. Ukuran Jersey */}
          <div className="space-y-3">
            <h2 className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wide text-[#071d16] border-b border-slate-100 pb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#071d16] text-lime-400 font-display italic text-xs font-extrabold flex items-center justify-center">
                02
              </span>
              Ukuran Jersey
            </h2>
            <div className="flex flex-wrap gap-2">
              {JERSEY_SIZES.map((j) => (
                <button
                  key={j.size}
                  type="button"
                  onClick={() => setUkuranJersey(j.size)}
                  className={`min-w-12 px-4 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    ukuranJersey === j.size
                      ? "bg-[#071d16] text-lime-400 border-[#071d16]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-emerald-500"
                  }`}
                >
                  {j.size}
                </button>
              ))}
            </div>
            <JerseySizeChart
              selectedSize={ukuranJersey}
              onSelectSize={setUkuranJersey}
            />
          </div>

          {/* 3. Data Pelari */}
          <div className="space-y-4">
            <h2 className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-wide text-[#071d16] border-b border-slate-100 pb-2.5">
              <span className="w-6 h-6 rounded-md bg-[#071d16] text-lime-400 font-display italic text-xs font-extrabold flex items-center justify-center">
                03
              </span>
              Data Peserta
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama BIB <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  maxLength={24}
                  required
                  value={namaBib}
                  onChange={(e) => setNamaBib(e.target.value)}
                  placeholder="Nama yang dicetak di nomor dada"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tanggal Lahir <span className="text-rose-500">*</span>
                </label>
                <DateInputDDMMYYYY
                  value={tanggalLahir}
                  onChange={setTanggalLahir}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Jenis Kelamin <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PLAYON_GENDERS.map((g) => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setJenisKelamin(g.value)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        jenisKelamin === g.value
                          ? "bg-[#071d16] text-lime-400 border-[#071d16]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Golongan Darah <span className="text-rose-500">*</span>
                </label>
                <select
                  required
                  value={golonganDarah}
                  onChange={(e) => setGolonganDarah(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="">Pilih Golongan Darah</option>
                  {PLAYON_BLOOD_TYPES.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Kartu Identitas <span className="text-rose-500">*</span>
                </label>
                <select
                  required
                  value={jenisIdentitas}
                  onChange={(e) => setJenisIdentitas(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  {PLAYON_IDENTITY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nomor Identitas <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={nomorIdentitas}
                  onChange={(e) => setNomorIdentitas(e.target.value)}
                  placeholder="Nomor KTP / Kartu Pelajar"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Alamat Lengkap <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={2}
                required
                value={alamatLengkap}
                onChange={(e) => setAlamatLengkap(e.target.value)}
                placeholder="Jalan, RT/RW, Desa/Kelurahan, Kecamatan"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Kabupaten/Kota <span className="text-rose-500">*</span>
                </label>
                <SearchableSelect
                  required
                  value={kabupatenKota}
                  onChange={setKabupatenKota}
                  options={
                    INDONESIA_REGIONS[provinsi] ?? ALL_INDONESIA_CITIES
                  }
                  placeholder="Cari Kab. / Kota..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Provinsi <span className="text-rose-500">*</span>
                </label>
                <SearchableSelect
                  required
                  value={provinsi}
                  onChange={(nextProv) => {
                    setProvinsi(nextProv);
                    const nextCities = INDONESIA_REGIONS[nextProv];
                    if (nextCities && kabupatenKota && !nextCities.includes(kabupatenKota)) {
                      setKabupatenKota("");
                    }
                  }}
                  options={INDONESIA_PROVINCES}
                  placeholder="Cari Provinsi..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Negara <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={negara}
                  onChange={(e) => setNegara(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama Kontak Darurat <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={kontakDaruratNama}
                  onChange={(e) => setKontakDaruratNama(e.target.value)}
                  placeholder="Nama keluarga"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Hubungan <span className="text-rose-500">*</span>
                </label>
                <select
                  required
                  value={kontakDaruratHubungan}
                  onChange={(e) => setKontakDaruratHubungan(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="">Pilih Hubungan</option>
                  {PLAYON_EMERGENCY_RELATIONS.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  No. HP Darurat <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={kontakDaruratHp}
                  onChange={(e) => setKontakDaruratHp(e.target.value)}
                  placeholder="081234567890"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama Komunitas{" "}
                  <span className="text-slate-400 font-normal">(Opsional)</span>
                </label>
                <input
                  type="text"
                  value={namaKomunitas}
                  onChange={(e) => setNamaKomunitas(e.target.value)}
                  placeholder="Kosongkan jika individu"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Riwayat Medis / Alergi{" "}
                  <span className="text-slate-400 font-normal">(Opsional)</span>
                </label>
                <input
                  type="text"
                  value={riwayatMedis}
                  onChange={(e) => setRiwayatMedis(e.target.value)}
                  placeholder="Contoh: Asma, alergi, atau kosongkan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={persetujuan}
                onChange={(e) => setPersetujuan(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                Saya menyatakan dalam kondisi sehat jasmani untuk mengikuti{" "}
                <strong>Apoteker Run</strong> dan menyetujui ketentuan
                keselamatan panitia. <span className="text-rose-500">*</span>
              </span>
            </label>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2 text-xs text-rose-700 font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              {error}
            </div>
          )}

          <div className="space-y-2">
            <button
              type="submit"
              disabled={submitting || pkg?.status === "TUTUP" || !isFormComplete}
              className="w-full py-3.5 rounded-xl bg-[#071d16] text-white font-extrabold text-sm uppercase tracking-wide shadow-sm hover:bg-emerald-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:cursor-not-allowed transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {settings
                ? `Daftar & Dapatkan Invoice (${formatRupiah(activePrice)})`
                : "Daftar & Dapatkan Invoice"}
            </button>
            {!isFormComplete && pkg?.status !== "TUTUP" && (
              <p className="text-center text-xs text-slate-500">
                Lengkapi seluruh kolom bertanda{" "}
                <span className="text-rose-500 font-bold">*</span> dan centang
                persetujuan kesehatan untuk mengaktifkan tombol daftar.
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
