import { ambilSemuaPengajuan } from "@/lib/data";
import { cariPengajuan } from "@/lib/pengajuan";

function angka(nilai: string | null): number | undefined {
  return nilai === null || nilai === "" ? undefined : Number(nilai);
}

// GET /api/pengajuan?q=&jenis=&page=&size=
// Sudah jadi, bisa dijadiin contoh buat bikin POST.
export async function GET(request: Request): Promise<Response> {
  const p = new URL(request.url).searchParams;
  const hasil = cariPengajuan(ambilSemuaPengajuan(), {
    q: p.get("q") ?? undefined,
    jenis: p.get("jenis") ?? undefined,
    page: angka(p.get("page")),
    size: angka(p.get("size")),
  });
  return Response.json(hasil);
}

// POST /api/pengajuan
// TODO(kandidat): aturannya ada di README bagian 2.
// Petunjuk:
//   - baca body pake `await request.json()` (bisa error kalau body-nya bukan JSON)
//   - cek pake validasiPengajuan() dari "@/lib/validasi"
//   - simpan pake tambahPengajuan() dari "@/lib/data"
export async function POST(request: Request): Promise<Response> {
  void request;
  return Response.json({ error: "Belum dikerjain" }, { status: 501 });
}
