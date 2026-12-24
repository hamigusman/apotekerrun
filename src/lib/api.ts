import { PLAYON_PACKAGE_ID } from "./constants";
import type {
  AppSettings,
  PlayOnPackage,
  PlayOnRegistrationPayload,
  Registration,
} from "./types";

function getApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_KONFERDA_API_URL || "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export async function fetchPlayOnInfo(): Promise<{
  pkg: PlayOnPackage | null;
  settings: AppSettings | null;
  registrationOpen: boolean;
}> {
  const res = await fetch(`${getApiBase()}/api/packages`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Gagal memuat informasi kuota dari server pusat.");
  }
  const data = await res.json();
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
  const res = await fetch(`${getApiBase()}/api/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Gagal memproses pendaftaran.");
  }
  return data;
}

export async function lookupRegistration(
  query: string
): Promise<{ registration: Registration; settings: AppSettings }> {
  const res = await fetch(
    `${getApiBase()}/api/registrations?q=${encodeURIComponent(query.trim())}`,
    { cache: "no-store" }
  );
  const data = await res.json();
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
  const res = await fetch(`${getApiBase()}/api/registrations/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_pendaftaran, bukti_bayar_url, catatan }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Gagal mengirim bukti pembayaran.");
  }
  return data;
}
