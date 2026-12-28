export const PLAYON_PACKAGE_ID = "PKT-UMUM-PLAYON" as const;

export const PLAYON_NORMAL_PRICE = 165000;
export const PLAYON_EARLYBIRD_DISCOUNT = 15000;
export const PLAYON_EARLYBIRD_PRICE =
  PLAYON_NORMAL_PRICE - PLAYON_EARLYBIRD_DISCOUNT;
export const PLAYON_EARLYBIRD_QUOTA = 50;
export const PLAYON_EARLYBIRD_PERIOD = "28–30 Desember 2026";

// Pendaftaran resmi dibuka 28 Desember 2026 pukul 09.00 WIB
export const PLAYON_REG_OPEN_AT = "2026-12-28T09:00:00+07:00";
export const PLAYON_REG_OPEN_LABEL = "28 Desember 2026";

export function isPlayOnRegistrationOpen(nowMs = Date.now()): boolean {
  if (
    typeof window !== "undefined" &&
    process.env.NODE_ENV === "development" &&
    new URLSearchParams(window.location.search).get("preview") === "1"
  ) {
    return true;
  }
  const openMs = Date.parse(PLAYON_REG_OPEN_AT);
  if (Number.isNaN(openMs)) return true;
  return nowMs >= openMs;
}

export const PLAYON_BLOOD_TYPES = ["A", "B", "AB", "O", "Tidak Tahu"] as const;

export const PLAYON_CATEGORIES = [
  { value: "UMUM", label: "Umum", desc: "Masyarakat umum & komunitas lari" },
  { value: "PELAJAR", label: "Pelajar", desc: "Pelajar dengan Kartu Pelajar aktif" },
] as const;

export const PLAYON_GENDERS = [
  { value: "L", label: "Laki-laki" },
  { value: "P", label: "Perempuan" },
] as const;

export const PLAYON_IDENTITY_TYPES = [
  "KTP",
  "KARTU PELAJAR",
] as const;

export const PLAYON_EMERGENCY_RELATIONS = [
  "Orang Tua",
  "Suami / Istri",
  "Saudara Kandung",
  "Anak",
  "Kerabat / Keluarga",
  "Teman / Rekan",
  "Lainnya",
] as const;

export const JERSEY_SIZES = [
  { size: "XXS", a: 46, b: 63, c: 66 },
  { size: "XS", a: 47, b: 65, c: 68 },
  { size: "S", a: 49, b: 67, c: 70 },
  { size: "M", a: 52, b: 69, c: 72 },
  { size: "L", a: 54, b: 71, c: 74 },
  { size: "XL", a: 55, b: 73, c: 76 },
  { size: "XXL", a: 57, b: 74, c: 77 },
] as const;

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function isPaymentExpired(
  statusBayar: string,
  batasBayar: string,
  nowMs = Date.now()
): boolean {
  if (statusBayar !== "PENDING" || !batasBayar) return false;
  const exp = Date.parse(batasBayar);
  return !Number.isNaN(exp) && exp < nowMs;
}

export const DEFAULT_KONFERDA_URL =
  "https://konferda-iai-jateng-2027.vercel.app";

export function getKonferdaWebUrl(): string {
  return (
    process.env.NEXT_PUBLIC_KONFERDA_WEB_URL ||
    process.env.NEXT_PUBLIC_KONFERDA_API_URL ||
    DEFAULT_KONFERDA_URL
  ).replace(/\/+$/, "");
}
