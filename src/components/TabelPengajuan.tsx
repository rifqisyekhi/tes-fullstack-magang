"use client";

// TODO(kandidat): tabel daftar pengajuan, aturannya ada di README bagian 4.
//
// Petunjuk:
//   - ambil data pake fetch("/api/pengajuan?q=...") di dalam useEffect
//   - masukin `versi` ke dependency useEffect biar tabelnya ke-refresh
//     setiap ada pengajuan baru
//   - formatTanggal, formatRupiah, samarkanNip udah ada di "@/lib/format"

export function TabelPengajuan({ versi }: { versi: number }) {
  void versi;
  return <p className="text-sm text-slate-500">Tabel belum dibuat.</p>;
}
