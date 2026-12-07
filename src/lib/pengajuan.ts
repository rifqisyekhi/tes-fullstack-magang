// Sudah jadi, gak usah diubah.

import type { FilterPengajuan, HasilCari, Pengajuan } from "./types";

function bulatPositif(nilai: number | undefined, bawaan: number): number {
  return nilai !== undefined && Number.isInteger(nilai) && nilai >= 1 ? nilai : bawaan;
}

export function cariPengajuan(semua: Pengajuan[], filter: FilterPengajuan): HasilCari {
  const q = (filter.q ?? "").trim().toLowerCase();
  const jenis = (filter.jenis ?? "").trim();

  const hasil = semua
    .filter((p) => !q || p.nama.toLowerCase().includes(q) || p.nip.toLowerCase().includes(q))
    .filter((p) => !jenis || jenis === "semua" || p.jenis === jenis)
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.dibuatPada.localeCompare(a.dibuatPada));

  const size = Math.min(bulatPositif(filter.size, 10), 50);
  const page = bulatPositif(filter.page, 1);
  const total = hasil.length;

  return {
    data: hasil.slice((page - 1) * size, page * size),
    total,
    page,
    size,
    totalPages: Math.ceil(total / size),
  };
}
