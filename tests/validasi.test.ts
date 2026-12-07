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
  if (hasil.ok) throw new Error("Harusnya gak valid");
  return hasil.errors;
}

describe("validasiPengajuan", () => {
  it("nerima data yang valid", () => {
    const hasil = validasiPengajuan(VALID, HARI_INI);
    expect(hasil).toEqual({ ok: true, data: VALID });
  });

  it("keterangan boleh gak diisi", () => {
    const { keterangan: _, ...tanpaKeterangan } = VALID;
    const hasil = validasiPengajuan(tanpaKeterangan, HARI_INI);
    expect(hasil.ok).toBe(true);
    if (hasil.ok) expect(hasil.data.keterangan).toBe("");
  });

  it("nolak NIP yang bukan 18 digit angka", () => {
    expect(errorsDari({ ...VALID, nip: "12345" })).toHaveProperty("nip");
    expect(errorsDari({ ...VALID, nip: "19850101201001100A" })).toHaveProperty("nip");
  });

  it("nolak nama yang kurang dari 3 karakter", () => {
    expect(errorsDari({ ...VALID, nama: "Ab" })).toHaveProperty("nama");
  });

  it("nolak jenis yang gak dikenal", () => {
    expect(errorsDari({ ...VALID, jenis: "bonus" })).toHaveProperty("jenis");
  });

  it("nolak nominal yang bukan angka atau gak lebih dari 0", () => {
    expect(errorsDari({ ...VALID, nominal: 0 })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: -5000 })).toHaveProperty("nominal");
    expect(errorsDari({ ...VALID, nominal: "750000" })).toHaveProperty("nominal");
  });

  it("nolak nominal yang lewat batas jenisnya", () => {
    expect(errorsDari({ ...VALID, jenis: "makan", nominal: 1_000_001 })).toHaveProperty("nominal");
    expect(validasiPengajuan({ ...VALID, jenis: "makan", nominal: 1_000_000 }, HARI_INI).ok).toBe(true);
  });

  it("nolak tanggal kosong, salah format, atau lewat dari hari ini", () => {
    expect(errorsDari({ ...VALID, tanggal: "" })).toHaveProperty("tanggal");
    expect(errorsDari({ ...VALID, tanggal: "01-12-2026" })).toHaveProperty("tanggal");
    expect(errorsDari({ ...VALID, tanggal: "2026-12-08" })).toHaveProperty("tanggal");
    expect(validasiPengajuan({ ...VALID, tanggal: HARI_INI }, HARI_INI).ok).toBe(true);
  });

  it("nolak keterangan lebih dari 500 karakter", () => {
    expect(errorsDari({ ...VALID, keterangan: "x".repeat(501) })).toHaveProperty("keterangan");
  });

  it("ngelaporin semua field yang salah sekaligus", () => {
    const errors = errorsDari({ nip: "1", nama: "", jenis: "x", nominal: -1, tanggal: "" });
    expect(Object.keys(errors).sort()).toEqual(["jenis", "nama", "nip", "nominal", "tanggal"]);
  });
});
