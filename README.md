# Tes Teknis Fullstack Developer

Halo, ini tes teknis buat posisi Fullstack Developer magang.

Di sini kamu bakal bikin fitur kecil pengajuan tunjangan pegawai (uang makan, transport, lembur). Isinya validasi data, API, form, sama tabel.

Waktunya 2 jam dari soal ini aku kirim. Gak harus selesai semua, kerjain aja urut dari bagian 1. Aku lebih suka yang selesai sedikit tapi rapi daripada semuanya setengah jadi.

Stack-nya Next.js 16, React 19, TypeScript, Tailwind v4, sama Vitest. Gak pake database, datanya cuma disimpan di memori (`src/lib/data.ts`), jadi tiap server di-restart datanya balik ke awal lagi.

## Cara jalanin

Pake Node.js 20 ke atas.

```bash
npm install
npm run dev        # buka http://localhost:3000
npm test           # awalnya merah semua, itu normal
npm run typecheck
```

## File yang perlu dikerjain

- `src/lib/validasi.ts` (bagian 1)
- `src/lib/pengajuan.ts` dan fungsi `samarkanNip` di `src/lib/format.ts` (bagian 2)
- `src/app/api/pengajuan/route.ts` (bagian 3)
- `src/components/FormPengajuan.tsx` (bagian 4)
- `src/components/TabelPengajuan.tsx` (bagian 5)
- `JAWABAN.md` (bagian 6)

File lain udah jadi, gak usah diubah. Baca `src/lib/types.ts` dulu biar tau bentuk datanya.

Test buat bagian 1 dan 2 udah aku siapin di folder `tests/`. Tolong jangan diubah ya, tapi kalau mau nambah test sendiri boleh banget.

## 1. Validasi

Fungsi `validasiPengajuan(input, hariIni)` dipake di dua tempat: di API (server) sama di form (sebelum submit). Inputnya datang dari luar, jadi anggap aja isinya bisa apa aja.

Aturannya:

- `nip` wajib, string, setelah di-trim harus pas 18 digit angka
- `nama` wajib, string, setelah di-trim 3 sampai 100 karakter
- `jenis` wajib, cuma boleh `makan`, `transport`, atau `lembur`
- `nominal` wajib, harus number (string kayak `"500000"` gak diterima), bilangan bulat di atas 0, dan gak boleh lewat batas `NOMINAL_MAKSIMUM` sesuai jenisnya
- `tanggal` wajib, format `YYYY-MM-DD`, tanggalnya harus beneran ada (`2026-02-30` itu gak valid), dan gak boleh lewat dari `hariIni`
- `keterangan` boleh kosong. Kalau diisi harus string, maksimal 500 karakter setelah di-trim. Kalau gak ada, isi `""`

Kalau input-nya bukan object (misal `null`, array, atau string), anggap aja semua field kosong.

Kalau ada yang salah, balikin `{ ok: false, errors }` yang isinya semua field yang salah, jangan cuma yang pertama. Pesan error-nya bebas, yang penting jelas.

Kalau valid, balikin `{ ok: true, data }`. Isi `data` cuma 6 field di atas yang udah di-trim, field lain di input dibuang aja.

## 2. Pencarian

Fungsi `cariPengajuan(semua, filter)`:

- `q` di-trim dulu. Kalau kosong ya abaikan. Kalau ada, cari yang `nama` atau `nip`-nya mengandung `q`, huruf besar kecil gak ngaruh.
- `jenis` kalau kosong atau `"semua"` abaikan. Selain itu harus sama persis.
- Urutannya `tanggal` paling baru di atas. Kalau tanggalnya sama, liat `dibuatPada` yang paling baru.
- `size` default 10. Kalau bukan bilangan bulat minimal 1, pake 10. Maksimal 50.
- `page` default 1. Kalau bukan bilangan bulat minimal 1, pake 1.
- `totalPages` itu `Math.ceil(total / size)`, jadi kalau datanya kosong hasilnya 0. Kalau `page`-nya kelewatan, `data` isinya array kosong.
- Array `semua` yang masuk jangan sampai berubah.

Buat `samarkanNip`, aturannya ada di komentar fungsinya.

## 3. API

`GET /api/pengajuan?q=&jenis=&page=&size=` balikin status 200 dengan isi `HasilCari`.

`POST /api/pengajuan` nerima body JSON:

- kalau body-nya bukan JSON yang bener, balikin 400 `{ "error": "..." }`
- kalau datanya gak valid, balikin 400 `{ "errors": { ... } }`
- kalau berhasil, balikin 201 `{ "data": Pengajuan }`
- pengajuan baru statusnya selalu `"diajukan"`

## 4. Form

- Isinya NIP, Nama, Jenis (select), Nominal, Tanggal (input date), sama Keterangan (textarea). Tiap field kasih label.
- Sebelum dikirim, cek pake `validasiPengajuan`. Kalau ada yang salah, tampilin error-nya di bawah field-nya dan jangan kirim request.
- Pas lagi nyimpan, tombolnya dimatiin dan tulisannya jadi "Menyimpan...".
- Kalau server balikin 400, tampilin error dari server di field yang sesuai.
- Kalau gagal karena koneksi atau server error, tampilin pesan umum aja.
- Kalau berhasil, kosongin form, tampilin "Pengajuan tersimpan", terus panggil `onBerhasil()`.

## 5. Tabel

- Ambil data dari `GET /api/pengajuan`, 10 per halaman.
- Kolomnya Tanggal (pake `formatTanggal`), NIP (pake `samarkanNip`), Nama, Jenis, Nominal (pake `formatRupiah`), sama Status (badge, warnanya beda tiap status).
- Ada kotak cari (nama atau NIP) sama filter jenis (Semua, makan, transport, lembur). Kalau cari atau filter-nya diganti, balik ke halaman 1.
- Ada tombol Sebelumnya dan Berikutnya, terus tulisan "Halaman X dari Y". Tombolnya mati kalau udah di ujung.
- Selain pas datanya tampil, tangani juga pas lagi memuat, pas error (kasih tombol "Coba lagi"), sama pas kosong ("Tidak ada pengajuan").
- Kalau prop `versi` berubah, muat ulang datanya, jadi pengajuan baru langsung muncul tanpa reload halaman.

## 6. JAWABAN.md

Isi semua pertanyaannya, jawab jujur aja. Pake AI boleh kok, tapi tulis bagian mana yang dibantu AI. Nanti aku bakal minta kamu jelasin kode kamu sendiri.

## Bonus

Kalau bagian 1 sampai 6 udah beres dan masih ada waktu:

- bikin test buat route API
- kasih debounce di kotak cari (sekitar 300 ms)
- jangan sampai respons lama nimpa respons baru kalau filter-nya diganti cepet

## Yang aku nilai

- `npm test` hijau dan fiturnya jalan dari form sampai tabel
- server gak asal percaya sama data dari client
- tampilan pas memuat, error, dan kosong ditangani, bukan cuma pas sukses
- kodenya gampang dibaca dan `npm run typecheck` bersih
- jawaban di `JAWABAN.md` dan gimana kamu jelasin kode kamu sendiri

## Ngumpulinnya

Kerjain di repo GitHub private punya kamu, terus undang akun GitHub aku. Bisa juga kirim zip (tanpa folder `node_modules` dan `.next`).

Tolong jangan upload soal atau jawabannya ke repo publik ya.

Commit-nya dicicil aja, riwayat commit juga aku liat.

Semangat!
