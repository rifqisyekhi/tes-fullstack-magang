"use client";

// TODO(kandidat): form pengajuan, aturannya ada di README bagian 3.
//
// Petunjuk:
//   - nilai dari <input type="number"> itu string, ubah dulu pake Number()
//   - kirim data pake fetch("/api/pengajuan", { method: "POST", ... })
//   - daftar pilihan jenis ada di JENIS_TUNJANGAN dari "@/lib/types"

export function FormPengajuan({ onBerhasil }: { onBerhasil: () => void }) {
  void onBerhasil;
  return <p className="text-sm text-slate-500">Form belum dibuat.</p>;
}
