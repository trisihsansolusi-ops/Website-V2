# TAT Integra Solution — Website Corporate V2.0
Tanggal: 18 Desember 2026

## Cara preview
Ekstrak seluruh file ZIP ke folder baru. Klik index.html (buka menggunakan browser Chrome/Edge/Firefox). Semua halaman, foto, logo, font, stylesheet dan JavaScript tersedia secara lokal. Tidak memerlukan database, PHP, Node atau CDN. Tautan WhatsApp/telepon/Maps dan website eksternal memerlukan jaringan/aplikasi terkait.

## Update GitHub Pages (rekomendasi karena V1 sudah berjalan)
1. Backup repository/branch V1 terlebih dahulu (mis. tag v1.0 atau unduh ZIP dari GitHub).
2. Buka repository tempat situs V1 dipublikasikan. Buka Settings > Pages dan periksa sumber penerbitan yang sudah aktif: branch dan folder (root atau /docs).
3. Pindahkan **isi** ZIP ke folder publikasi yang sama, bukan folder ZIP induk. Pastikan index.html dan folder assets berada berdampingan di lokasi publikasi. Sertakan file .nojekyll. Jangan mengubah CNAME atau pengaturan domain yang sudah digunakan. Jangan hapus repositori.
4. Commit perubahan sebagai V2.0; push ke branch penerbitan (atau upload file melalui antarmuka GitHub, dengan struktur folder tetap).
5. Tunggu workflow Pages yang sudah digunakan selesai. Buka URL Pages, lakukan hard-refresh. Cek menu, lima pilar, artikel, tampilan ponsel, lalu uji WhatsApp dengan pesan percobaan yang Anda kirim sendiri.
Karena semua tautan internal relatif, situs juga cocok untuk GitHub Project Pages di /nama-repo/.

## Hostinger atau Rumahweb
Upload isi ZIP ke document root domain yang dipilih (sering public_html), bukan ke subfolder baru. Gunakan File Manager atau SFTP sesuai fasilitas paket. Backup V1, ekstrak file, cek SSL/HTTPS, lalu uji situs. Tidak ada dependensi server. Untuk domain nyata, siapkan canonical dan sitemap.xml dengan URL final, kebijakan privasi final, Search Console serta email domain. Jangan menambahkan domain contoh sebagai URL canonical.

## Struktur
index.html: homepage, About/Vision/Mission, profil Managing Partner, portofolio kompetensi, strategic partners.
layanan.html: overview lima pilar, metode kerja.
finance.html, audit.html, tax.html, legal.html, digital.html: halaman service khusus.
industri.html: fokus industri.
insight.html: lima artikel awal dengan filter kategori.
kontak.html: alamat, telepon, Maps, formulir WhatsApp.
privasi.html: informasi penggunaan data.
assets/style.css: visual, responsive layout, warna, tipografi.
assets/main.js: menu, pencarian, filter, konsultasi, tahun.
assets/img/: WebP lokal.
assets/brand/: logo SVG vektor (primary, horizontal, icon, negative, mono).
assets/fonts/: Montserrat, Inter dan lisensi OFL.

## Cara maintenance
- Edit teks langsung pada masing-masing HTML, dengan editor kode. Semua halaman statis dapat di-host apa adanya.
- Jika nomor kontak berubah, ganti 6282122249063 pada seluruh HTML dan assets/main.js, serta format nomor tampilan. Layanan select menyesuaikan URL query ?layanan=legal, finance, audit, tax atau digital.
- Formulir hanya membuat draf dan tautan. Pengunjung harus menekan tombol "Buka WhatsApp untuk mengirim" dan mengirim sendiri melalui aplikasi. Tidak ada pesan otomatis atau database.
- Untuk menambah artikel: duplikasi article di insight.html, beri ID unik dan data-category yang sesuai, tambahkan record di assets/main.js agar dapat dicari.
- Untuk mengganti foto: gunakan nama file yang sama dalam assets/img dan ukuran yang sesuai. Foto stok ilustratif di situs ini dibuat untuk TAT; jangan menyatakan mereka anggota tim.
- Untuk logo Visi 360: saat ini nama tipografis sementara, bukan logo resmi. Ganti elemen partner-word di index.html dengan img aset logo resmi setelah diterima.
- Untuk logo mitra lain: versi sekarang berasal dari dokumen laporan publik/resolusi terbatas (BAMS, Budiandru) dan screenshot WhatsApp yang diberikan (YDS). Ganti dengan master logo mitra resmi PNG transparan/SVG saat tersedia. Pastikan izin penggunaan merek dan foto sebelum publikasi.
- Logo master TAT dibuat ulang secara vektor dari raster brand board terpilih; versi flat navy/gold bukan file asli desain sebelumnya. Validasi proporsi, tipografi, detail simbol, dan warna sebelum pencetakan/pendaftaran merek.

## Data yang digunakan dan batasan
- Rancangan 15 slide company profile yang telah dibahas dan business plan sebelumnya. Berkas PPTX final tidak ditemukan; layanan menggunakan teks rancangan dan breakdown business plan. Sinkronkan lagi setelah deck final tersedia.
- CV TOTO IRIYANTO.doc: profil pengalaman profesional dan foto. Data privat, alamat rumah, kontak pribadi, agama, status keluarga dan kegiatan politik tidak dipublikasikan. Jabatan komisaris/auditor disebut berdasarkan CV, bukan verifikasi status terkini. Portofolio kompetensi adalah pengalaman individu sebelum TAT, bukan daftar klien TAT.
- Perlindungan Hukum untuk Anda.docx: konsultasi, litigasi/non-litigasi, perizinan, legal assistance, in-house lawyer, legal audit, legal compliance/digital evidence, konsultasi dokumen transaksi, dan fasilitas komersial melalui pihak berwenang. Penerimaan pembayaran kripto, diskonto instrumen spesifik, dan loyalty financing tidak dibuat sebagai penawaran TAT sebelum verifikasi legal/regulasi, model kerja sama dan izin. Tidak ada jaminan pembiayaan/transfer.
- Alamat, PIC, telepon dan daftar empat strategic partners sesuai arahan pengguna. Konfirmasi apakah badan usaha/brand publik tetap TAT Integra Solution dan nama kantor TAT Integra Consulting; sementara nama kantor digunakan pada kontak, brand utama tetap TAT Integra Solution.
- Email/domain aktual belum diberikan; tidak diada-adakan.
- Referensi desain: KPMG, EY, PwC, Deloitte, khususnya editorial hero, navigasi layanan, fokus industri dan insight. Komposisi, teks dan branding TAT berbeda; bukan salinan situs mereka.
- Sebelum publikasi: review profesional/perizinan, izin logo dan foto, jabatan profil, kebijakan privasi, kontak dan domain. Belum dipasang ke repo GitHub user.

## Sumber aset mitra (untuk tim internal)
KAP BAMS: logo dicuplik pada laporan auditor publik, halaman 7:
https://indobogasukses.com/wp-content/uploads/2026/10/Audit-Report-IBS-31-Desember-2024-Konsol.pdf#page=7
Identitas KAP: https://kap-bams.id/tentang.php
KAP Budiandru dan Rekan: logo dicuplik pada laporan auditor publik, halaman 24:
https://sungaipenuhkota.go.id/storage/upload/dokumen/ccl8J6Z11oc35vwESGs08RzDyuqRwinemeN4V0I4.pdf#page=24
YDS & Co: screenshot WhatsApp milik pengguna, 18 Des 2026.
Visi 360: nama saja, logo resmi belum didapat.
Aset visual hero dan lima pilar dibuat menggunakan image generation; semua font dan gambar disimpan dalam ZIP.
