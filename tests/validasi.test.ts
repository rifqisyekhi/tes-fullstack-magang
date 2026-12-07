import { describe, expect, it } from "vitest";
import { validasiPengajuan } from "@/lib/validasi";

const HARI_INI = "2026-12-07";

const VALID = {
  nip: "198501012010011001",
  nama: "Budi Santoso",
  jenis: "makan",
  nominal: 750000,
  tanggal: "2026-12-01",
  keterangan: "Uang makan November",
};

function errorsDari(input: unknown) {
  const hasil = validasiPengajuan(input, HARI_INI);
  if (hasil.ok) throw new Error("Seharusnya tidak valid");
  return hasil.errors;
}

describe("validasiPengajuan", () => {
  it("menerima data yang valid", () => {
    const hasil = validasiPengajuan(VALID, HARI_INI);
    expect(hasil).toEqual({ ok: true, data: VALID });
  });

  it("merapikan spasi di awal/akhir", () => {
    const hasil = validasiPengajuan(
      { ...VALID, nip: "  198501012010011001 ", nama: "  Budi Santoso  ", keterangan: "  catatan " },
      HARI_INI,
    );
    expect(hasil.ok).toBe(true);
    if (hasil.ok) {
      expect(hasil.data.nip).toBe("198501012010011001");
      expect(hasil.data.nama).toBe("Budi Santoso");
      expect(hasil.data.keterangan).toBe("catatan");
    }
  });

  it("keterangan boleh tidak diisi", () => {
    const { keterangan: _, ...tanpaKeterangan } = VALID;
    const hasil = validasiPengajuan(tanpaKeterangan, HARI_INI);
    expect(hasil.ok).toBe(true);
    if (hasil.ok) expect(hasil.data.keterangan).toBe("");
  });

  it("menolak NIP yang bukan 18 digit angka", () => {
    expect(errorsDari({ ...VALID, nip: "12345" })).toHaveProperty("nip");
    expect(errorsDari({ ...VALID, nip: "19850101201001100A" })).toHaveProperty("nip");
    expect(errorsDari({ ...VALID, nip: "1985010120100110012" })).toHaveProperty("nip");
  });

  it("menolak nama yang terlalu pendek atau terlalu panjang", () => {
    expect(errorsDari({ ...VALID, nama: "  A  " })).toHaveProperty("nama");
    expect(errorsDari({ ...VALID, nama: "x".repeat(101) })).toHaveProperty("nama");
  });

  it("menolak jenis yang tidak dikenal", () => {
    expect(errorsDari({ ...VALID, jenis: "bonus" })).toHaveProperty("jenis");
  });

  it("menolak nominal yang bukan bilangan bulat positif", () => {
    expect(errorsDari({ ...VALID, nominal: 0 })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: -5000 })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: 1500.5 })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: "750000" })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: Number.NaN })).toHaveProperty("nominal");
  });

  it("menolak nominal di atas batas jenisnya", () => {
    expect(errorsDari({ ...VALID, jenis: "makan", nominal: 1_000_001 })).toHaveProperty("nominal");
    expect(validasiPengajuan({ ...VALID, jenis: "makan", nominal: 1_000_000 }, HARI_INI).ok).toBe(true);
    expect(validasiPengajuan({ ...VALID, jenis: "lembur", nominal: 5_000_000 }, HARI_INI).ok).toBe(true);
  });

  it("menolak tanggal yang formatnya salah atau tidak ada", () => {
    expect(errorsDari({ ...VALID, tanggal: "01-12-2026" })).toHaveProperty("tanggal");
    expect(errorsDari({ ...VALID, tanggal: "2026-02-30" })).toHaveProperty("tanggal");
    expect(errorsDari({ ...VALID, tanggal: "2026-13-01" })).toHaveProperty("tanggal");
  });

  it("menolak tanggal di masa depan, tetapi hari ini boleh", () => {
    expect(errorsDari({ ...VALID, tanggal: "2026-12-08" })).toHaveProperty("tanggal");
    expect(validasiPengajuan({ ...VALID, tanggal: HARI_INI }, HARI_INI).ok).toBe(true);
  });

  it("menolak keterangan lebih dari 500 karakter", () => {
    expect(errorsDari({ ...VALID, keterangan: "x".repeat(501) })).toHaveProperty("keterangan");
  });

  it("melaporkan semua field yang salah sekaligus", () => {
    const errors = errorsDari({ nip: "1", nama: "", jenis: "x", nominal: -1, tanggal: "kemarin" });
    expect(Object.keys(errors).sort()).toEqual(["jenis", "nama", "nip", "nominal", "tanggal"]);
  });

  it("tidak crash untuk input yang bukan objek", () => {
    for (const input of [null, undefined, "teks", 42, []]) {
      const hasil = validasiPengajuan(input, HARI_INI);
      expect(hasil.ok).toBe(false);
    }
  });
});
