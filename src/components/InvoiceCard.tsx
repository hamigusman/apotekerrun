"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  CheckCircle2,
  Clock,
  Copy,
  AlertCircle,
  Upload,
  MessageCircle,
  XCircle,
  Loader2,
  Ticket,
} from "lucide-react";
import { submitPaymentProof } from "@/lib/api";
import { formatRupiah, isPaymentExpired } from "@/lib/constants";
import type { AppSettings, Registration } from "@/lib/types";

function formatDeadlineWib(iso: string): string {
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return iso;
  return (
    new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
    }).format(new Date(ms)) + " WIB"
  );
}

interface InvoiceCardProps {
  registration: Registration;
  settings: AppSettings;
  onUpdated?: (reg: Registration) => void;
}

export default function InvoiceCard({
  registration,
  settings,
  onUpdated,
}: InvoiceCardProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [proofDataUrl, setProofDataUrl] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    if (registration.status_bayar === "LUNAS" && registration.kode_tiket) {
      QRCode.toDataURL(registration.kode_tiket, {
        width: 240,
        margin: 2,
        color: { dark: "#0f172a", light: "#ffffff" },
      })
        .then((url) => {
          if (active) setQrDataUrl(url);
        })
        .catch(() => {});
    }
    return () => {
      active = false;
    };
  }, [registration.status_bayar, registration.kode_tiket]);

  const copy = (text: string, field: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError("Ukuran file maksimal 4 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProofDataUrl(String(reader.result ?? ""));
    };
    reader.readAsDataURL(file);
  };

  const handleUploadProof = async () => {
    if (!proofDataUrl) {
      setError("Pilih foto/screenshot bukti transfer terlebih dahulu.");
      return;
    }
    setSubmitting(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const { registration: updated } = await submitPaymentProof(
        registration.id_pendaftaran,
        proofDataUrl
      );
      setSuccessMsg(
        "Bukti transfer berhasil dikirim! Panitia akan segera memverifikasi pembayaran Anda."
      );
      onUpdated?.(updated);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal mengirim bukti transfer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const statusConfig = {
    PENDING: {
      label: "Menunggu Pembayaran",
      badge: "bg-amber-100 text-amber-800 border-amber-200",
      icon: Clock,
    },
    MENUNGGU_VERIFIKASI: {
      label: "Menunggu Verifikasi",
      badge: "bg-sky-100 text-sky-800 border-sky-200",
      icon: Clock,
    },
    LUNAS: {
      label: "Lunas — Terverifikasi",
      badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
      icon: CheckCircle2,
    },
    EXPIRED: {
      label: "Kedaluwarsa",
      badge: "bg-slate-200 text-slate-700 border-slate-300",
      icon: AlertCircle,
    },
    DITOLAK: {
      label: "Ditolak",
      badge: "bg-rose-100 text-rose-800 border-rose-200",
      icon: XCircle,
    },
  }[registration.status_bayar];

  const StatusIcon = statusConfig.icon;
  const waText = encodeURIComponent(
    `Halo Panitia Apoteker Run, saya ingin konfirmasi pendaftaran:\nID: ${registration.id_pendaftaran}\nNama: ${registration.nama_lengkap}\nTotal: ${formatRupiah(registration.total_bayar)}`
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-lg shadow-emerald-950/5 overflow-hidden">
      {/* Top Lime Bar */}
      <div className="h-1.5 bg-lime-400" />
      {/* Top Bar */}
      <div className="bg-[#071d16] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-lime-400 font-bold">
            Race Pass &amp; Invoice • Apoteker Run
          </p>
          <p className="font-display italic text-2xl sm:text-3xl font-extrabold tracking-wide mt-0.5 tabular-nums">
            {registration.id_pendaftaran}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold self-start sm:self-auto ${statusConfig.badge}`}
        >
          <StatusIcon className="w-3.5 h-3.5" />
          {statusConfig.label}
        </span>
      </div>

      <div className="p-6 space-y-6">
        {/* Participant Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-slate-500">Nama Peserta</p>
            <p className="font-bold text-slate-900">
              {registration.nama_lengkap}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Nama BIB</p>
            <p className="font-bold text-slate-900">
              {registration.playon_nama_bib || "-"}
            </p>
          </div>
          {registration.playon_kategori && (
            <div>
              <p className="text-xs text-slate-500">Kategori</p>
              <p className="font-bold text-slate-900">
                {registration.playon_kategori}
              </p>
            </div>
          )}
          {registration.playon_nama_sekolah && (
            <div>
              <p className="text-xs text-slate-500">Nama Sekolah &amp; NISN</p>
              <p className="font-bold text-slate-900">
                {registration.playon_nama_sekolah}
                {registration.playon_nisn ? ` • ${registration.playon_nisn}` : ""}
              </p>
            </div>
          )}
          <div>
            <p className="text-xs text-slate-500">Email & WhatsApp</p>
            <p className="font-medium text-slate-800">
              {registration.email} • {registration.no_whatsapp}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Catatan / Jersey</p>
            <p className="font-medium text-slate-800">
              {registration.catatan || "-"}
            </p>
          </div>
        </div>

        {/* E-Ticket when LUNAS */}
        {registration.status_bayar === "LUNAS" && (
          <div className="rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50/70 p-5 flex flex-col sm:flex-row items-center gap-5">
            {qrDataUrl && (
              <div className="bg-white p-2 rounded-xl border border-emerald-200 shadow-sm shrink-0">
                <img
                  src={qrDataUrl}
                  alt={`QR Tiket ${registration.kode_tiket}`}
                  className="w-36 h-36"
                />
              </div>
            )}
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-[#071d16] font-extrabold text-sm uppercase tracking-wide">
                <Ticket className="w-4 h-4 text-emerald-600" />
                E-Ticket Resmi Apoteker Run
              </div>
              <p className="text-xs text-emerald-950/80">
                Tunjukkan QR Code ini saat pengambilan racepack &amp; check-in di
                lokasi acara.
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                <span className="px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs font-mono font-bold text-[#071d16]">
                  Kode: {registration.kode_tiket}
                </span>
                {registration.playon_no_bib && (
                  <span className="px-3 py-1 rounded-lg bg-[#071d16] text-lime-400 font-display italic text-base font-extrabold tracking-wide">
                    BIB #{registration.playon_no_bib}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Transfer Instructions for PENDING */}
        {registration.status_bayar === "PENDING" && (() => {
          const expired = isPaymentExpired(
            registration.status_bayar,
            registration.batas_bayar
          );
          return (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4">
            {/* Batas Pembayaran Notice */}
            {(registration.batas_bayar || settings.batas_jam_bayar > 0) && (
              <div
                className={`rounded-xl border px-4 py-3 flex items-start gap-2.5 text-xs ${
                  expired
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : "bg-amber-50 border-amber-200 text-amber-900"
                }`}
              >
                {expired ? (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                ) : (
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                )}
                <div className="leading-relaxed">
                  {expired ? (
                    <>
                      <strong>Batas pembayaran telah berakhir.</strong> Silakan
                      hubungi panitia atau lakukan pendaftaran ulang jika kuota
                      masih tersedia.
                    </>
                  ) : registration.batas_bayar ? (
                    <>
                      Batas pembayaran:{" "}
                      <strong>{formatDeadlineWib(registration.batas_bayar)}</strong>.
                      Segera transfer &amp; upload bukti sebelum batas waktu agar
                      kuota tidak hangus.
                    </>
                  ) : (
                    <>
                      Selesaikan pembayaran &amp; upload bukti dalam{" "}
                      <strong>{settings.batas_jam_bayar} jam</strong> agar kuota
                      tetap terjaga.
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200">
              <div>
                <p className="text-xs text-slate-500">
                  Transfer Tepat Hingga 3 Digit Terakhir
                </p>
                <p className="font-display italic text-3xl sm:text-4xl font-extrabold text-[#071d16] tabular-nums">
                  {formatRupiah(registration.total_bayar)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copy(String(registration.total_bayar), "total")}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-emerald-500 cursor-pointer self-start"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedField === "total" ? "Tersalin!" : "Salin Nominal"}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div>
                <p className="text-xs text-slate-500">{settings.nama_bank}</p>
                <p className="font-mono font-bold text-slate-900 text-base">
                  {settings.no_rekening}
                </p>
                <p className="text-xs text-slate-600">
                  a.n. {settings.atas_nama}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copy(settings.no_rekening, "rek")}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-emerald-500 cursor-pointer self-start"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedField === "rek" ? "Tersalin!" : "Salin Rekening"}
              </button>
            </div>

            {/* Upload Proof */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <label className="block text-xs font-bold text-slate-800">
                Upload Bukti Transfer
              </label>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
                />
                <button
                  type="button"
                  disabled={submitting || !proofDataUrl || expired}
                  onClick={handleUploadProof}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#071d16] text-white text-xs font-extrabold uppercase tracking-wide hover:bg-emerald-800 disabled:opacity-50 cursor-pointer shrink-0 transition"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                  Kirim Bukti
                </button>
              </div>
              {error && (
                <p className="text-xs font-medium text-rose-600">{error}</p>
              )}
              {successMsg && (
                <p className="text-xs font-medium text-emerald-700">
                  {successMsg}
                </p>
              )}
            </div>
          </div>
          );
        })()}

        {/* Waiting verification notice */}
        {registration.status_bayar === "MENUNGGU_VERIFIKASI" && (
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 text-xs text-sky-900">
            Bukti transfer Anda sudah diterima dan sedang dalam antrean
            verifikasi bendahara panitia. Silakan cek kembali halaman ini secara
            berkala.
          </div>
        )}

        {/* Contact WA & Tutup */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Simpan ID <strong>{registration.id_pendaftaran}</strong> untuk cek
            status kapan saja.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-[#071d16] text-xs font-bold hover:border-[#071d16] transition"
            >
              Tutup
            </Link>
            <a
              href={`https://wa.me/${settings.wa_panitia}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Hubungi Panitia
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
