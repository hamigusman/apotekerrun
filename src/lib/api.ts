import { PLAYON_PACKAGE_ID } from "./constants";
import type {
  AppSettings,
  PlayOnPackage,
  PlayOnRegistrationPayload,
  Registration,
} from "./types";

const API_PROXY_BASE = "/api/konferda";

async function safeFetch(
  path: string,
  init?: RequestInit
): Promise<Response> {
  try {
    return await fetch(`${API_PROXY_BASE}${path}`, init);
  } catch {
    throw new Error(
      "Tidak dapat terhubung ke server pendaftaran. Periksa koneksi internet Anda lalu coba lagi."
    );
  }
}

async function parseJsonSafe(res: Response) {
  try {
    return await res.json();
  } catch {
    return {};
  }
}

export async function fetchPlayOnInfo(): Promise<{
  pkg: PlayOnPackage | null;
  settings: AppSettings | null;
  registrationOpen: boolean;
}> {
  const res = await safeFetch("/packages", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Gagal memuat informasi kuota dari server pusat.");
  }
  const data = await parseJsonSafe(res);
  const packages: PlayOnPackage[] = data.packages ?? [];
  const pkg = packages.find((p) => p.id_paket === PLAYON_PACKAGE_ID) ?? null;
  return {
    pkg,
    settings: data.settings ?? null,
    registrationOpen: Boolean(data.registrationOpen ?? true),
  };
}

export async function createPlayOnRegistration(
  payload: PlayOnRegistrationPayload
): Promise<{ registration: Registration; settings: AppSettings }> {
  const res = await safeFetch("/registrations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || "Gagal memproses pendaftaran.");
  }
  return data;
}

export async function lookupRegistration(
  query: string
): Promise<{ registration: Registration; settings: AppSettings }> {
  const res = await safeFetch(
    `/registrations?q=${encodeURIComponent(query.trim())}`,
    { cache: "no-store" }
  );
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || "Data pendaftaran tidak ditemukan.");
  }
  return data;
}

export async function submitPaymentProof(
  id_pendaftaran: string,
  bukti_bayar_url: string,
  catatan?: string
): Promise<{ registration: Registration }> {
  const res = await safeFetch("/registrations/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_pendaftaran, bukti_bayar_url, catatan }),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || "Gagal mengirim bukti pembayaran.");
  }
  return data;
}
