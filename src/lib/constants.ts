export const PLAYON_PACKAGE_ID = "PKT-UMUM-PLAYON" as const;

export const PLAYON_NORMAL_PRICE = 165000;
export const PLAYON_EARLYBIRD_DISCOUNT = 15000;
export const PLAYON_EARLYBIRD_PRICE =
  PLAYON_NORMAL_PRICE - PLAYON_EARLYBIRD_DISCOUNT;
export const PLAYON_EARLYBIRD_QUOTA = 25;
export const PLAYON_EARLYBIRD_PERIOD = "27–29 Desember 2026";

export const PLAYON_BLOOD_TYPES = ["A", "B", "AB", "O", "Tidak Tahu"] as const;

export const PLAYON_GENDERS = [
  { value: "L", label: "Laki-laki" },
  { value: "P", label: "Perempuan" },
] as const;

export const PLAYON_IDENTITY_TYPES = [
  "KTP",
  "KITAS",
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

export function getKonferdaWebUrl(): string {
  return (
    process.env.NEXT_PUBLIC_KONFERDA_WEB_URL ||
    process.env.NEXT_PUBLIC_KONFERDA_API_URL ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}
