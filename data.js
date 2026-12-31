'use strict';

/**
 * Konfigurasi kriteria analisis tulisan tangan (Grafologi).
 * Dipisahkan dari logika UI agar mudah diperbarui tanpa mengubah kode aplikasi.
 */
window.GRAPHOLOGY_CRITERIA = [
  {
    key: 'size',
    title: '1. Ukuran Tulisan (Size)',
    required: true,
    options: [
      {
        value: 'Besar',
        hint: 'Ekspresif & butuh ruang tampil',
        meaning: 'cenderung ekspresif, percaya diri, dan menyukai interaksi sosial yang luas',
      },
      {
        value: 'Sedang',
        hint: 'Seimbang & mudah beradaptasi',
        meaning: 'memiliki keseimbangan emosi yang baik, realistis, dan mudah beradaptasi',
      },
      {
        value: 'Kecil',
        hint: 'Fokus detail & analitis',
        meaning: 'cenderung fokus pada detail, teliti, analitis, dan mampu berkonsentrasi tinggi',
      },
    ],
  },
  {
    key: 'slant',
    title: '2. Kemiringan Tulisan (Slant)',
    required: true,
    options: [
      {
        value: 'Miring ke Kanan',
        hint: 'Responsif & hangat secara sosial',
        meaning: 'terbuka secara emosional, responsif terhadap sekitar, dan berorientasi ke masa depan',
      },
      {
        value: 'Tegak',
        hint: 'Logis & terkendali',
        meaning: 'mengedepankan logika, mandiri dalam mengambil keputusan, dan mampu menjaga emosi tetap stabil',
      },
      {
        value: 'Miring ke Kiri',
        hint: 'Introspektif & berhati-hati',
        meaning: 'cenderung menjaga jarak emosional, reflektif, dan berhati-hati sebelum terbuka ke orang lain',
      },
    ],
  },
  {
    key: 'pressure',
    title: '3. Tekanan Tulisan (Pressure)',
    required: true,
    options: [
      {
        value: 'Tebal (Kuat)',
        hint: 'Energi tinggi & tegas',
        meaning: 'memiliki energi kerja tinggi, ketegasan sikap, serta daya tahan emosi yang kuat',
      },
      {
        value: 'Sedang',
        hint: 'Energi stabil & fleksibel',
        meaning: 'memiliki tingkat energi yang stabil dan fleksibel dalam menghadapi tekanan tugas',
      },
      {
        value: 'Tipis (Ringan)',
        hint: 'Peka & cenderung halus',
        meaning: 'memiliki kepekaan perasaan yang tinggi, lembut, dan lebih nyaman di ritme kerja yang tenang',
      },
    ],
  },
  {
    key: 'spacing',
    title: '4. Spasi Antar Kata (Opsional)',
    required: false,
    options: [
      {
        value: 'Lebar',
        hint: 'Mandiri & menjaga privasi',
        meaning: 'menghargai ruang pribadi serta nyaman bekerja secara mandiri',
      },
      {
        value: 'Seimbang',
        hint: 'Komunikasi sosial teratur',
        meaning: 'mampu menjaga batas sosial dan komunikasi secara proporsional',
      },
      {
        value: 'Rapat',
        hint: 'Akrab & spontan',
        meaning: 'senang kedekatan sosial, spontan, dan cepat membaur dengan lingkungan baru',
      },
    ],
  },
];
