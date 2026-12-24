"use client";

import { useState } from "react";
import { Search, Loader2, AlertCircle } from "lucide-react";
import { lookupRegistration } from "@/lib/api";
import InvoiceCard from "@/components/InvoiceCard";
import type { AppSettings, Registration } from "@/lib/types";

export default function CekStatusPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    registration: Registration;
    settings: AppSettings;
  } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Masukkan ID Pendaftaran, Email, atau No. WhatsApp.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await lookupRegistration(query);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Data pendaftaran tidak ditemukan."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      <div className="text-center space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700">
          Apotekerun • PlayOn 5K
        </p>
        <h1 className="font-display italic uppercase text-4xl sm:text-5xl font-extrabold tracking-tight text-[#071d16]">
          Cek Status &amp; E-Ticket
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Cari menggunakan ID Pendaftaran (contoh:{" "}
          <code className="px-1.5 py-0.5 rounded bg-slate-200/70 text-[#071d16] font-mono text-xs font-semibold">
            KFD27-0001
          </code>
          ), email, atau nomor WhatsApp yang didaftarkan.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="bg-white rounded-2xl border border-slate-200/90 p-2.5 shadow-sm flex flex-col sm:flex-row gap-2"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ID Pendaftaran / Email / No. WhatsApp"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#071d16] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-7 py-2.5 rounded-xl bg-[#071d16] text-white text-sm font-extrabold uppercase tracking-wide hover:bg-emerald-800 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer transition"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          Cari
        </button>
      </form>

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-center gap-2 text-sm text-rose-700 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {result && (
        <InvoiceCard
          registration={result.registration}
          settings={result.settings}
          onUpdated={(reg) => setResult({ ...result, registration: reg })}
        />
      )}
    </div>
  );
}
