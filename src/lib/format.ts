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

export function samarkanNip(nip: string): string {
  if (nip.length <= 10) return "*".repeat(nip.length);
  return nip.slice(0, 6) + "*".repeat(nip.length - 10) + nip.slice(-4);
}
