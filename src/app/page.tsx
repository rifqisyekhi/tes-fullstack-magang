"use client";

// Halaman utama. Berkas ini SUDAH LENGKAP - tidak perlu diubah.
//
// `versi` naik setiap kali form berhasil menyimpan. TabelPengajuan menerima
// nilai ini supaya bisa memuat ulang datanya tanpa reload halaman.

import { useState } from "react";
import { FormPengajuan } from "@/components/FormPengajuan";
import { TabelPengajuan } from "@/components/TabelPengajuan";

export default function Halaman() {
  const [versi, setVersi] = useState(0);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Pengajuan Tunjangan</h1>
      <p className="mt-1 text-sm text-slate-600">Ajukan tunjangan makan, transport, atau lembur.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold">Pengajuan Baru</h2>
          <FormPengajuan onBerhasil={() => setVersi((v) => v + 1)} />
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="mb-4 font-semibold">Daftar Pengajuan</h2>
          <TabelPengajuan versi={versi} />
        </section>
      </div>
    </main>
  );
}
