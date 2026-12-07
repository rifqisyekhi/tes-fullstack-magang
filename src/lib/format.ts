// Helper tampilan.

export function formatRupiah(nilai: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(nilai);
}

// "2026-11-03" -> "3 Nov 2026"
export function formatTanggal(tanggal: string): string {
  const [t, b, h] = tanggal.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(t, b - 1, h)));
}

// Tanggal hari ini (WIB) dalam format YYYY-MM-DD.
export function tanggalHariIni(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());
}

// TODO(kandidat): samarkan NIP untuk ditampilkan di tabel.
// Tampilkan 6 digit pertama dan 4 digit terakhir, sisanya diganti "*".
//   samarkanNip("198501012010011001") -> "198501********1001"
// Jika panjang NIP 10 karakter atau kurang, kembalikan "*" sepanjang NIP itu.
export function samarkanNip(nip: string): string {
  void nip;
  throw new Error("Belum diimplementasikan");
}
