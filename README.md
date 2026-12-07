# Tes Teknis Fullstack Developer: Pengajuan Tunjangan

Kamu akan menyelesaikan fitur kecil **pengajuan tunjangan pegawai** (uang makan, transport, lembur): validasi data, API, form, dan tabel.

- **Waktu: 2 jam** sejak soal diterima.
- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Vitest.
- **Tidak perlu database.** Data disimpan di memori (`src/lib/data.ts`) dan kembali ke kondisi awal setiap kali server di-restart.
- **Tidak harus selesai semua.** Kerjakan **berurutan** dari bagian 1. Bagian yang selesai dan rapi lebih bernilai daripada semua bagian yang setengah jadi.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # menjalankan test (awalnya merah semua, itu wajar)
npm run typecheck  # cek tipe TypeScript
```

## Struktur

| Berkas | Status |
|---|---|
| `src/lib/types.ts` | Lengkap, baca dulu |
| `src/lib/data.ts` | Lengkap (penyimpanan di memori) |
| `src/app/page.tsx`, `layout.tsx` | Lengkap |
| `src/lib/validasi.ts` | **Kerjakan** (bagian 1) |
| `src/lib/pengajuan.ts` | **Kerjakan** (bagian 2) |
| `src/lib/format.ts` → `samarkanNip` | **Kerjakan** (bagian 2) |
| `src/app/api/pengajuan/route.ts` | **Kerjakan** (bagian 3) |
| `src/components/FormPengajuan.tsx` | **Kerjakan** (bagian 4) |
| `src/components/TabelPengajuan.tsx` | **Kerjakan** (bagian 5) |
| `JAWABAN.md` | **Isi** (bagian 6) |

Test untuk bagian 1 dan 2 sudah ada di folder `tests/`. Jangan mengubah test yang sudah ada, tapi kamu boleh menambah test baru.

---

## 1. Validasi (`src/lib/validasi.ts`)

`validasiPengajuan(input, hariIni)` dipakai di server **dan** di form. `input` datang dari luar, jadi bisa berisi apa saja.

| Field | Aturan |
|---|---|
| `nip` | Wajib, string, setelah di-trim **tepat 18 digit angka** |
| `nama` | Wajib, string, setelah di-trim **3–100 karakter** |
| `jenis` | Wajib, salah satu dari `makan`, `transport`, `lembur` |
| `nominal` | Wajib, bertipe **number** (string `"500000"` tidak diterima), **bilangan bulat > 0**, dan tidak melebihi `NOMINAL_MAKSIMUM` sesuai jenisnya |
| `tanggal` | Wajib, string format `YYYY-MM-DD`, **tanggal yang benar-benar ada** (`2026-02-30` tidak valid), dan **tidak boleh setelah `hariIni`** |
| `keterangan` | Opsional. Jika ada, harus string, setelah di-trim maksimal **500 karakter**. Jika tidak ada, isi `""` |

- Jika `input` bukan objek (misalnya `null`, array, atau string), anggap semua field kosong.
- Jika tidak valid, kembalikan `{ ok: false, errors }` dengan **semua** field yang salah. Isi pesan error bebas, asal jelas dalam Bahasa Indonesia.
- Jika valid, kembalikan `{ ok: true, data }`. `data` **hanya** berisi 6 field di atas dalam bentuk yang sudah di-trim. Field lain di input diabaikan.

## 2. Pencarian (`src/lib/pengajuan.ts`) dan `samarkanNip` (`src/lib/format.ts`)

`cariPengajuan(semua, filter)`:

- **`q`**: di-trim. Jika kosong, abaikan. Jika tidak, ambil pengajuan yang `nama` **atau** `nip`-nya mengandung `q`, tanpa membedakan huruf besar dan kecil.
- **`jenis`**: jika kosong atau `"semua"`, abaikan. Jika tidak, ambil yang jenisnya sama persis.
- **Urutan**: `tanggal` terbaru dulu. Jika tanggalnya sama, `dibuatPada` terbaru dulu.
- **`size`**: default 10. Jika bukan bilangan bulat ≥ 1, pakai 10. Maksimal 50 (nilai lebih besar dipotong jadi 50).
- **`page`**: default 1. Jika bukan bilangan bulat ≥ 1, pakai 1.
- **`totalPages`**: `Math.ceil(total / size)`, sehingga bernilai 0 jika tidak ada data. Jika `page` melebihi `totalPages`, `data` berisi array kosong.
- **Jangan mengubah** array `semua` yang diterima.

`samarkanNip(nip)`: aturannya ada di komentar fungsi tersebut.

## 3. API (`src/app/api/pengajuan/route.ts`)

**`GET /api/pengajuan?q=&jenis=&page=&size=`**
- Respons `200` dengan body `HasilCari`.

**`POST /api/pengajuan`**, body JSON:
- Body bukan JSON yang valid: `400` dengan `{ "error": "..." }`.
- Data tidak valid: `400` dengan `{ "errors": { ... } }`.
- Berhasil: `201` dengan `{ "data": Pengajuan }`.
- Pengajuan baru **selalu** berstatus `"diajukan"`.

## 4. Form (`src/components/FormPengajuan.tsx`)

- Field: NIP, Nama, Jenis (select), Nominal, Tanggal (input date), Keterangan (textarea). Setiap field punya label.
- Sebelum dikirim, validasi dengan `validasiPengajuan`. Tampilkan error **di bawah field yang salah** dan jangan kirim request.
- Selama request berjalan, tombol simpan **nonaktif** dan bertuliskan "Menyimpan...".
- Jika server membalas `400`, tampilkan error dari server di field yang sesuai.
- Jika request gagal karena jaringan atau server error, tampilkan pesan umum.
- Jika berhasil: kosongkan form, tampilkan pesan "Pengajuan tersimpan", lalu panggil `onBerhasil()`.

## 5. Tabel (`src/components/TabelPengajuan.tsx`)

- Ambil data dari `GET /api/pengajuan` (10 per halaman).
- Kolom: Tanggal (`formatTanggal`), NIP (`samarkanNip`), Nama, Jenis, Nominal (`formatRupiah`), Status (badge dengan warna berbeda untuk tiap status).
- Kotak pencarian (nama/NIP) dan filter jenis (Semua/makan/transport/lembur). Jika pencarian atau filter berubah, kembali ke halaman 1.
- Navigasi halaman: Sebelumnya / Berikutnya, teks "Halaman X dari Y", dan tombol nonaktif di ujung.
- Tangani tiga keadaan selain data tampil: **memuat**, **error** (dengan tombol "Coba lagi"), dan **kosong** ("Tidak ada pengajuan").
- Muat ulang data saat prop `versi` berubah, sehingga pengajuan baru langsung muncul tanpa reload halaman.

## 6. `JAWABAN.md`

Isi semua pertanyaan di berkas tersebut dengan jujur. Memakai AI **boleh**, tapi tuliskan bagian mana yang dibantu AI. Kami akan meminta kamu menjelaskan kodemu sendiri.

## Bonus (opsional, kerjakan hanya jika bagian 1–6 sudah selesai)

- Test untuk route API.
- Debounce pada kotak pencarian (sekitar 300 ms).
- Mencegah respons lama menimpa respons baru saat filter diganti cepat.

---

## Yang Dinilai

1. **Kebenaran**: `npm test` hijau dan fitur berjalan dari ujung ke ujung.
2. **Keamanan input**: server tidak percaya begitu saja pada data dari klien.
3. **Kelengkapan UI**: keadaan memuat, error, dan kosong ditangani, bukan hanya jalur sukses.
4. **Kerapian kode**: mudah dibaca, tidak berlebihan, dan `npm run typecheck` bersih.
5. **Kejujuran dan pemahaman**: `JAWABAN.md` dan kemampuanmu menjelaskan kode sendiri.

## Pengumpulan

- Kerjakan di **repo GitHub private** milikmu, lalu undang akun GitHub pewawancara. Atau kirim file **zip** (tanpa `node_modules` dan `.next`).
- **Jangan** mengunggah soal maupun jawaban ke repo publik.
- Commit secara bertahap. Riwayat commit ikut dilihat.
