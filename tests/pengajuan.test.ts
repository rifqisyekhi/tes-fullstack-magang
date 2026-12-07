import { describe, expect, it } from "vitest";
import { cariPengajuan } from "@/lib/pengajuan";
import type { Pengajuan } from "@/lib/types";

function buat(id: string, sebagian: Partial<Pengajuan>): Pengajuan {
  return {
    id,
    nip: "198501012010011001",
    nama: "Pegawai",
    jenis: "makan",
    nominal: 100_000,
    tanggal: "2026-11-01",
    keterangan: "",
    status: "diajukan",
    dibuatPada: "2026-11-01T00:00:00.000Z",
    ...sebagian,
  };
}

const DATA: Pengajuan[] = [
  buat("a", { nama: "Budi Santoso", nip: "198501012010011001", jenis: "makan", tanggal: "2026-11-03" }),
  buat("b", { nama: "Siti Aminah", nip: "199002152015032002", jenis: "transport", tanggal: "2026-11-05" }),
  buat("c", { nama: "Budi Raharjo", nip: "198508082010011013", jenis: "lembur", tanggal: "2026-11-05", dibuatPada: "2026-11-05T09:00:00.000Z" }),
  buat("d", { nama: "Dewi Lestari", nip: "199305052019022004", jenis: "makan", tanggal: "2026-11-10" }),
];

const ids = (h: { data: Pengajuan[] }) => h.data.map((p) => p.id);

describe("cariPengajuan", () => {
  it("tanpa filter: semua data, urut tanggal terbaru", () => {
    const hasil = cariPengajuan(DATA, {});
    expect(ids(hasil)).toEqual(["d", "c", "b", "a"]);
    expect(hasil).toMatchObject({ total: 4, page: 1, size: 10, totalPages: 1 });
  });

  it("tanggal sama: dibuatPada terbaru dulu", () => {
    const hasil = cariPengajuan(DATA, {});
    expect(ids(hasil).indexOf("c")).toBeLessThan(ids(hasil).indexOf("b"));
  });

  it("mencari nama tanpa membedakan huruf besar/kecil", () => {
    expect(ids(cariPengajuan(DATA, { q: "  bUdI " }))).toEqual(["c", "a"]);
  });

  it("mencari berdasarkan potongan NIP", () => {
    expect(ids(cariPengajuan(DATA, { q: "2015032" }))).toEqual(["b"]);
  });

  it("filter jenis, dan 'semua' berarti tanpa filter", () => {
    expect(ids(cariPengajuan(DATA, { jenis: "makan" }))).toEqual(["d", "a"]);
    expect(cariPengajuan(DATA, { jenis: "semua" }).total).toBe(4);
    expect(cariPengajuan(DATA, { jenis: "" }).total).toBe(4);
  });

  it("menggabungkan pencarian dan filter jenis", () => {
    expect(ids(cariPengajuan(DATA, { q: "budi", jenis: "makan" }))).toEqual(["a"]);
  });

  it("membagi per halaman", () => {
    const h2 = cariPengajuan(DATA, { page: 2, size: 3 });
    expect(ids(h2)).toEqual(["a"]);
    expect(h2).toMatchObject({ total: 4, page: 2, size: 3, totalPages: 2 });
  });

  it("halaman di luar jangkauan menghasilkan data kosong", () => {
    const hasil = cariPengajuan(DATA, { page: 5, size: 3 });
    expect(hasil.data).toEqual([]);
    expect(hasil.totalPages).toBe(2);
  });

  it("nilai page/size yang tidak masuk akal memakai default atau batas", () => {
    expect(cariPengajuan(DATA, { page: 0, size: 0 })).toMatchObject({ page: 1, size: 10 });
    expect(cariPengajuan(DATA, { page: -3, size: -1 })).toMatchObject({ page: 1, size: 10 });
    expect(cariPengajuan(DATA, { page: 1.5, size: 2.5 })).toMatchObject({ page: 1, size: 10 });
    expect(cariPengajuan(DATA, { page: Number.NaN, size: Number.NaN })).toMatchObject({ page: 1, size: 10 });
    expect(cariPengajuan(DATA, { size: 1000 }).size).toBe(50);
  });

  it("tidak ada hasil: totalPages 0", () => {
    expect(cariPengajuan(DATA, { q: "tidak-ada" })).toMatchObject({ data: [], total: 0, totalPages: 0 });
  });

  it("tidak mengubah array asli", () => {
    const salinan = DATA.map((p) => p.id);
    cariPengajuan(DATA, {});
    expect(DATA.map((p) => p.id)).toEqual(salinan);
  });
});
