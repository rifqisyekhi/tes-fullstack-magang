# Tes Teknis Fullstack Developer

Halo, ini tes teknis buat posisi Fullstack Developer magang.

Tenang, ini bukan tes yang susah kok. Aku cuma pengen liat cara kamu ngoding dan mikir. Di sini kamu bakal nyelesaiin fitur kecil pengajuan tunjangan pegawai (uang makan, transport, lembur): ada form buat ngajuin, sama tabel buat liat daftarnya.

Waktunya 2 jam dari soal ini aku kirim. Gak harus selesai semua, kerjain aja urut dari bagian 1. Kalau ada yang bingung, tulis aja asumsi kamu di `JAWABAN.md`.

Stack-nya Next.js 16, React 19, TypeScript, Tailwind v4, sama Vitest. Gak pake database, datanya cuma disimpan di memori (`src/lib/data.ts`), jadi tiap server di-restart datanya balik ke awal lagi.

## Cara jalanin

Pake Node.js 20 ke atas.

```bash
npm install
npm run dev        # buka http://localhost:3000
npm test           # test validasi awalnya merah, itu normal
```

## Yang udah aku siapin

Tampilan halaman, data contoh, API buat ambil data (GET), fungsi pencarian, sama fungsi format (rupiah, tanggal, NIP) udah jadi semua. Baca `src/lib/types.ts` dulu biar tau bentuk datanya.

Di tiap file yang perlu dikerjain ada komentar `TODO(kandidat)` sama petunjuknya.

## 1. Validasi (`src/lib/validasi.ts`)

Fungsi `validasiPengajuan(input, hariIni)` buat ngecek data pengajuan sebelum disimpan.

Aturannya:

- `nip` wajib, harus 18 digit angka
- `nama` wajib, minimal 3 karakter
- `jenis` wajib, cuma boleh `makan`, `transport`, atau `lembur`
- `nominal` wajib, harus angka (number, bukan string) dan lebih dari 0, terus gak boleh lewat batas `NOMINAL_MAKSIMUM` sesuai jenisnya
- `tanggal` wajib, format `YYYY-MM-DD`, dan gak boleh lewat dari `hariIni`
- `keterangan` boleh kosong, kalau diisi maksimal 500 karakter. Kalau gak ada, isi `""`

Kalau ada yang salah, balikin `{ ok: false, errors }` yang isinya semua field yang salah, contohnya `{ nip: "NIP harus 18 digit" }`. Pesan error-nya bebas.

Kalau valid, balikin `{ ok: true, data }`. Isi `data` cuma 6 field di atas aja, field lain yang ikut dikirim dibuang.

Cek hasilnya pake `npm test`.

## 2. API simpan data (`src/app/api/pengajuan/route.ts`)

Bikin `POST /api/pengajuan` yang nerima body JSON:

- kalau body-nya bukan JSON, balikin 400 `{ "error": "..." }`
- kalau datanya gak valid, balikin 400 `{ "errors": { ... } }`
- kalau berhasil, simpan terus balikin 201 `{ "data": ... }`

Contohnya liat aja `GET` yang ada di file yang sama.

## 3. Form (`src/components/FormPengajuan.tsx`)

- Isinya NIP, Nama, Jenis (select), Nominal, Tanggal, sama Keterangan. Tiap field kasih label.
- Sebelum dikirim, cek dulu pake `validasiPengajuan`. Kalau ada yang salah, tampilin error-nya di bawah field-nya.
- Pas lagi nyimpan, tombolnya dimatiin biar gak ke-klik dua kali.
- Kalau berhasil, kosongin form, tampilin "Pengajuan tersimpan", terus panggil `onBerhasil()`.
- Kalau gagal, tampilin pesan error-nya.

## 4. Tabel (`src/components/TabelPengajuan.tsx`)

- Ambil data dari `GET /api/pengajuan`.
- Kolomnya Tanggal, NIP (pake `samarkanNip`), Nama, Jenis, Nominal (pake `formatRupiah`), sama Status.
- Ada kotak cari buat nyari nama atau NIP (kirim lewat parameter `q`).
- Tampilin tulisan pas lagi memuat, pas error, sama pas datanya kosong.
- Kalau ada pengajuan baru dari form, tabelnya harus ke-update tanpa reload halaman (petunjuknya ada di file).

## 5. JAWABAN.md

Isi pertanyaannya, jawab jujur aja. Pake AI boleh kok, tapi tulis bagian mana yang dibantu AI. Nanti aku bakal minta kamu jelasin kode kamu sendiri, jadi pastiin kamu paham apa yang kamu tulis.

## Bonus

Kalau semua udah beres dan masih ada waktu, boleh tambahin:

- filter jenis di tabel
- pindah halaman (API-nya udah dukung `page` dan `size`)
- warna badge yang beda buat tiap status

## Ngumpulinnya

Kerjain di repo GitHub private punya kamu, terus undang akun GitHub aku. Bisa juga kirim zip (tanpa folder `node_modules` dan `.next`).

Tolong jangan upload soal atau jawabannya ke repo publik ya.

Commit-nya dicicil aja, gak usah sekali di akhir.

Semangat!
