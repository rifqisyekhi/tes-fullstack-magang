// TODO(kandidat): endpoint API pengajuan tunjangan.
// Aturan lengkapnya ada di README.md bagian 3.
//
// Fungsi yang bisa dipakai:
//   - ambilSemuaPengajuan(), tambahPengajuan()  dari "@/lib/data"
//   - cariPengajuan()                           dari "@/lib/pengajuan"
//   - validasiPengajuan()                       dari "@/lib/validasi"

// GET /api/pengajuan?q=&jenis=&page=&size=
export async function GET(request: Request): Promise<Response> {
  void request;
  return Response.json({ error: "Belum diimplementasikan" }, { status: 501 });
}

// POST /api/pengajuan
export async function POST(request: Request): Promise<Response> {
  void request;
  return Response.json({ error: "Belum diimplementasikan" }, { status: 501 });
}
