# DESIGN BRIEF — Salsabila Portfolio

## 1. Visual Direction
- Gunakan template portfolio yang diberikan sebagai acuan struktur, bukan sebagai sumber branding atau konten.
- Rasa desain: editorial, modern, clean, premium, dan personal; beri ruang agar foto dan karya menjadi fokus.
- Hindari dekorasi yang tidak bermakna, angka urut dekoratif, progress bar kemampuan, serta klaim atau statistik yang tidak terverifikasi.

## 2. Warna
- Latar: warm off-white (`#F7F7F5`) dan putih (`#FFFFFF`).
- Teks utama: near-black (`#111111`); teks sekunder abu-abu (`#666666`).
- Aksen utama: lime (`#C8F169`), digunakan untuk CTA, titik status, dan detail interaksi.
- Bagian penutup dan sertifikat: near-black (`#161616`) dengan teks putih dan abu.
- Garis pembatas: `#E6E6E1`.

## 3. Tipografi
- Manrope untuk teks umum; Inter Tight untuk display headings.
- Heading berani, rapat, dan editorial; body copy nyaman dibaca dengan line-height lega.
- Nama dan role tetap terbaca di seluruh ukuran layar; hindari clipping dan horizontal overflow.

## 4. Struktur
1. **Navbar** — kapsul tetap di bagian atas, tautan anchor dan CTA Contact.
2. **Hero** — tiga kolom pada desktop: perkenalan/CTA, foto dan sosial, role serta statistik faktual.
3. **About** — pernyataan editorial dan narasi singkat yang bersumber dari pengalaman Salsabila.
4. **Skills** — marquee teknologi dan tiga kelompok: frontend, backend/database, Manual QA Tester/tools.
5. **Projects** — kartu bertumpuk dengan tangkapan layar, role, stack, dan tautan yang sudah ada.
6. **Experience** — timeline dengan kontribusi PKL dan dialog detail tanggung jawab.
7. **Education & Certificates** — riwayat pendidikan dan kartu sertifikat dengan pratinjau dokumen.
8. **Contact** — email, sosial, dan form kontak yang tetap berfungsi.

## 5. Motion & Interaction
- Gunakan reveal, parallax hero yang ringan, dan hover transform sebagai bahasa motion yang konsisten.
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Untuk `prefers-reduced-motion: reduce`, nonaktifkan Lenis, parallax, dan gerakan spasial; pertahankan fade singkat serta feedback penting.
- Animasi hanya mengubah transform/opacity; hindari animasi layout yang mahal.
- Custom cursor hanya untuk pointer presisi; tetap sediakan indikator fokus keyboard.

## 6. Responsif & Aksesibilitas
- Navbar disederhanakan di layar kecil; hero tiga kolom berubah menjadi susunan vertikal.
- Project cards menjadi alur normal di layar kecil; sertifikat tetap bisa digeser dan dipaginasi.
- Gunakan semantic headings, label form, alt text, focus-visible, dan target sentuh yang memadai.
- Pastikan semua informasi penting tetap tersedia tanpa animasi.

## 7. Konten & Kepercayaan
- Pertahankan identitas, proyek, pengalaman, pendidikan, sertifikat, email, sosial, dan resume yang sebenarnya.
- Jangan menyalin branding template, placeholder, rating skill, atau klaim yang belum didukung data.
- Statistik hanya boleh berasal dari `app/data/portfolio-data.ts` atau catatan pengalaman yang terverifikasi.
