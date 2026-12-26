export type PaymentStatus =
  | "PENDING"
  | "MENUNGGU_VERIFIKASI"
  | "LUNAS"
  | "EXPIRED"
  | "DITOLAK";

export interface PlayOnPackage {
  id_paket: string;
  nama_paket: string;
  kategori: string;
  harga_dasar: number;
  harga_normal?: number;
  kuota: number;
  terisi?: number;
  status: "AKTIF" | "TUTUP";
  deskripsi: string;
}

export interface AppSettings {
  nama_acara: string;
  tanggal_acara: string;
  lokasi_acara: string;
  nama_bank: string;
  no_rekening: string;
  atas_nama: string;
  batas_jam_bayar: number;
  wa_panitia: string;
}

export interface Registration {
  id_pendaftaran: string;
  timestamp: string;
  nama_lengkap: string;
  no_kta: string;
  instansi_daerah: string;
  email: string;
  no_whatsapp: string;
  id_paket: string;
  nama_paket?: string;
  harga_dasar: number;
  kode_unik: number;
  total_bayar: number;
  status_bayar: PaymentStatus;
  batas_bayar: string;
  bukti_bayar_url: string;
  kode_tiket: string;
  tgl_verifikasi: string;
  verifikator: string;
  catatan: string;
  absen_playon?: string;
  playon_jenis_kelamin?: string;
  playon_golongan_darah?: string;
  playon_nama_bib?: string;
  playon_tanggal_lahir?: string;
  playon_jenis_identitas?: string;
  playon_nomor_identitas?: string;
  playon_alamat_lengkap?: string;
  playon_kabupaten_kota?: string;
  playon_provinsi?: string;
  playon_negara?: string;
  playon_kontak_darurat_nama?: string;
  playon_kontak_darurat_hubungan?: string;
  playon_kontak_darurat_hp?: string;
  playon_nama_komunitas?: string;
  playon_riwayat_medis?: string;
  playon_persetujuan?: boolean;
  playon_kategori?: string;
  playon_nama_sekolah?: string;
  playon_nisn?: string;
  playon_no_bib?: string;
  playon_racepack?: string;
  sumber_pendaftaran?: "KONFERDA" | "APOTEKERUN";
}

export interface PlayOnRegistrationPayload {
  id_paket: "PKT-UMUM-PLAYON";
  sumber_pendaftaran: "APOTEKERUN";
  nama_lengkap: string;
  instansi_daerah: string;
  email: string;
  no_whatsapp: string;
  ukuran_jersey: string;
  playon_kategori?: string;
  playon_nama_sekolah?: string;
  playon_nisn?: string;
  playon_nama_bib: string;
  playon_jenis_kelamin: string;
  playon_golongan_darah: string;
  playon_tanggal_lahir: string;
  playon_jenis_identitas: string;
  playon_nomor_identitas: string;
  playon_alamat_lengkap: string;
  playon_kabupaten_kota: string;
  playon_provinsi: string;
  playon_negara: string;
  playon_kontak_darurat_nama: string;
  playon_kontak_darurat_hubungan: string;
  playon_kontak_darurat_hp: string;
  playon_nama_komunitas?: string;
  playon_riwayat_medis?: string;
  playon_persetujuan: boolean;
}
