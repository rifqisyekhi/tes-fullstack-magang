// Penyimpanan data di memori (pengganti database untuk tes ini).
// Data kembali ke kondisi awal setiap kali server di-restart.
// Berkas ini SUDAH LENGKAP - tidak perlu diubah.

import type { DataPengajuanValid, Pengajuan } from "./types";

const DATA_AWAL: Pengajuan[] = [
  { id: "p-001", nip: "198501012010011001", nama: "Budi Santoso", jenis: "makan", nominal: 750_000, tanggal: "2026-11-03", keterangan: "Uang makan Oktober", status: "disetujui", dibuatPada: "2026-11-03T02:10:00.000Z" },
  { id: "p-002", nip: "199002152015032002", nama: "Siti Aminah", jenis: "transport", nominal: 1_200_000, tanggal: "2026-11-05", keterangan: "Perjalanan dinas ke Bandung", status: "disetujui", dibuatPada: "2026-11-05T03:00:00.000Z" },
  { id: "p-003", nip: "198712202012121003", nama: "Agus Prasetyo", jenis: "lembur", nominal: 2_400_000, tanggal: "2026-11-08", keterangan: "Lembur penyusunan laporan keuangan", status: "diajukan", dibuatPada: "2026-11-08T09:30:00.000Z" },
  { id: "p-004", nip: "199305052019022004", nama: "Dewi Lestari", jenis: "makan", nominal: 680_000, tanggal: "2026-11-10", keterangan: "", status: "ditolak", dibuatPada: "2026-11-10T01:45:00.000Z" },
  { id: "p-005", nip: "198811112014031005", nama: "Rudi Hartono", jenis: "transport", nominal: 450_000, tanggal: "2026-11-12", keterangan: "Rapat koordinasi", status: "diajukan", dibuatPada: "2026-11-12T04:20:00.000Z" },
  { id: "p-006", nip: "199107072016012006", nama: "Rina Wulandari", jenis: "lembur", nominal: 1_800_000, tanggal: "2026-11-15", keterangan: "Lembur rekonsiliasi BMN", status: "disetujui", dibuatPada: "2026-11-15T10:00:00.000Z" },
  { id: "p-007", nip: "198603032011011007", nama: "Hendra Gunawan", jenis: "makan", nominal: 720_000, tanggal: "2026-11-17", keterangan: "", status: "diajukan", dibuatPada: "2026-11-17T02:00:00.000Z" },
  { id: "p-008", nip: "199409092020122008", nama: "Ayu Puspitasari", jenis: "transport", nominal: 900_000, tanggal: "2026-11-19", keterangan: "Monitoring ke Bekasi", status: "diajukan", dibuatPada: "2026-11-19T06:15:00.000Z" },
  { id: "p-009", nip: "198909092013031009", nama: "Bambang Wijaya", jenis: "lembur", nominal: 3_100_000, tanggal: "2026-11-21", keterangan: "Lembur tutup tahun anggaran", status: "diajukan", dibuatPada: "2026-11-21T11:40:00.000Z" },
  { id: "p-010", nip: "199201012017022010", nama: "Nur Aini", jenis: "makan", nominal: 760_000, tanggal: "2026-11-24", keterangan: "", status: "disetujui", dibuatPada: "2026-11-24T01:05:00.000Z" },
  { id: "p-011", nip: "198704042012011011", nama: "Joko Susilo", jenis: "transport", nominal: 1_500_000, tanggal: "2026-11-26", keterangan: "Perjalanan dinas ke Surabaya", status: "ditolak", dibuatPada: "2026-11-26T03:30:00.000Z" },
  { id: "p-012", nip: "199506062021012012", nama: "Maya Sari", jenis: "lembur", nominal: 950_000, tanggal: "2026-11-28", keterangan: "", status: "diajukan", dibuatPada: "2026-11-28T08:00:00.000Z" },
  { id: "p-013", nip: "198508082010011013", nama: "Budi Raharjo", jenis: "makan", nominal: 700_000, tanggal: "2026-12-01", keterangan: "Uang makan November", status: "diajukan", dibuatPada: "2026-12-01T02:30:00.000Z" },
  { id: "p-014", nip: "199012122015032014", nama: "Fitri Handayani", jenis: "transport", nominal: 600_000, tanggal: "2026-12-02", keterangan: "", status: "diajukan", dibuatPada: "2026-12-02T05:10:00.000Z" },
];

// Disimpan di globalThis supaya data tidak hilang saat hot reload di mode dev.
const g = globalThis as unknown as { __pengajuan?: Pengajuan[] };

function store(): Pengajuan[] {
  if (!g.__pengajuan) g.__pengajuan = DATA_AWAL.map((p) => ({ ...p }));
  return g.__pengajuan;
}

export function ambilSemuaPengajuan(): Pengajuan[] {
  return [...store()];
}

export function tambahPengajuan(data: DataPengajuanValid): Pengajuan {
  const baru: Pengajuan = {
    id: `p-${crypto.randomUUID().slice(0, 8)}`,
    status: "diajukan",
    dibuatPada: new Date().toISOString(),
    ...data,
  };
  store().push(baru);
  return baru;
}

// Untuk test: kembalikan data ke kondisi awal.
export function resetPengajuan(): void {
  g.__pengajuan = undefined;
}
