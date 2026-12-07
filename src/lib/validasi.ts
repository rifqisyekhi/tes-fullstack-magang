import type { HasilValidasi } from "./types";
import { tanggalHariIni } from "./format";

// TODO(kandidat): aturannya ada di README bagian 1.
//
// Fungsi ini dipake di form (sebelum submit) dan di API (sebelum disimpan).
// `hariIni` formatnya YYYY-MM-DD, dipake buat ngecek tanggal yang lewat dari hari ini.
//
// Petunjuk:
//   - JENIS_TUNJANGAN dan NOMINAL_MAKSIMUM ada di "./types"
//   - tanggal format YYYY-MM-DD bisa dibandingin langsung sebagai string,
//     misal "2026-12-01" < "2026-12-07" hasilnya true
export function validasiPengajuan(input: unknown, hariIni: string = tanggalHariIni()): HasilValidasi {
  void input;
  void hariIni;
  throw new Error("Belum dikerjain");
}
