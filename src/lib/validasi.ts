import type { HasilValidasi } from "./types";
import { tanggalHariIni } from "./format";

// TODO(kandidat): validasi input pengajuan tunjangan.
//
// Fungsi ini dipakai di DUA tempat: di route API (sisi server) dan di form
// (sisi klien, sebelum submit). Aturan lengkapnya ada di README.md bagian 1.
//
// - `input` bisa berisi apa saja (body JSON dari luar), jadi jangan anggap
//   tipenya sudah benar.
// - Jika valid: kembalikan { ok: true, data } dengan data yang sudah dirapikan.
// - Jika tidak valid: kembalikan { ok: false, errors } berisi SEMUA field yang
//   salah, bukan hanya yang pertama.
// - `hariIni` (YYYY-MM-DD) dipakai untuk mengecek tanggal di masa depan.
export function validasiPengajuan(input: unknown, hariIni: string = tanggalHariIni()): HasilValidasi {
  void input;
  void hariIni;
  throw new Error("Belum diimplementasikan");
}
