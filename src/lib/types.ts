// Tipe data bersama untuk backend (route API) dan frontend (komponen).
// Berkas ini SUDAH LENGKAP - tidak perlu diubah.

export const JENIS_TUNJANGAN = ["makan", "transport", "lembur"] as const;
export type JenisTunjangan = (typeof JENIS_TUNJANGAN)[number];

// Batas nominal per satu pengajuan, dalam rupiah.
export const NOMINAL_MAKSIMUM: Record<JenisTunjangan, number> = {
  makan: 1_000_000,
  transport: 2_000_000,
  lembur: 5_000_000,
};

export type StatusPengajuan = "diajukan" | "disetujui" | "ditolak";

export interface Pengajuan {
  id: string;
  nip: string;
  nama: string;
  jenis: JenisTunjangan;
  nominal: number;
  tanggal: string; // YYYY-MM-DD
  keterangan: string;
  status: StatusPengajuan;
  dibuatPada: string; // ISO timestamp
}

// Data yang sudah lolos validasi dan boleh disimpan.
export interface DataPengajuanValid {
  nip: string;
  nama: string;
  jenis: JenisTunjangan;
  nominal: number;
  tanggal: string;
  keterangan: string;
}

// Nama field -> pesan error. Contoh: { nip: "NIP harus 18 digit angka" }
export type ErrorValidasi = Partial<Record<keyof DataPengajuanValid, string>>;

export type HasilValidasi =
  | { ok: true; data: DataPengajuanValid }
  | { ok: false; errors: ErrorValidasi };

export interface FilterPengajuan {
  q?: string;
  jenis?: string;
  page?: number;
  size?: number;
}

export interface HasilCari {
  data: Pengajuan[];
  total: number;
  page: number;
  size: number;
  totalPages: number;
}
