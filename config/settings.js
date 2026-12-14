/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "1512";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Ayush 💗";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Masa Ini, Nanti, dan Masa Indah Lainnya",             // ← GANTI JUDUL LAGU
    artist: "Nuca",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Senyummu bisa memperbaiki hariku." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Hatiku terasa penuh karena ada dirimu." },
  { file: "img3.jpeg", caption: "Setiap detik bersamamu adalah favoritku." },
  { file: "img4.jpeg", caption: "Orang lain mencari kebahagiaan, aku menemukannya dalam dirimu." },
  { file: "img5.jpeg", caption: "Kamu mengubah hidupku yang biasa menjadi indah." },
  { file: "img6.jpeg", caption: "Hatiku paling merasa aman saat bersamamu." },
  { file: "img7.jpeg", caption: "Kalau bisa mengulang waktu, aku akan selalu memilih kita." },
  { file: "img8.jpeg", caption: "Masih orang favoritku, selalu." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "Aku ingin mengirim surat ini seperti pelaut zaman dulu — disegel, dihanyutkan, dan dipercayakan untuk sampai kepadamu.",
  "Jujur saja, hari ini adalah harimu. Semoga rasanya tenang, hangat, dan dipenuhi hal-hal kecil yang baik. Kamu benar-benar layak mendapatkan semuanya.",
  "Terima kasih sudah menjadi sosok yang membuat hari biasa terasa layak untuk dikenang. Sudut kecil di internet ini adalah caraku menyampaikannya.",
  "Apa pun yang kamu lakukan hari ini, aku berharap kamu dikelilingi orang-orang yang mencintaimu sebanyak aku mencintaimu. Selamat ulang tahun.",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Bab Pertama",
    title: "Awal Semuanya",
    text:  "Saat semuanya tiba-tiba terasa cocok dan masuk akal.",
  },
  {
    depth: "8m",
    year:  "Bab Kedua",
    title: "Hari-Hari yang Tenang",
    text:  "Hanya kita berdua dan momen sederhana yang akhirnya berarti segalanya.",
  },
  {
    depth: "16m",
    year:  "Bab Ketiga",
    title: "Melalui Badai",
    text:  "Kita pernah melewati hari-hari sulit, tetapi kita selalu menemukan jalan untuk kembali.",
  },
  {
    depth: "24m",
    year:  "Bab Keempat",
    title: "Menemukan Cahaya",
    text:  "Kamu adalah bagian paling terang dalam perjalananku, bahkan di kedalaman samudra.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini membawamu ketenangan seperti samudra dan kedalaman dalam hatimu." },
  { icon: "shell",   text: "Semoga harimu terang seperti matahari di atas air dan malammu senyaman ombak yang surut." },
  { icon: "star",    text: "Semoga setiap keinginan kecilmu datang tepat saat kamu paling membutuhkannya." },
  { icon: "compass", text: "Ke mana pun tahun ini membawamu, semoga kamu selalu kembali kepada orang-orang yang menyayangimu." },
  { icon: "anchor",  text: "Tetap rendah hati, selalu bersyukur, dan tetap menjadi dirimu yang indah saat ini." },
  { icon: "heart",   text: "Selamat ulang tahun — untuk satu tahun lagi penuh kenangan yang layak disimpan." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hai, aku baru membuka suratnya. Terima kasih sudah membuat hariku istimewa! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
