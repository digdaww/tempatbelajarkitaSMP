const MAPEL_LIST = [
  "Bahasa Indonesia",
  "Bahasa Inggris",
  "Matematika",
  "Ilmu Pengetahuan Alam",
  "Ilmu Pengetahuan Sosial",
  "Informatika"
];

const MAPEL_ICONS = {
  "Bahasa Indonesia": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2V4z"></path><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8V4z"></path></svg>`,
  "Bahasa Inggris": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><circle cx="10" cy="14" r="2.5"></circle><path d="M9 16.5L8 21l2-1 2 1-1-4.5"></path><line x1="8" y1="8" x2="15" y2="8"></line></svg>`,
  "Matematika": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17L17 3l4 4L7 21H3v-4z"></path><line x1="13" y1="7" x2="15" y2="9"></line><line x1="10" y1="10" x2="12" y2="12"></line><line x1="7" y1="13" x2="9" y2="15"></line></svg>`,
  "Ilmu Pengetahuan Alam": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"></path><path d="M10 3v6.5L5 18a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3L14 9.5V3"></path><line x1="7.5" y1="15" x2="16.5" y2="15"></line></svg>`,
  "Ilmu Pengetahuan Sosial": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="10" r="7"></circle><ellipse cx="12" cy="10" rx="3" ry="7"></ellipse><line x1="5" y1="10" x2="19" y2="10"></line><path d="M12 17v4"></path><path d="M8 21h8"></path></svg>`,
  "Informatika": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M2 20h20"></path></svg>`
};

const BAB_DATA = [
  // ================= KELAS 7 =================
  {
    id: "bin-7-01",
    kelas: 7,
    mapel: "Bahasa Indonesia",
    judul: "Teks Deskripsi dan Objek Sekitar",
    sumber: "Buku Siswa Bahasa Indonesia SMP Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["deskripsi", "pancaindra", "identifikasi", "deskripsi bagian", "objek"],
    tujuan: "Mengidentifikasi ciri teks deskripsi dan menyusun penggambaran objek secara konkret melalui cerapan pancaindra.",
    ringkasKartu: "Melukiskan objek khusus secara rinci agar pembaca seolah melihat, mendengar, atau merasakan langsung.",
    poinInti: [
      "Teks deskripsi menggambarkan objek spesifik berdasarkan pengamatan pancaindra.",
      "Struktur utama terdiri atas Identifikasi, Deskripsi Bagian, dan Simpulan/Kesan.",
      "Menggunakan kata konkret, kalimat perincian, serta majas perbandingan untuk menghidupkan gambaran."
    ],
    uraian: "Berbeda dengan narasi yang menekankan urutan konflik dan waktu, teks deskripsi memusatkan perhatian pada ciri fisik, suasana, dan karakter suatu benda, tempat, atau peristiwa sehingga pembaca memperoleh kesan mendalam.",
    rumus: "Struktur: Identifikasi -> Deskripsi Bagian -> Simpulan / Kesan",
    contoh: "Angin pantai sore berembus sejuk membawa aroma garam, sementara ombak kecil memecah pelan di tepi pasir putih.",
    flashcards: [
      { depan: "Apa fungsi bagian Identifikasi pada teks deskripsi?", belakang: "Memperkenalkan nama, lokasi, dan gambaran umum objek yang akan dideskripsikan." },
      { depan: "Bagaimana cara membedakan deskripsi dan narasi?", belakang: "Deskripsi melukiskan rincian keadaan objek; narasi menceritakan rangkaian peristiwa dan konflik tokoh." },
      { depan: "Sebutkan tiga cerapan indra dalam kalimat deskriptif", belakang: "Penglihatan (warna/bentuk), pendengaran (bunyi), dan perabaan/penciuman (tekstur/aroma)." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Ciri utama teks deskripsi yang membedakannya dari teks prosedur adalah...",
        opsi: [
          "Melukiskan ciri objek secara rinci berdasarkan pancaindra",
          "Menyajikan langkah-langkah membuat produk secara berurutan",
          "Membuktikan kebenaran hipotesis ilmiah",
          "Menyampaikan argumen pro dan kontra"
        ],
        jawaban: 0,
        pembahasan: "Teks deskripsi berfokus pada pelukisan detail objek melalui cerapan pancaindra."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan struktur teks deskripsi dari awal hingga penutup.",
        item: [
          "Identifikasi (gambaran umum objek)",
          "Deskripsi bagian (perincian unsur objek)",
          "Simpulan atau kesan umum penulis"
        ],
        pembahasan: "Urutan baku teks deskripsi adalah Identifikasi, Deskripsi Bagian, dan Simpulan/Kesan."
      },
      {
        tipe: "pg",
        pertanyaan: "Kalimat yang menonjolkan cerapan indra pendengaran adalah...",
        opsi: [
          "Gemericik air sungai terdengar jernih di balik rimbun bambu",
          "Dinding rumah tua itu dicat biru pucat",
          "Permukaan batu kali terasa licin saat diinjak",
          "Aroma melati tercium kuat di halaman"
        ],
        jawaban: 0,
        pembahasan: "Kata 'gemericik' dan 'terdengar' merujuk langsung pada indra pendengaran."
      }
    ]
  },
  {
    id: "bing-7-01",
    kelas: 7,
    mapel: "Bahasa Inggris",
    judul: "Greetings, Introductions & Daily Routines",
    sumber: "English for Nusantara SMP Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["greeting", "introduction", "daily routine", "simple present", "habit"],
    tujuan: "Memperkenalkan diri dan menceritakan rutinitas harian menggunakan Simple Present Tense.",
    ringkasKartu: "Sapaan sopan, perkenalan identitas dasar, dan pola Simple Present Tense untuk kebiasaan rutin.",
    poinInti: [
      "Simple Present Tense menyatakan kebiasaan berulang, jadwal tetap, dan fakta umum.",
      "Subjek I/You/We/They memakai Verb 1 dasar; subjek He/She/It memakai Verb 1 + -s/-es.",
      "Kalimat negatif memakai do not (don't) atau does not (doesn't) diikuti Verb 1."
    ],
    uraian: "Dalam percakapan sehari-hari, perkenalan mencakup nama, asal, usia, dan hobi, lalu dilanjutkan cerita aktivitas harian dengan keterangan frekuensi seperti always, usually, dan every morning.",
    rumus: "(+) S + V1(-s/-es) | (-) S + do/does + not + V1 | (?) Do/Does + S + V1?",
    contoh: "Nadia wakes up at 05.00 AM every day and reviews her notes before going to school.",
    flashcards: [
      { depan: "Kapan kata kerja ditambah -s/-es dalam Simple Present?", belakang: "Saat kalimat positif memakai subjek tunggal orang ketiga (He, She, It, atau nama satu orang)." },
      { depan: "Bentuk negatif dari 'She reads books every night'", belakang: "She does not (doesn't) read books every night." },
      { depan: "Tiga keterangan waktu rutin dalam Simple Present", belakang: "Every day, usually, dan always." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Choose the correct verb: 'Rafi ___ his bicycle to school every morning.'",
        opsi: ["rides", "ride", "riding", "rode"],
        jawaban: 0,
        pembahasan: "Subjek 'Rafi' (He) dalam Simple Present Tense memerlukan akhiran -s menjadi 'rides'."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan susunan perkenalan diri yang runtut dalam Bahasa Inggris.",
        item: [
          "Greeting (Hello, good morning everyone)",
          "Personal identity (My name is Dimas and I am from Boyolali)",
          "Closing expression (Nice to meet you)"
        ],
        pembahasan: "Perkenalan dimulai dari salam, diikuti identitas diri, lalu ditutup ungkapan senang berkenalan."
      },
      {
        tipe: "pg",
        pertanyaan: "Negative form of 'They study English on Monday' is...",
        opsi: [
          "They do not study English on Monday",
          "They does not study English on Monday",
          "They not studies English on Monday",
          "They did not studied English on Monday"
        ],
        jawaban: 0,
        pembahasan: "Subjek jamak 'They' menggunakan auxiliary 'do not' diikuti kata kerja bentuk pertama 'study'."
      }
    ]
  },
  {
    id: "mat-7-01",
    kelas: 7,
    mapel: "Matematika",
    judul: "Bilangan Bulat dan Operasi Hitung Campuran",
    sumber: "Matematika SMP/MTs Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["bilangan bulat", "negatif", "positif", "operasi hitung", "garis bilangan"],
    tujuan: "Membandingkan bilangan bulat dan menghitung operasi campuran secara tepat sesuai urutan prioritas.",
    ringkasKartu: "Aturan tanda perkalian/pembagian bilangan bulat dan urutan prioritas operasi campuran.",
    poinInti: [
      "Bilangan bulat terdiri atas bilangan bulat negatif, nol, dan bilangan bulat positif.",
      "Perkalian atau pembagian dua bilangan bertanda sama menghasilkan bilangan positif; berbeda tanda menghasilkan negatif.",
      "Urutan prioritas hitung: tanda kurung, perkalian/pembagian (kiri ke kanan), lalu penjumlahan/pengurangan."
    ],
    uraian: "Pada garis bilangan, semakin ke kanan nilai bilangan semakin besar dan semakin ke kiri nilainya semakin kecil. Kesalahan tersering terjadi saat mengabaikan tanda negatif sebelum mengalikan.",
    rumus: "(-) x (-) = (+) | (-) x (+) = (-) | Kurung -> Kali/Bagi -> Tambah/Kurang",
    contoh: "-14 + 6 x (-3) = -14 + (-18) = -32.",
    flashcards: [
      { depan: "Mana yang lebih besar: -12 atau -4?", belakang: "-4 lebih besar karena posisinya lebih ke kanan pada garis bilangan." },
      { depan: "Hasil dari (-36) : (-9)", belakang: "4 (positif, karena pembagian dua bilangan bertanda sama)." },
      { depan: "Urutan operasi hitung campuran", belakang: "1) Tanda kurung, 2) Perkalian & pembagian, 3) Penjumlahan & pengurangan." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Hasil dari -18 + 4 x (-5) adalah...",
        opsi: ["-38", "70", "2", "38"],
        jawaban: 0,
        pembahasan: "Kerjakan perkalian dulu: 4 x (-5) = -20. Kemudian -18 + (-20) = -38."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah menghitung 24 - (3 + 5) x 2 dari langkah pertama ke akhir.",
        item: [
          "Selesaikan dalam kurung: 3 + 5 = 8",
          "Kalikan hasilnya dengan 2: 8 x 2 = 16",
          "Kurangkan dari 24: 24 - 16 = 8"
        ],
        pembahasan: "Prioritas pertama adalah operasi di dalam kurung, dilanjutkan perkalian, lalu pengurangan."
      },
      {
        tipe: "pg",
        pertanyaan: "Suhu ruang pendingin awalnya -5 C, lalu diturunkan 7 C. Suhu ruang sekarang adalah...",
        opsi: ["-12 C", "2 C", "-2 C", "12 C"],
        jawaban: 0,
        pembahasan: "Diturunkan berarti dikurangi: -5 - 7 = -12 C."
      }
    ]
  },
  {
    id: "ipa-7-01",
    kelas: 7,
    mapel: "Ilmu Pengetahuan Alam",
    judul: "Hakikat Sains, Pengukuran, dan Besaran",
    sumber: "Ilmu Pengetahuan Alam SMP/MTs Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["besaran pokok", "besaran turunan", "satuan si", "pengukuran", "jangka sorong"],
    tujuan: "Membedakan besaran pokok dan besaran turunan serta membaca hasil pengukuran dalam satuan SI.",
    ringkasKartu: "Tujuh besaran pokok Sistem Internasional, besaran turunan, dan ketelitian alat ukur.",
    poinInti: [
      "Mengukur adalah membandingkan besaran yang diukur dengan besaran sejenis sebagai satuan baku.",
      "Tujuh besaran pokok SI: panjang (m), massa (kg), waktu (s), suhu (K), kuat arus (A), intensitas cahaya (cd), jumlah zat (mol).",
      "Besaran turunan diturunkan dari besaran pokok, misalnya luas, volume, kecepatan, dan massa jenis."
    ],
    uraian: "Penggunaan Satuan Internasional (SI) menjaga hasil pengamatan ilmiah tetap seragam di seluruh dunia. Pemilihan alat ukur disesuaikan dengan objek, seperti jangka sorong untuk diameter pipa kecil.",
    rumus: "Kecepatan v = s / t (m/s) | Massa jenis rho = m / V (kg/m3)",
    contoh: "Sebuah balok bermassa 400 g (0,4 kg) dengan volume 0,0002 m3 memiliki massa jenis 2.000 kg/m3.",
    flashcards: [
      { depan: "Apa perbedaan besaran pokok dan besaran turunan?", belakang: "Besaran pokok satuannya ditetapkan mandiri; besaran turunan diturunkan dari kombinasi besaran pokok." },
      { depan: "Satuan SI untuk suhu dan waktu", belakang: "Suhu dalam Kelvin (K) dan waktu dalam sekon (s)." },
      { depan: "Kegunaan rahang atas jangka sorong", belakang: "Mengukur diameter bagian dalam suatu benda berongga." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Kelompok berikut yang seluruhnya merupakan besaran pokok adalah...",
        opsi: [
          "Panjang, massa, waktu, dan suhu",
          "Luas, volume, gaya, dan kecepatan",
          "Massa, energi, suhu, dan daya",
          "Panjang, percepatan, waktu, dan tekanan"
        ],
        jawaban: 0,
        pembahasan: "Panjang, massa, waktu, dan suhu termasuk dalam 7 besaran pokok SI."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan tahapan metode ilmiah dalam penyelidikan IPA.",
        item: [
          "Melakukan observasi dan merumuskan masalah",
          "Menyusun hipotesis dan merancang percobaan",
          "Menganalisis data dan menarik kesimpulan"
        ],
        pembahasan: "Metode ilmiah berawal dari observasi/masalah, hipotesis & eksperimen, lalu analisis & kesimpulan."
      },
      {
        tipe: "pg",
        pertanyaan: "Alat ukur yang paling sesuai untuk mengukur diameter dalam cincin adalah...",
        opsi: ["Jangka sorong", "Mistar plastik", "Neraca lengan", "Termometer"],
        jawaban: 0,
        pembahasan: "Jangka sorong memiliki rahang dalam khusus untuk mengukur diameter bagian dalam."
      }
    ]
  },
  {
    id: "ips-7-01",
    kelas: 7,
    mapel: "Ilmu Pengetahuan Sosial",
    judul: "Lokasi, Ruang, dan Interaksi Antarruang",
    sumber: "Ilmu Pengetahuan Sosial SMP/MTs Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["lokasi absolut", "lokasi relatif", "ruang", "interaksi antarruang", "koordinat"],
    tujuan: "Membedakan lokasi absolut dan relatif serta menjelaskan syarat terjadinya interaksi antarruang.",
    ringkasKartu: "Konsep lokasi astronomis vs geografis dan tiga syarat terjadinya interaksi antarwilayah.",
    poinInti: [
      "Lokasi absolut ditentukan oleh garis lintang dan garis bujur sehingga bersifat tetap.",
      "Lokasi relatif ditentukan oleh kondisi wilayah di sekitarnya sehingga sifatnya dinamis.",
      "Interaksi antarruang dipengaruhi saling melengkapi (complementarity), kesempatan antara, dan kemudahan transfer."
    ],
    uraian: "Perbedaan potensi alam antarwilayah—misalnya daerah pegunungan penghasil sayuran dan pesisir penghasil ikan—mendorong arus perdagangan, mobilitas penduduk, dan pertukaran informasi.",
    rumus: "Lokasi Absolut = Lintang & Bujur | Lokasi Relatif = Posisi terhadap lingkungan sekitar",
    contoh: "Letak astronomis Indonesia pada 6 LU - 11 LS dan 95 BT - 141 BT merupakan lokasi absolut.",
    flashcards: [
      { depan: "Mengapa lokasi absolut tidak berubah?", belakang: "Karena mengacu pada sistem koordinat garis lintang dan garis bujur bumi yang tetap." },
      { depan: "Apa yang dimaksud saling melengkapi antarruang?", belakang: "Kondisi dua wilayah memiliki surplus komoditas berbeda sehingga saling bertukar kebutuhan." },
      { depan: "Faktor kemudahan transfer (transferability)", belakang: "Kelancaran sarana transportasi, biaya angkut, dan infrastruktur penghubung antarwilayah." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Letak suatu wilayah berdasarkan koordinat garis lintang dan garis bujur disebut...",
        opsi: ["Lokasi absolut", "Lokasi relatif", "Jarak ekonomi", "Aglomerasi"],
        jawaban: 0,
        pembahasan: "Koordinat lintang dan bujur menunjukkan lokasi absolut yang bersifat tetap."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan komponen membaca peta dari judul hingga penafsiran jarak.",
        item: [
          "Membaca judul peta dan orientasi arah mata angin",
          "Memahami simbol wilayah pada kotak legenda",
          "Menghitung jarak sebenarnya menggunakan skala peta"
        ],
        pembahasan: "Pahami topik dan arah peta dulu, kenali simbol legenda, baru hitung jarak memakai skala."
      },
      {
        tipe: "pg",
        pertanyaan: "Wilayah A surplus beras dan Wilayah B surplus ikan sehingga terjadi perdagangan. Kondisi ini disebut...",
        opsi: ["Saling melengkapi", "Kesempatan antara", "Isolasi wilayah", "Sentralisasi"],
        jawaban: 0,
        pembahasan: "Perbedaan komoditas surplus memicu interaksi saling melengkapi (regional complementarity)."
      }
    ]
  },
  {
    id: "inf-7-01",
    kelas: 7,
    mapel: "Informatika",
    judul: "Berpikir Komputasional dan Algoritma Dasar",
    sumber: "Informatika SMP/MTs Kelas VII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["dekomposisi", "pengenalan pola", "abstraksi", "algoritma", "komputasional"],
    tujuan: "Menerapkan empat fondasi berpikir komputasional dalam memecahkan persoalan sehari-hari.",
    ringkasKartu: "Empat pilar berpikir komputasional: dekomposisi, pengenalan pola, abstraksi, dan algoritma.",
    poinInti: [
      "Dekomposisi memecah masalah besar menjadi bagian-bagian kecil yang mudah ditangani.",
      "Pengenalan pola mencari kesamaan atau keteraturan antar-masalah.",
      "Abstraksi menyaring informasi inti dan mengabaikan detail yang tidak relevan, lalu algoritma menyusun langkah penyelesaiannya."
    ],
    uraian: "Berpikir komputasional melatih cara merumuskan masalah secara terstruktur sehingga solusinya dapat dijalankan baik oleh manusia maupun komputer secara efisien.",
    rumus: "4 Pilar: Dekomposisi + Pengenalan Pola + Abstraksi + Algoritma",
    contoh: "Saat merancang jadwal belajar ujian, membagi materi per mata pelajaran adalah dekomposisi.",
    flashcards: [
      { depan: "Apa tujuan utama Abstraksi?", belakang: "Memfokuskan perhatian pada data penting dan mengabaikan detail yang tidak memengaruhi solusi." },
      { depan: "Definisi singkat Algoritma", belakang: "Urutan langkah logis, sistematis, dan berhingga untuk menyelesaikan suatu tugas." },
      { depan: "Contoh Dekomposisi saat membuat aplikasi web", belakang: "Memecah pengerjaan menjadi struktur HTML, gaya CSS, data bab, dan logika kuis." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Proses menyaring detail yang tidak penting agar fokus pada inti masalah disebut...",
        opsi: ["Abstraksi", "Dekomposisi", "Pengenalan pola", "Simulasi"],
        jawaban: 0,
        pembahasan: "Abstraksi menyederhanakan masalah dengan mempertahankan informasi yang relevan saja."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan penerapan berpikir komputasional dari penguraian masalah sampai langkah solusi.",
        item: [
          "Dekomposisi: memecah masalah besar menjadi sub-masalah",
          "Pengenalan pola & abstraksi: menemukan aturan inti",
          "Algoritma: menyusun urutan langkah penyelesaian"
        ],
        pembahasan: "Masalah dipecah dulu, dikenali pola/intinya, lalu disusun langkah algoritmanya."
      },
      {
        tipe: "pg",
        pertanyaan: "Syarat mutlak sebuah algoritma yang baik adalah...",
        opsi: [
          "Langkahnya jelas dan memiliki titik berhenti (berhingga)",
          "Menggunakan bahasa pemrograman yang paling rumit",
          "Berjalan terus tanpa pernah selesai",
          "Tidak memerlukan masukan apa pun"
        ],
        jawaban: 0,
        pembahasan: "Algoritma harus terdefinisi jelas dan berhenti setelah mencapai hasil."
      }
    ]
  },

  // ================= KELAS 8 =================
  {
    id: "bin-8-01",
    kelas: 8,
    mapel: "Bahasa Indonesia",
    judul: "Iklan, Slogan, dan Poster",
    sumber: "Buku Siswa Bahasa Indonesia SMP Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["iklan", "slogan", "poster", "persuasif", "ajakan"],
    tujuan: "Membedakan fungsi iklan, slogan, dan poster serta merancang pesan persuasif yang efektif.",
    ringkasKartu: "Perbedaan karakteristik teks, visual, dan fungsi persuasif antara iklan, slogan, dan poster.",
    poinInti: [
      "Iklan memadukan gambar, kata-kata, dan gerak/suara untuk menawarkan barang, jasa, atau layanan masyarakat.",
      "Slogan mengutamakan kalimat singkat, padat, dan berirama untuk menanamkan prinsip atau semangat.",
      "Poster memadukan visual kuat dan teks ringkas di media tempel/digital agar mudah dibaca sekilas."
    ],
    uraian: "Ketiganya sama-sama bersifat persuasif (mengajak), tetapi berbeda pada penekanan mediumnya: slogan bertumpu pada kekuatan kata-kata singkat, sedangkan poster bertumpu pada keseimbangan ilustrasi dan pesan inti.",
    rumus: "Iklan = Teks + Visual + Audio/Gerak | Slogan = Kalimat Prinsip Singkat | Poster = Visual + Pesan Inti",
    contoh: "Slogan 'Hemat Energi, Selamatkan Bumi' menanamkan kesadaran lingkungan lewat frasa ringkas.",
    flashcards: [
      { depan: "Apa ciri khas utama Slogan?", belakang: "Kalimat pendek, padat, mudah diingat, dan tidak bergantung pada gambar utama." },
      { depan: "Mengapa teks pada poster harus ringkas?", belakang: "Agar pesan utamanya langsung tertangkap pembaca dalam waktu singkat dari jarak pandang tertentu." },
      { depan: "Tujuan iklan layanan masyarakat", belakang: "Mengajak masyarakat peduli pada isu sosial, kesehatan, atau lingkungan (non-komersial)." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Kalimat pendek yang mudah diingat untuk menanamkan semangat atau prinsip tertentu tanpa gambar utama disebut...",
        opsi: ["Slogan", "Resensi", "Laporan observasi", "Teks eksplanasi"],
        jawaban: 0,
        pembahasan: "Slogan berupa semboyan ringkas yang menonjolkan kekuatan rangkaian kata."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan tahapan merancang poster edukasi sekolah dari awal hingga siap pasang.",
        item: [
          "Menentukan topik dan target pembaca poster",
          "Merumuskan kalimat ajakan singkat dan memilih ilustrasi",
          "Mengatur kontras warna dan menguji keterbacaan teks"
        ],
        pembahasan: "Tentukan tujuan/sasaran dulu, susun teks dan visual, lalu uji keterbacaan."
      },
      {
        tipe: "pg",
        pertanyaan: "Kalimat berikut yang paling tepat digunakan sebagai slogan literasi adalah...",
        opsi: [
          "Satu Buku Sejuta Ilmu, Rajin Membaca Pangkal Maju",
          "Perpustakaan dibuka pukul 07.30 sampai 14.00 WIB",
          "Buku paket dikembalikan ke rak setelah selesai dibaca",
          "Jumlah koleksi buku tahun ini meningkat dua puluh persen"
        ],
        jawaban: 0,
        pembahasan: "Pilihan pertama berirama, padat, dan membangkitkan semangat membaca."
      }
    ]
  },
  {
    id: "bing-8-01",
    kelas: 8,
    mapel: "Bahasa Inggris",
    judul: "Recount Text (Sharing Past Experiences)",
    sumber: "English for Nusantara SMP Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["recount text", "simple past", "orientation", "events", "re-orientation"],
    tujuan: "Menyusun dan memahami cerita pengalaman masa lampau sesuai struktur recount text.",
    ringkasKartu: "Struktur Orientation-Events-Reorientation dan penggunaan Simple Past Tense (Verb 2).",
    poinInti: [
      "Recount text menceritakan kembali peristiwa atau pengalaman yang telah terjadi di masa lalu secara kronologis.",
      "Strukturnya meliputi Orientation (latar tokoh, waktu, tempat), Events (urutan kejadian), dan Re-orientation (kesan/penutup).",
      "Menggunakan Simple Past Tense (Verb 2) dan kata hubung urutan waktu seperti first, then, after that, finally."
    ],
    uraian: "Penggunaan Verb 2 (seperti went, saw, visited, learned) menandai bahwa seluruh rangkaian peristiwa sudah selesai dilakukan sebelum waktu bercerita.",
    rumus: "Struktur: Orientation -> Events -> Re-orientation | (+) S + V2 | (-) S + did not + V1",
    contoh: "Last Sunday, my friends and I visited the museum. First, we explored the gallery, and finally we took a group photo.",
    flashcards: [
      { depan: "Apa isi bagian Orientation dalam recount text?", belakang: "Pengenalan siapa yang terlibat, di mana, dan kapan peristiwa terjadi." },
      { depan: "Bentuk Verb 2 dari go, see, dan take", belakang: "Went, saw, dan took." },
      { depan: "Fungsi Re-orientation", belakang: "Menutup cerita dengan rangkuman atau perasaan/kesan penulis terhadap peristiwa." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Which sentence uses the correct Simple Past Tense?",
        opsi: [
          "We explored the botanical garden yesterday.",
          "We explores the botanical garden yesterday.",
          "We are exploring the botanical garden yesterday.",
          "We will explore the botanical garden yesterday."
        ],
        jawaban: 0,
        pembahasan: "Keterangan 'yesterday' memerlukan Verb 2 yaitu 'explored'."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan struktur generik recount text dari awal sampai akhir.",
        item: [
          "Orientation (pengenalan latar waktu dan tempat)",
          "Events (rangkaian peristiwa berurutan)",
          "Re-orientation (penutup dan kesan)"
        ],
        pembahasan: "Recount text disusun berurutan dari Orientation, Events, hingga Re-orientation."
      },
      {
        tipe: "pg",
        pertanyaan: "Kata penghubung urutan kejadian yang tepat di awal kalimat terakhir adalah...",
        opsi: ["Finally", "However", "Unless", "Whereas"],
        jawaban: 0,
        pembahasan: "'Finally' menandai tahap akhir dari rangkaian kejadian."
      }
    ]
  },
  {
    id: "mat-8-01",
    kelas: 8,
    mapel: "Matematika",
    judul: "Teorema Pythagoras dan Sistem Persamaan Linear",
    sumber: "Matematika SMP/MTs Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["pythagoras", "hipotenusa", "siku-siku", "spldv", "eliminasi", "substitusi"],
    tujuan: "Menghitung panjang sisi segitiga siku-siku dengan Teorema Pythagoras dan menyelesaikan SPLDV.",
    ringkasKartu: "Hubungan kuadrat sisi segitiga siku-siku (c^2 = a^2 + b^2) dan metode penyelesaian SPLDV.",
    poinInti: [
      "Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa) sama dengan jumlah kuadrat dua sisi siku-sikunya.",
      "Tripel Pythagoras dasar seperti (3, 4, 5), (5, 12, 13), dan (8, 15, 17) mempercepat perhitungan.",
      "SPLDV diselesaikan dengan metode eliminasi (menghilangkan satu variabel) dan substitusi."
    ],
    uraian: "Sisi miring (hipotenusa) selalu merupakan sisi terpanjang dan berada tepat di hadapan sudut 90 derajat. Pastikan mengidentifikasi sisi miring lebih dulu sebelum memasukkan angka ke rumus.",
    rumus: "c^2 = a^2 + b^2 | a = akar(c^2 - b^2) | SPLDV: ax + by = p",
    contoh: "Jika sisi siku-siku 9 cm dan 12 cm, maka sisi miring c = akar(81 + 144) = akar(225) = 15 cm.",
    flashcards: [
      { depan: "Di mana letak hipotenusa pada segitiga siku-siku?", belakang: "Tepat di depan sudut siku-siku (90 derajat) dan merupakan sisi terpanjang." },
      { depan: "Sebutkan dua contoh tripel Pythagoras", belakang: "(3, 4, 5) dan (5, 12, 13)." },
      { depan: "Langkah metode substitusi pada SPLDV", belakang: "Nyatakan satu variabel ke bentuk variabel lain, lalu masukkan ke persamaan kedua." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Panjang sisi siku-siku segitiga adalah 6 cm dan 8 cm. Panjang hipotenusanya adalah...",
        opsi: ["10 cm", "14 cm", "12 cm", "48 cm"],
        jawaban: 0,
        pembahasan: "c = akar(6^2 + 8^2) = akar(36 + 64) = akar(100) = 10 cm."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah menghitung salah satu sisi siku-siku (a) jika diketahui hipotenusa c = 13 dan b = 5.",
        item: [
          "Tuliskan rumus a^2 = c^2 - b^2",
          "Hitung selisih kuadrat: 13^2 - 5^2 = 169 - 25 = 144",
          "Tarik akar kuadrat: a = akar(144) = 12"
        ],
        pembahasan: "Kurangkan kuadrat hipotenusa dengan kuadrat sisi siku-siku yang diketahui, lalu akarkan."
      },
      {
        tipe: "pg",
        pertanyaan: "Nilai x yang memenuhi x + y = 10 dan x - y = 4 adalah...",
        opsi: ["7", "3", "6", "14"],
        jawaban: 0,
        pembahasan: "Jumlahkan kedua persamaan: 2x = 14 -> x = 7."
      }
    ]
  },
  {
    id: "ipa-8-01",
    kelas: 8,
    mapel: "Ilmu Pengetahuan Alam",
    judul: "Usaha, Energi, Getaran, dan Gelombang",
    sumber: "Ilmu Pengetahuan Alam SMP/MTs Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["usaha", "energi", "pesawat sederhana", "getaran", "gelombang", "frekuensi"],
    tujuan: "Menghitung usaha, frekuensi, periode, serta cepat rambat gelombang dalam fenomena fisika.",
    ringkasKartu: "Konsep usaha mekanik (W = F x s) dan besaran getaran-gelombang (T, f, v).",
    poinInti: [
      "Usaha terjadi apabila gaya menyebabkan benda berpindah searah gaya (W = F x s).",
      "Frekuensi (f) adalah banyaknya getaran per sekon; periode (T) adalah waktu untuk satu getaran penuh.",
      "Cepat rambat gelombang merupakan hasil kali panjang gelombang dan frekuensinya."
    ],
    uraian: "Jika seseorang mendorong tembok dengan gaya besar tetapi tembok tidak berpindah (s = 0), maka menurut fisika usaha yang dilakukan bernilai nol Joule.",
    rumus: "W = F x s | f = n / t | T = t / n = 1 / f | v = lambda x f",
    contoh: "Gelombang dengan panjang gelombang 2 m dan frekuensi 12 Hz merambat dengan kelajuan v = 2 x 12 = 24 m/s.",
    flashcards: [
      { depan: "Kapan usaha (W) bernilai nol meski gaya diberikan?", belakang: "Ketika perpindahan benda bernilai nol (benda tidak bergeser)." },
      { depan: "Hubungan antara frekuensi (f) dan periode (T)", belakang: "Saling berkebalikan: f = 1 / T dan T = 1 / f." },
      { depan: "Perbedaan arah getar gelombang transversal dan longitudinal", belakang: "Transversal tegak lurus arah rambat; longitudinal sejajar arah rambat." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Gaya sebesar 30 N memindahkan kotak sejauh 5 m searah gaya. Usaha yang dilakukan adalah...",
        opsi: ["150 Joule", "6 Joule", "35 Joule", "25 Joule"],
        jawaban: 0,
        pembahasan: "W = F x s = 30 x 5 = 150 Joule."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah mencari cepat rambat gelombang jika diketahui 20 getaran dalam 4 s dan panjang gelombang 3 m.",
        item: [
          "Hitung frekuensi: f = 20 / 4 = 5 Hz",
          "Gunakan rumus cepat rambat: v = lambda x f",
          "Hitung hasil akhir: v = 3 x 5 = 15 m/s"
        ],
        pembahasan: "Cari frekuensi terlebih dahulu dari jumlah getaran dibagi waktu, lalu kalikan dengan panjang gelombang."
      },
      {
        tipe: "pg",
        pertanyaan: "Jika periode getaran sebuah bandul adalah 0,25 sekon, maka frekuensinya adalah...",
        opsi: ["4 Hz", "0,25 Hz", "2,5 Hz", "25 Hz"],
        jawaban: 0,
        pembahasan: "f = 1 / T = 1 / 0,25 = 4 Hz."
      }
    ]
  },
  {
    id: "ips-8-01",
    kelas: 8,
    mapel: "Ilmu Pengetahuan Sosial",
    judul: "Mobilitas Sosial dan Pluralitas Masyarakat",
    sumber: "Ilmu Pengetahuan Sosial SMP/MTs Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["mobilitas sosial", "vertikal", "horizontal", "saluran mobilitas", "pluralitas"],
    tujuan: "Membedakan bentuk mobilitas sosial dan menganalisis saluran mobilitas dalam masyarakat majemuk.",
    ringkasKartu: "Bentuk mobilitas horizontal/vertikal, saluran mobilitas, serta faktor pendorong dan penghambat.",
    poinInti: [
      "Mobilitas sosial adalah perpindahan posisi individu atau kelompok dari satu lapisan sosial ke lapisan lain.",
      "Mobilitas horizontal bersifat setara; mobilitas vertikal naik meningkatkan status, sedangkan vertikal turun menurunkan status.",
      "Pendidikan dan organisasi profesi merupakan saluran utama mobilitas sosial vertikal naik."
    ],
    uraian: "Dalam masyarakat yang majemuk, mobilitas sosial terjadi secara dinamis. Kemudahan akses pendidikan dan keterampilan membuka peluang peningkatan kesejahteraan lintas generasi.",
    rumus: "Bentuk: Horizontal (setara) | Vertikal Naik (social climbing) | Vertikal Turun (social sinking)",
    contoh: "Seorang guru mata pelajaran yang diangkat menjadi kepala sekolah mengalami mobilitas vertikal naik.",
    flashcards: [
      { depan: "Contoh mobilitas sosial horizontal", belakang: "Kepala cabang bank di kota A dipindah menjadi kepala cabang bank setingkat di kota B." },
      { depan: "Mengapa pendidikan disebut social elevator?", belakang: "Karena pendidikan membekali pengetahuan dan kualifikasi untuk meraih status pekerjaan lebih tinggi." },
      { depan: "Dua faktor penghambat mobilitas sosial", belakang: "Kemiskinan struktural dan diskriminasi akses." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Mutasi jabatan manajer pemasaran di cabang Surabaya menjadi manajer pemasaran di cabang Semarang termasuk...",
        opsi: ["Mobilitas sosial horizontal", "Mobilitas vertikal naik", "Mobilitas vertikal turun", "Konflik antarkelas"],
        jawaban: 0,
        pembahasan: "Tingkat kedudukannya tetap setara sebagai manajer pemasaran, hanya berpindah lokasi."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan alur mobilitas vertikal naik melalui jalur pendidikan dan profesi.",
        item: [
          "Menyelesaikan pendidikan dan menguasai kompetensi bidang",
          "Mengikuti seleksi kerja dan membangun rekam jejak kinerja",
          "Mendapat promosi jabatan dan peningkatan status sosial"
        ],
        pembahasan: "Pendidikan dan kompetensi membuka jalan karier, kinerja baik mendorong promosi jabatan."
      },
      {
        tipe: "pg",
        pertanyaan: "Saluran mobilitas sosial yang berperan langsung meningkatkan kompetensi akademik siswa adalah...",
        opsi: ["Lembaga pendidikan", "Lembaga pemasyarakatan", "Komunitas hobi", "Sistem kasta tertutup"],
        jawaban: 0,
        pembahasan: "Sekolah dan perguruan tinggi merupakan saluran resmi mobilitas melalui jalur pendidikan."
      }
    ]
  },
  {
    id: "inf-8-01",
    kelas: 8,
    mapel: "Informatika",
    judul: "Algoritma, Pemrograman, dan Struktur Kontrol",
    sumber: "Informatika SMP/MTs Kelas VIII Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["variabel", "percabangan", "perulangan", "if-else", "loop", "pemrograman"],
    tujuan: "Menyusun logika percabangan bersyarat dan perulangan terstruktur dalam pemrograman dasar.",
    ringkasKartu: "Penggunaan variabel, percabangan kondisional (if-else), dan iterasi (loop) dalam program.",
    poinInti: [
      "Variabel menyimpan nilai data yang dapat berubah selama program berjalan.",
      "Percabangan (if-else) memilih blok instruksi berdasarkan syarat bernilai benar atau salah.",
      "Perulangan (loop) mengeksekusi blok instruksi secara berulang selama kondisi terpenuhi."
    ],
    uraian: "Dengan memadukan variabel, percabangan, dan perulangan, sebuah program mampu memproses ratusan data secara otomatis tanpa menulis instruksi satu per satu.",
    rumus: "JIKA (kondisi) MAKA aksi_1 SELAIN_ITU aksi_2 | ULANGI SELAMA (syarat_benar)",
    contoh: "Jika skor >= 75 maka status = 'Tuntas', selain itu status = 'Remedial'.",
    flashcards: [
      { depan: "Apa fungsi variabel dalam program?", belakang: "Wadah penyimpanan data sementara di memori yang diberi nama pengenal." },
      { depan: "Kapan percabangan if-else dibutuhkan?", belakang: "Saat program harus mengambil keputusan berbeda berdasarkan suatu kondisi logika." },
      { depan: "Risiko perulangan tanpa syarat berhenti", belakang: "Terjadi infinite loop yang membuat program macet/berjalan terus." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Struktur kontrol yang menjalankan aksi berbeda bergantung pada benar atau salahnya suatu syarat disebut...",
        opsi: ["Percabangan (kondisional)", "Pengurutan array", "Komentar baris", "Kompresi berkas"],
        jawaban: 0,
        pembahasan: "Percabangan mengevaluasi ekspresi kondisi untuk menentukan jalur instruksi."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan logika program menghitung rata-rata nilai dari 4 mata pelajaran.",
        item: [
          "Baca keempat nilai dan simpan ke dalam variabel",
          "Jumlahkan keempat nilai tersebut ke variabel total",
          "Bagi total dengan 4 lalu tampilkan hasilnya"
        ],
        pembahasan: "Ambil input dulu, hitung jumlah total, baru bagi dengan banyaknya data."
      },
      {
        tipe: "pg",
        pertanyaan: "Pada aturan 'JIKA suhu > 30 MAKA nyalakan kipas', apa yang terjadi jika suhu bernilai 27?",
        opsi: [
          "Perintah nyalakan kipas tidak dijalankan",
          "Kipas menyala dua kali lebih cepat",
          "Program mengalami error sintaks",
          "Suhu otomatis diubah menjadi 31"
        ],
        jawaban: 0,
        pembahasan: "Karena 27 > 30 bernilai salah (false), blok aksi di dalam JIKA dilewati."
      }
    ]
  },

  // ================= KELAS 9 =================
  {
    id: "bin-9-01",
    kelas: 9,
    mapel: "Bahasa Indonesia",
    judul: "Teks Argumentasi dan Tanggapan Kritis",
    sumber: "Buku Siswa Bahasa Indonesia SMP Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["argumentasi", "tanggapan", "tesis", "fakta", "opini", "bukti"],
    tujuan: "Menyusun pendapat yang logis dengan dukungan data faktual serta menyampaikan tanggapan secara santun.",
    ringkasKartu: "Membedakan fakta dan opini serta menyusun struktur argumen yang logis dan santun.",
    poinInti: [
      "Teks argumentasi bertujuan meyakinkan pembaca dengan alasan logis dan bukti nyata.",
      "Fakta adalah keadaan yang benar-benar terjadi dan dapat diverifikasi; opini adalah pandangan/penilaian.",
      "Tanggapan kritis disampaikan secara objektif, santun, dan disertai solusi."
    ],
    uraian: "Argumen yang kuat tidak cukup hanya menyatakan setuju atau tidak setuju, melainkan wajib menyertakan alasan rasional dan data pendukung yang relevan.",
    rumus: "Struktur Argumentasi: Tesis (Pernyataan Pendapat) -> Rangkaian Argumen & Bukti -> Penegasan Ulang",
    contoh: "Pengurangan plastik sekali pakai di kantin sekolah efektif menekan volume sampah harian hingga 40% berdasarkan catatan kebersihan.",
    flashcards: [
      { depan: "Apa perbedaan utama fakta dan opini?", belakang: "Fakta dapat dibuktikan kebenarannya secara objektif; opini berisi penilaian atau perkiraan seseorang." },
      { depan: "Isi bagian Tesis dalam teks argumentasi", belakang: "Pernyataan sikap atau sudut pandang utama penulis terhadap isu yang dibahas." },
      { depan: "Etika menyampaikan sanggahan/tanggapan", belakang: "Gunakan bahasa santun, fokus pada gagasan (bukan menyerang pribadi), dan sertakan alasan." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Kalimat yang merupakan fakta dalam paragraf argumentasi adalah...",
        opsi: [
          "Berdasarkan data perpustakaan, peminjaman buku naik 25% bulan ini",
          "Menurut saya membaca buku cetak jauh lebih menyenangkan",
          "Seharusnya semua siswa wajib membaca dua buku setiap minggu",
          "Buku fiksi pasti lebih diminati daripada buku sains"
        ],
        jawaban: 0,
        pembahasan: "Data persentase kenaikan peminjaman yang tercatat merupakan fakta terukur."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan struktur teks argumentasi dari awal sampai penutup.",
        item: [
          "Tesis (pengenalan isu dan posisi pendapat)",
          "Rangkaian argumen disertai bukti dan data",
          "Simpulan dan penegasan ulang pendapat"
        ],
        pembahasan: "Tesis dikemukakan di awal, diperkuat bukti/argumen di isi, lalu ditegaskan kembali di akhir."
      },
      {
        tipe: "pg",
        pertanyaan: "Ciri tanggapan kritis yang baik dalam diskusi adalah...",
        opsi: [
          "Objektif, berdasarkan data, dan disampaikan dengan bahasa santun",
          "Menggunakan emosi tinggi agar lawan bicara terdiam",
          "Menolak seluruh pendapat orang lain tanpa alasan",
          "Mengalihkan pembicaraan ke masalah pribadi"
        ],
        jawaban: 0,
        pembahasan: "Tanggapan kritis menilai gagasan secara rasional, santun, dan konstruktif."
      }
    ]
  },
  {
    id: "bing-9-01",
    kelas: 9,
    mapel: "Bahasa Inggris",
    judul: "Report Text & Passive Voice Overview",
    sumber: "English for Nusantara SMP Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["report text", "general classification", "description", "passive voice", "factual"],
    tujuan: "Memahami informasi faktual umum dalam report text serta mengenali pola dasar kalimat pasif.",
    ringkasKartu: "Struktur General Classification-Description dan pola dasar Passive Voice (to be + V3).",
    poinInti: [
      "Report text mendeskripsikan suatu fenomena, hewan, tumbuhan, atau benda secara umum dan ilmiah.",
      "Strukturnya terdiri atas General Classification (klasifikasi umum) dan Description (ciri-ciri bagian/perilaku).",
      "Passive Voice menekankan objek yang dikenai tindakan dengan pola Subject + to be + Verb 3."
    ],
    uraian: "Berbeda dengan descriptive text yang membahas satu objek spesifik (misalnya 'My Cat Milo'), report text membahas spesies atau kelompok secara umum (misalnya 'Cats' atau 'Komodo Dragons').",
    rumus: "Report: General Classification -> Description | Passive: S + is/am/are/was/were + V3",
    contoh: "Komodo dragons are protected by Indonesian law and live naturally on Komodo Island.",
    flashcards: [
      { depan: "Perbedaan Report Text dan Descriptive Text", belakang: "Report mendeskripsikan kelas/jenis secara umum dan ilmiah; Descriptive mendeskripsikan satu objek khusus." },
      { depan: "Pola dasar Simple Present Passive", belakang: "Subject + am/is/are + Verb 3 (Past Participle)." },
      { depan: "Tense dominan dalam Report Text", belakang: "Simple Present Tense karena menyatakan kebenaran umum dan fakta ilmiah." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Choose the correct passive form: 'English ___ in many countries around the world.'",
        opsi: ["is spoken", "speaks", "is speaking", "spoke"],
        jawaban: 0,
        pembahasan: "Subjek tunggal 'English' dikenai tindakan sehingga memakai 'is + V3 (spoken)'."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan struktur penyusunan Report Text yang tepat.",
        item: [
          "General Classification (definisi dan klasifikasi ilmiah umum)",
          "Description: Physical appearance (ciri fisik umum)",
          "Description: Habitat and behavior (habitat serta kebiasaan)"
        ],
        pembahasan: "Report text diawali klasifikasi umum lalu diikuti perincian ciri fisik, habitat, dan perilaku."
      },
      {
        tipe: "pg",
        pertanyaan: "Topik yang paling sesuai untuk sebuah Report Text adalah...",
        opsi: [
          "The Characteristics of Tropical Rainforests",
          "My Unforgettable Holiday in Yogyakarta",
          "How to Make Iced Lemon Tea",
          "My Favorite Backpack"
        ],
        jawaban: 0,
        pembahasan: "Karakteristik hutan hujan tropis secara umum merupakan kajian faktual khas report text."
      }
    ]
  },
  {
    id: "mat-9-01",
    kelas: 9,
    mapel: "Matematika",
    judul: "Persamaan Kuadrat dan Fungsi Kuadrat",
    sumber: "Matematika SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["persamaan kuadrat", "fungsi kuadrat", "diskriminan", "akar", "parabola"],
    tujuan: "Menentukan akar persamaan kuadrat, menghitung diskriminan, dan menganalisis bentuk grafik parabola.",
    ringkasKartu: "Bentuk umum ax^2 + bx + c = 0, rumus diskriminan D = b^2 - 4ac, dan arah buka parabola.",
    poinInti: [
      "Bentuk umum persamaan kuadrat adalah ax^2 + bx + c = 0 dengan a tidak sama dengan 0.",
      "Nilai diskriminan D = b^2 - 4ac menentukan jenis akar: D > 0 (dua akar real berbeda), D = 0 (akar kembar), D < 0 (tidak ada akar real).",
      "Pada grafik y = ax^2 + bx + c, jika a > 0 parabola terbuka ke atas; jika a < 0 terbuka ke bawah."
    ],
    uraian: "Menentukan akar dengan pemfaktoran mencari dua bilangan yang hasil kalinya sama dengan a x c dan hasil jumlahnya sama dengan b.",
    rumus: "ax^2 + bx + c = 0 | D = b^2 - 4ac | Sumbu simetri x = -b / (2a)",
    contoh: "Pada x^2 - 5x + 6 = 0, pemfaktorannya (x - 2)(x - 3) = 0 sehingga akarnya x = 2 dan x = 3.",
    flashcards: [
      { depan: "Apa arti nilai diskriminan D = 0?", belakang: "Persamaan kuadrat memiliki tepat satu penyelesaian real (dua akar real kembar)." },
      { depan: "Pengaruh tanda koefisien 'a' pada grafik fungsi kuadrat", belakang: "a > 0 membuat parabola terbuka ke atas (titik minimum); a < 0 terbuka ke bawah (titik maksimum)." },
      { depan: "Rumus sumbu simetri grafik fungsi kuadrat", belakang: "x = -b / (2a)." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Akar-akar persamaan kuadrat x^2 - 8x + 15 = 0 adalah...",
        opsi: ["3 dan 5", "-3 dan -5", "1 dan 15", "-1 dan -15"],
        jawaban: 0,
        pembahasan: "(x - 3)(x - 5) = 0, maka x = 3 atau x = 5."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah menghitung nilai diskriminan persamaan 2x^2 + 5x - 3 = 0.",
        item: [
          "Identifikasi koefisien: a = 2, b = 5, c = -3",
          "Substitusi ke D = b^2 - 4ac -> 5^2 - 4(2)(-3)",
          "Hitung hasil: 25 - (-24) = 49"
        ],
        pembahasan: "Tentukan a, b, c dulu dengan tanda yang tepat, masukkan ke rumus D, lalu hitung."
      },
      {
        tipe: "pg",
        pertanyaan: "Grafik fungsi kuadrat y = -2x^2 + 4x + 1 akan berbentuk parabola yang...",
        opsi: [
          "Terbuka ke bawah karena koefisien a negatif",
          "Terbuka ke atas karena konstanta c positif",
          "Berupa garis lurus mendatar",
          "Memotong sumbu y di titik (0, -2)"
        ],
        jawaban: 0,
        pembahasan: "Karena a = -2 (< 0), parabola terbuka ke bawah."
      }
    ]
  },
  {
    id: "ipa-9-01",
    kelas: 9,
    mapel: "Ilmu Pengetahuan Alam",
    judul: "Listrik Dinamis dan Rangkaian Listrik",
    sumber: "Ilmu Pengetahuan Alam SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["hukum ohm", "arus listrik", "tegangan", "hambatan", "seri", "paralel"],
    tujuan: "Menghitung besaran listrik menggunakan Hukum Ohm serta membedakan sifat rangkaian seri dan paralel.",
    ringkasKartu: "Hukum Ohm (V = I x R), perhitungan hambatan pengganti seri, dan kelebihan rangkaian paralel.",
    poinInti: [
      "Kuat arus listrik (I) berbanding lurus dengan tegangan (V) dan berbanding terbalik dengan hambatan (R).",
      "Pada rangkaian seri, kuat arus di setiap komponen sama besar dan hambatan total adalah jumlah seluruh hambatan.",
      "Pada rangkaian paralel, tegangan tiap cabang sama sehingga jika satu lampu padam, cabang lain tetap menyala."
    ],
    uraian: "Instalasi listrik rumah tangga disusun secara paralel agar setiap peralatan memperoleh tegangan penuh yang sama dan dapat dinyalakan atau dimatikan secara terpisah.",
    rumus: "V = I x R | R_seri = R1 + R2 | 1/R_paralel = 1/R1 + 1/R2",
    contoh: "Dua resistor 3 ohm dan 6 ohm disusun paralel menghasilkan hambatan pengganti 2 ohm.",
    flashcards: [
      { depan: "Bunyi praktis Hukum Ohm", belakang: "Tegangan listrik sama dengan hasil kali kuat arus dan hambatan (V = I x R)." },
      { depan: "Besaran yang sama besar pada rangkaian seri", belakang: "Kuat arus listrik (I) yang mengalir melewati setiap hambatan." },
      { depan: "Mengapa lampu rumah dipasang paralel?", belakang: "Agar tegangan tiap lampu sama dan matinya satu lampu tidak memutus arus lampu lainnya." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Sumber tegangan 18 V dihubungkan ke hambatan 6 ohm. Kuat arus yang mengalir adalah...",
        opsi: ["3 A", "108 A", "12 A", "0,33 A"],
        jawaban: 0,
        pembahasan: "I = V / R = 18 / 6 = 3 Ampere."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah menghitung arus pada rangkaian seri R1 = 5 ohm, R2 = 4 ohm dengan tegangan 18 V.",
        item: [
          "Jumlahkan hambatan seri: R_tot = 5 + 4 = 9 ohm",
          "Terapkan rumus Hukum Ohm: I = V / R_tot",
          "Hitung kuat arus: I = 18 / 9 = 2 Ampere"
        ],
        pembahasan: "Cari hambatan total seri lebih dulu sebelum membagi tegangan sumber."
      },
      {
        tipe: "pg",
        pertanyaan: "Sifat utama rangkaian paralel adalah...",
        opsi: [
          "Tegangan pada setiap cabang sama besar",
          "Hambatan pengganti lebih besar dari hambatan terbesar",
          "Semua komponen terhubung dalam satu jalur tunggal",
          "Jika satu cabang putus semua alat ikut mati"
        ],
        jawaban: 0,
        pembahasan: "Tiap cabang paralel terhubung langsung ke beda potensial sumber yang sama."
      }
    ]
  },
  {
    id: "ips-9-01",
    kelas: 9,
    mapel: "Ilmu Pengetahuan Sosial",
    judul: "Perubahan Sosial Budaya dan Globalisasi",
    sumber: "Ilmu Pengetahuan Sosial SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["perubahan sosial", "globalisasi", "evolusi", "revolusi", "modernisasi", "budaya"],
    tujuan: "Menganalisis bentuk perubahan sosial budaya serta dampak positif dan negatif globalisasi.",
    ringkasKartu: "Bentuk perubahan sosial (lambat/cepat, direncanakan/tidak) dan sikap kritis menghadapi globalisasi.",
    poinInti: [
      "Perubahan sosial budaya mencakup pergeseran nilai, norma, pola perilaku, dan lembaga masyarakat.",
      "Berdasarkan waktunya, perubahan terbagi menjadi evolusi (lambat) dan revolusi (cepat).",
      "Globalisasi mempercepat arus informasi, teknologi, dan perdagangan lintas negara sehingga memerlukan literasi digital dan pelestarian jati diri budaya."
    ],
    uraian: "Kemajuan teknologi komunikasi memudahkan pembelajaran jarak jauh dan kolaborasi global, tetapi juga menuntut kemampuan menyaring informasi agar tidak mudah terpengaruh hoaks atau budaya konsumtif.",
    rumus: "Waktu: Evolusi (lambat) vs Revolusi (cepat) | Perencanaan: Direncanakan vs Tidak Direncanakan",
    contoh: "Digitalisasi layanan pendidikan dan pembayaran nontunai merupakan contoh perubahan sosial berbasis teknologi.",
    flashcards: [
      { depan: "Perbedaan Evolusi dan Revolusi sosial", belakang: "Evolusi berlangsung lambat melalui rentetan perubahan kecil; revolusi berlangsung cepat dan mendasar." },
      { depan: "Contoh perubahan yang direncanakan (planned change)", belakang: "Program pembangunan infrastruktur pendidikan dan pemerataan akses internet." },
      { depan: "Dampak positif globalisasi di bidang pendidikan", belakang: "Akses sumber belajar digital terbuka luas dan kolaborasi ilmu pengetahuan lintas negara." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Perubahan sosial budaya yang berlangsung secara cepat dan menyangkut sendi pokok kehidupan masyarakat disebut...",
        opsi: ["Revolusi", "Evolusi", "Asimilasi lambat", "Stagnasi"],
        jawaban: 0,
        pembahasan: "Revolusi adalah perubahan mendasar yang terjadi dalam waktu relatif cepat."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan tahapan proses difusi inovasi teknologi di masyarakat.",
        item: [
          "Pengenalan teknologi baru melalui informasi atau pendidikan",
          "Uji coba manfaat oleh kelompok pengguna awal",
          "Penerapan luas dalam aktivitas masyarakat sehari-hari"
        ],
        pembahasan: "Inovasi dikenalkan dulu, diuji manfaatnya, lalu diadopsi secara luas."
      },
      {
        tipe: "pg",
        pertanyaan: "Sikap bijak pelajar dalam menghadapi arus informasi global adalah...",
        opsi: [
          "Memverifikasi kebenaran informasi dan menjaga etika digital",
          "Menerima semua tren tanpa mempertimbangkan nilai budaya",
          "Menolak seluruh perkembangan teknologi komunikasi",
          "Menyebarkan berita yang belum jelas sumbernya"
        ],
        jawaban: 0,
        pembahasan: "Berpikir kritis dan literasi digital membantu mengambil manfaat globalisasi secara sehat."
      }
    ]
  },
  {
    id: "inf-9-01",
    kelas: 9,
    mapel: "Informatika",
    judul: "Jaringan Komputer, Keamanan Data, dan Etika Digital",
    sumber: "Informatika SMP/MTs Kelas IX Kurikulum Merdeka (Kemendikbudristek)",
    kataKunci: ["jaringan komputer", "lan", "wan", "enkripsi", "keamanan data", "phishing", "2fa"],
    tujuan: "Memahami arsitektur jaringan dasar serta menerapkan perlindungan data pribadi dan keamanan akun.",
    ringkasKartu: "Jenis jaringan (LAN/WAN), enkripsi data, autentikasi dua langkah (2FA), dan pencegahan phishing.",
    poinInti: [
      "LAN menghubungkan perangkat dalam area terbatas (rumah/sekolah), sedangkan WAN mencakup area geografis luas.",
      "Enkripsi mengubah data asli (plaintext) menjadi kode tersandi (ciphertext) agar aman saat dikirim.",
      "Keamanan akun diperkuat dengan kata sandi unik, verifikasi dua langkah (2FA), dan kewaspadaan terhadap phishing."
    ],
    uraian: "Sebagian besar kebocoran akun terjadi bukan karena rusaknya server, melainkan rekayasa sosial (phishing) yang memancing pengguna menyerahkan kata sandi atau kode OTP.",
    rumus: "Pilar Keamanan Informasi: Kerahasiaan (Confidentiality) + Integritas (Integrity) + Ketersediaan (Availability)",
    contoh: "Menggunakan protokol HTTPS memastikan komunikasi antara browser dan situs web terenkripsi.",
    flashcards: [
      { depan: "Apa fungsi Enkripsi?", belakang: "Mengubah informasi menjadi bentuk tersandi sehingga hanya pihak berwenang yang dapat membacanya." },
      { depan: "Apa itu Phishing?", belakang: "Upaya penipuan digital dengan menyamar sebagai pihak tepercaya untuk mencuri sandi atau OTP." },
      { depan: "Perbedaan jangkauan LAN dan WAN", belakang: "LAN mencakup area lokal terbatas (gedung/sekolah); WAN mencakup antarkota atau antarnegara." }
    ],
    soal: [
      {
        tipe: "pg",
        pertanyaan: "Teknik mengubah data asli menjadi kode rahasia agar tidak terbaca pihak tidak berwenang disebut...",
        opsi: ["Enkripsi", "Defragmentasi", "Rendering", "Caching"],
        jawaban: 0,
        pembahasan: "Enkripsi melindungi kerahasiaan data melalui penyandian matematis."
      },
      {
        tipe: "urutkan",
        pertanyaan: "Urutkan langkah mengamankan akun digital saat menerima tautan login mencurigakan.",
        item: [
          "Jangan mengeklik tautan dan periksa alamat domain pengirim",
          "Buka situs atau aplikasi resmi secara manual melalui browser",
          "Aktifkan autentikasi dua langkah (2FA) dan perbarui kata sandi"
        ],
        pembahasan: "Hindari tautan mencurigakan, akses jalur resmi secara manual, lalu perkuat proteksi akun."
      },
      {
        tipe: "pg",
        pertanyaan: "Jaringan komputer yang menghubungkan komputer dalam satu laboratorium sekolah termasuk jenis...",
        opsi: ["LAN (Local Area Network)", "WAN lintas benua", "Jaringan satelit global", "MAN antarprovinsi"],
        jawaban: 0,
        pembahasan: "Area satu ruangan atau satu gedung sekolah termasuk cakupan jaringan lokal (LAN)."
      }
    ]
  }
];

const STORAGE_KEY = "tbksmp_pro_v4";

const state = {
  username: "Siswa SMP",
  theme: "white",
  streak: 0,
  lastStreakDate: "",
  lastTopic: "",
  history: [],
  filterKelas: "all",
  filterMapel: "all",
  searchQuery: "",
  activeBabId: BAB_DATA[0].id,
  fcIndex: 0,
  fcFlipped: false,
  quiz: {
    questions: [],
    index: 0,
    benar: 0,
    salah: 0,
    pickedPg: null,
    currentUrut: [],
    checked: false,
    elapsedSec: 0,
    timerId: null
  }
};

function getDateStr(offsetDays = 0) {
  const d = new Date(Date.now() + offsetDays * 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.username) state.username = String(saved.username);
    if (saved.theme === "white" || saved.theme === "black") state.theme = saved.theme;
    if (typeof saved.streak === "number") state.streak = saved.streak;
    if (saved.lastStreakDate) state.lastStreakDate = saved.lastStreakDate;
    if (saved.lastTopic) state.lastTopic = saved.lastTopic;
    if (Array.isArray(saved.history)) state.history = saved.history;
  } catch {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      username: state.username,
      theme: state.theme,
      streak: state.streak,
      lastStreakDate: state.lastStreakDate,
      lastTopic: state.lastTopic,
      history: state.history.slice(0, 120)
    }));
  } catch {}
}

function openDialogSafe(el) {
  if (!el) return;
  if (typeof el.showModal === "function") {
    try {
      el.showModal();
      return;
    } catch {}
  }
  el.setAttribute("open", "");
}

function closeDialogSafe(el) {
  if (!el) return;
  if (typeof el.close === "function") {
    try {
      el.close();
      return;
    } catch {}
  }
  el.removeAttribute("open");
}

function initLogoFallback() {
  const img = document.getElementById("akun-logo-img");
  const wrap = document.getElementById("akun-logo-wrap");
  if (!img || !wrap) return;
  img.addEventListener("error", () => {
    wrap.innerHTML = `
      <svg width="54" height="54" viewBox="0 0 64 64" fill="none" aria-label="Logo tempatbelajarkitaSMP">
        <path d="M14 23l18-8 18 8-18 8-18-8z" fill="#1e3a5f" stroke="#06b6d4" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M47 24.5v10" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="47" cy="36" r="2.2" fill="#22d3ee"/>
        <path d="M14 39c6-3 13-3 18 0 5-3 12-3 18 0v10c-6-3-13-3-18 0-5-3-12-3-18 0V39z" fill="#f8fafc" stroke="#06b6d4" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M32 39v10" stroke="#0891b2" stroke-width="2"/>
        <path d="M12 11l1.6 3.8L17.4 16.4l-3.8 1.6L12 21.8l-1.6-3.8-3.8-1.6 3.8-1.6L12 11z" fill="#22d3ee"/>
      </svg>
    `;
  }, { once: true });
}

function updateGreetings() {
  const baseText = `Hai ${state.username} siap belajar?`;
  const headerEl = document.getElementById("header-greeting");
  const cardEl = document.getElementById("akun-greeting-card");
  const inputEl = document.getElementById("input-nama-pengguna");

  if (headerEl) headerEl.textContent = baseText;
  if (cardEl) {
    cardEl.textContent = state.lastTopic
      ? `${baseText} · Terakhir: ${state.lastTopic}`
      : baseText;
  }
  if (inputEl && document.activeElement !== inputEl) {
    inputEl.value = state.username;
  }
}

function showStreakToast(streakCount) {
  const toast = document.getElementById("streak-popup");
  const num = document.getElementById("streak-popup-text");
  if (!toast || !num) return;
  num.textContent = String(streakCount);
  toast.classList.remove("hidden");
  clearTimeout(showStreakToast._timer);
  showStreakToast._timer = setTimeout(() => toast.classList.add("hidden"), 3500);
}

function recordDailyActivity() {
  const today = getDateStr(0);
  const yesterday = getDateStr(-1);
  if (state.lastStreakDate === today) {
    renderAkun();
    return;
  }
  if (state.lastStreakDate === yesterday) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }
  state.lastStreakDate = today;
  saveState();
  renderAkun();
  showStreakToast(state.streak);
}

function logHistory(jenis, judul, detail, topicShort = "") {
  if (topicShort) state.lastTopic = topicShort;
  state.history.unshift({
    waktu: new Date().toLocaleString("id-ID"),
    jenis,
    judul,
    detail
  });
  saveState();
  updateGreetings();
  renderAkun();
}

function setTheme(themeName) {
  state.theme = themeName === "black" ? "black" : "white";
  document.documentElement.setAttribute("data-theme", state.theme);
  const btnWhite = document.getElementById("btn-tema-white");
  const btnBlack = document.getElementById("btn-tema-black");
  if (btnWhite) btnWhite.classList.toggle("is-active", state.theme === "white");
  if (btnBlack) btnBlack.classList.toggle("is-active", state.theme === "black");
  saveState();
}

function switchTab(tabName) {
  document.querySelectorAll(".view").forEach((v) => {
    v.classList.toggle("is-active", v.id === `view-${tabName}`);
  });
  document.querySelectorAll(".dock-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.tab === tabName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMapelGrid() {
  const container = document.getElementById("mapel-cards");
  const quizSelect = document.getElementById("kuis-filter-mapel");

  container.innerHTML = MAPEL_LIST.map((m) => `
    <button type="button" class="mapel-card ${state.filterMapel === m ? "is-selected" : ""}" data-mapel="${m}">
      <span class="mapel-icon">${MAPEL_ICONS[m] || ""}</span>
      <span class="mapel-name">${m}</span>
    </button>
  `).join("");

  container.querySelectorAll(".mapel-card").forEach((card) => {
    card.addEventListener("click", () => {
      const m = card.dataset.mapel;
      state.filterMapel = state.filterMapel === m ? "all" : m;
      renderMapelGrid();
      renderBabCatalog();
    });
  });

  if (quizSelect) {
    const current = quizSelect.value || "all";
    quizSelect.innerHTML = `<option value="all">Semua Mata Pelajaran</option>` +
      MAPEL_LIST.map((m) => `<option value="${m}">${m}</option>`).join("");
    quizSelect.value = current;
  }
}

function getFilteredBabs() {
  const q = state.searchQuery.trim().toLowerCase();
  return BAB_DATA.filter((b) => {
    const okKelas = state.filterKelas === "all" || String(b.kelas) === state.filterKelas;
    const okMapel = state.filterMapel === "all" || b.mapel === state.filterMapel;
    const searchable = `${b.judul} ${b.mapel} kelas ${b.kelas} ${b.rumus} ${b.sumber} ${b.kataKunci.join(" ")}`.toLowerCase();
    const okSearch = !q || searchable.includes(q);
    return okKelas && okMapel && okSearch;
  });
}

function renderBabCatalog() {
  const grid = document.getElementById("daftar-bab");
  const countBadge = document.getElementById("katalog-count");
  const list = getFilteredBabs();

  if (countBadge) countBadge.textContent = `${list.length} / ${BAB_DATA.length} bab`;

  if (!list.length) {
    grid.innerHTML = `<div class="glass-panel"><p class="body-text">Tidak ada bab yang cocok dengan filter pencarian.</p></div>`;
    return;
  }

  grid.innerHTML = list.map((b) => `
    <article class="bab-card">
      <div>
        <div class="bab-card__meta">
          <span>${b.mapel}</span>
          <span class="mono">Kelas ${b.kelas}</span>
        </div>
        <h3 class="bab-card__title">${b.judul}</h3>
        <p class="bab-card__core">${b.ringkasKartu}</p>
        <p class="bab-card__source">Sumber: ${b.sumber}</p>
      </div>
      <div class="bab-card__actions">
        <button type="button" class="btn-secondary" data-act-rangkuman="${b.id}">Rangkuman</button>
        <button type="button" class="btn-secondary" data-act-flashcard="${b.id}">Flashcard</button>
        <button type="button" class="btn-primary" data-act-kuis="${b.id}">Kuis</button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-act-rangkuman]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeBabId = btn.dataset.actRangkuman;
      state.fcIndex = 0;
      state.fcFlipped = false;
      populateRangkumanSelect();
      renderRangkumanView(true);
      setRangkumanSubmode("rangkuman");
      switchTab("rangkuman");
    });
  });

  grid.querySelectorAll("[data-act-flashcard]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeBabId = btn.dataset.actFlashcard;
      state.fcIndex = 0;
      state.fcFlipped = false;
      populateRangkumanSelect();
      renderRangkumanView(false);
      renderFlashcardView();
      setRangkumanSubmode("flashcard");
      switchTab("rangkuman");
    });
  });

  grid.querySelectorAll("[data-act-kuis]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bab = BAB_DATA.find((x) => x.id === btn.dataset.actKuis);
      if (!bab) return;
      document.getElementById("kuis-filter-kelas").value = String(bab.kelas);
      document.getElementById("kuis-filter-mapel").value = bab.mapel;
      renderQuizChecklist([bab.id]);
      switchTab("kuis");
    });
  });
}

function populateRangkumanSelect() {
  const sel = document.getElementById("pilih-bab-rangkuman");
  sel.innerHTML = BAB_DATA.map((b) =>
    `<option value="${b.id}">Kelas ${b.kelas} · ${b.mapel} — ${b.judul}</option>`
  ).join("");
  sel.value = state.activeBabId;
}

function setRangkumanSubmode(mode) {
  const isFc = mode === "flashcard";
  document.getElementById("btn-mode-rangkuman").classList.toggle("is-active", !isFc);
  document.getElementById("btn-mode-flashcard").classList.toggle("is-active", isFc);
  document.getElementById("rangkuman-box").classList.toggle("hidden", isFc);
  document.getElementById("flashcard-box").classList.toggle("hidden", !isFc);
  if (isFc) renderFlashcardView();
}

function renderRangkumanView(recordHistory = false) {
  const bab = BAB_DATA.find((b) => b.id === state.activeBabId) || BAB_DATA[0];
  const box = document.getElementById("rangkuman-box");
  const poinHtml = bab.poinInti.map((p) => `<li>${p}</li>`).join("");

  box.innerHTML = `
    <div class="bab-card__meta">
      <span>${bab.mapel}</span>
      <span class="mono">Kelas ${bab.kelas}</span>
    </div>
    <h2 class="reader-heading">${bab.judul}</h2>

    <h3 class="reader-sub">Tujuan Pembelajaran</h3>
    <p class="core-label">${bab.tujuan}</p>

    <h3 class="reader-sub">Poin Inti Materi</h3>
    <div class="core-callout">
      <ul class="core-list">${poinHtml}</ul>
    </div>

    <h3 class="reader-sub">Penjelasan Lengkap</h3>
    <p class="body-text">${bab.uraian}</p>

    <h3 class="reader-sub">Rumus atau Kaidah Utama</h3>
    <div class="formula-box mono">${bab.rumus}</div>

    <h3 class="reader-sub">Contoh Penerapan</h3>
    <p class="body-text">${bab.contoh}</p>

    <div class="source-box">
      <span class="core-label">Sumber Materi:</span>
      <span class="body-text">${bab.sumber}</span>
    </div>
  `;

  if (recordHistory) {
    recordDailyActivity();
    logHistory("Rangkuman", `Kelas ${bab.kelas} · ${bab.mapel} — ${bab.judul}`, "Membaca rangkuman", bab.judul);
  }
}

function renderFlashcardView() {
  const bab = BAB_DATA.find((b) => b.id === state.activeBabId) || BAB_DATA[0];
  const cards = bab.flashcards || [];
  if (!cards.length) return;

  if (state.fcIndex >= cards.length) state.fcIndex = 0;
  if (state.fcIndex < 0) state.fcIndex = cards.length - 1;

  const current = cards[state.fcIndex];
  document.getElementById("fc-counter").textContent = `Kartu ${state.fcIndex + 1} / ${cards.length}`;
  document.getElementById("fc-bab-label").textContent = `Kelas ${bab.kelas} · ${bab.mapel}`;
  document.getElementById("fc-side-label").textContent = state.fcFlipped ? "JAWABAN / INTI" : "KONSEP / PERTANYAAN";
  document.getElementById("fc-text").textContent = state.fcFlipped ? current.belakang : current.depan;
}

function renderQuizChecklist(preselectedIds = null) {
  const kFilter = document.getElementById("kuis-filter-kelas").value;
  const mFilter = document.getElementById("kuis-filter-mapel").value;
  const listEl = document.getElementById("kuis-bab-list");

  const filtered = BAB_DATA.filter((b) => {
    const okK = kFilter === "all" || String(b.kelas) === kFilter;
    const okM = mFilter === "all" || b.mapel === mFilter;
    return okK && okM;
  });

  if (!filtered.length) {
    listEl.innerHTML = `<p class="text-muted">Tidak ada bab pada kombinasi filter ini.</p>`;
    updateQuizBankCounter();
    return;
  }

  listEl.innerHTML = filtered.map((b, i) => {
    const checked = Array.isArray(preselectedIds)
      ? preselectedIds.includes(b.id)
      : i < 2;
    return `
      <label class="check-card">
        <input type="checkbox" class="kuis-bab-cb" value="${b.id}" data-count="${b.soal.length}" ${checked ? "checked" : ""}>
        <span><strong class="core-label">Kelas ${b.kelas} · ${b.mapel}</strong><br>${b.judul} <span class="mono text-muted">(${b.soal.length} soal)</span></span>
      </label>
    `;
  }).join("");

  listEl.querySelectorAll(".kuis-bab-cb").forEach((cb) => {
    cb.addEventListener("change", updateQuizBankCounter);
  });
  updateQuizBankCounter();
}

function updateQuizBankCounter() {
  const checked = [...document.querySelectorAll(".kuis-bab-cb:checked")];
  const totalAvailable = checked.reduce((sum, el) => sum + Number(el.dataset.count || 0), 0);
  const target = Math.min(30, Number(document.getElementById("kuis-jumlah-soal").value) || 10);
  const infoEl = document.getElementById("kuis-bank-info");
  if (infoEl) {
    infoEl.textContent = `${checked.length} bab dipilih · ${totalAvailable} soal di bank · ${Math.min(target, totalAvailable)} soal akan dimainkan`;
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatClock(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function stopTimer() {
  if (state.quiz.timerId) {
    clearInterval(state.quiz.timerId);
    state.quiz.timerId = null;
  }
}

function startTimer(limitMin) {
  stopTimer();
  const el = document.getElementById("kuis-timer");
  const isCountdown = limitMin > 0;
  let rem = isCountdown ? limitMin * 60 : 0;
  state.quiz.elapsedSec = 0;
  el.textContent = isCountdown ? formatClock(rem) : "00:00";

  state.quiz.timerId = setInterval(() => {
    state.quiz.elapsedSec += 1;
    if (isCountdown) {
      rem -= 1;
      el.textContent = formatClock(Math.max(0, rem));
      if (rem <= 0) {
        stopTimer();
        completeQuiz("Waktu Habis");
      }
    } else {
      el.textContent = formatClock(state.quiz.elapsedSec);
    }
  }, 1000);
}

function beginQuiz() {
  const ids = [...document.querySelectorAll(".kuis-bab-cb:checked")].map((cb) => cb.value);
  if (!ids.length) {
    alert("Pilih minimal satu bab terlebih dahulu.");
    return;
  }

  const maxCount = Math.max(1, Math.min(30, Number(document.getElementById("kuis-jumlah-soal").value) || 10));
  const limitMin = Math.max(0, Math.min(60, Number(document.getElementById("kuis-durasi-menit").value) || 0));
  const selectedBabs = BAB_DATA.filter((b) => ids.includes(b.id));

  let bank = [];
  selectedBabs.forEach((b) => {
    b.soal.forEach((s) => {
      bank.push({
        ...s,
        babJudul: b.judul,
        mapel: b.mapel,
        kelas: b.kelas
      });
    });
  });

  const finalQuestions = shuffleArray(bank).slice(0, maxCount);
  if (!finalQuestions.length) return;

  state.quiz = {
    questions: finalQuestions,
    index: 0,
    benar: 0,
    salah: 0,
    pickedPg: null,
    currentUrut: [],
    checked: false,
    elapsedSec: 0,
    timerId: null
  };

  document.getElementById("kuis-setup").classList.add("hidden");
  document.getElementById("kuis-rekap").classList.add("hidden");
  document.getElementById("kuis-play").classList.remove("hidden");

  startTimer(limitMin);
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const q = state.quiz.questions[state.quiz.index];
  const total = state.quiz.questions.length;
  state.quiz.checked = false;
  state.quiz.pickedPg = null;

  document.getElementById("kuis-no-soal").textContent = `Soal ${state.quiz.index + 1} / ${total}`;
  document.getElementById("kuis-tipe-label").textContent = q.tipe === "urutkan" ? "Urutkan" : "Pilihan Ganda";
  document.getElementById("kuis-feedback").classList.add("hidden");
  document.getElementById("btn-cek-kuis").classList.remove("hidden");
  document.getElementById("btn-lanjut-kuis").classList.add("hidden");

  const area = document.getElementById("kuis-pertanyaan-area");
  let headerHtml = `
    <div class="bab-card__meta"><span>Kelas ${q.kelas} · ${q.mapel}</span><span>${q.babJudul}</span></div>
    <p class="core-label" style="margin:8px 0 12px;font-size:1.02rem">${q.pertanyaan}</p>
  `;

  if (q.tipe === "pg") {
    const opsiHtml = q.opsi.map((opt, idx) =>
      `<button type="button" class="opsi-btn" data-pg-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`
    ).join("");
    area.innerHTML = `${headerHtml}<div class="opsi-list">${opsiHtml}</div>`;

    area.querySelectorAll("[data-pg-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quiz.checked) return;
        area.querySelectorAll("[data-pg-opt]").forEach((b) => b.classList.remove("is-picked"));
        btn.classList.add("is-picked");
        state.quiz.pickedPg = Number(btn.dataset.pgOpt);
      });
    });
  } else {
    let shuffled = shuffleArray(q.item);
    if (shuffled.every((val, idx) => val === q.item[idx]) && q.item.length > 1) {
      shuffled = [...q.item.slice(1), q.item[0]];
    }
    state.quiz.currentUrut = shuffled;
    renderUrutItems(area, headerHtml);
  }
}

function renderUrutItems(area, headerHtml) {
  const rows = state.quiz.currentUrut.map((text, idx) => `
    <div class="urut-card">
      <span class="body-text"><strong class="mono core-label">${idx + 1}.</strong> ${text}</span>
      <div class="row-actions">
        <button type="button" class="btn-ghost-sm" data-up="${idx}" aria-label="Geser naik">Naik</button>
        <button type="button" class="btn-ghost-sm" data-down="${idx}" aria-label="Geser turun">Turun</button>
      </div>
    </div>
  `).join("");

  area.innerHTML = `${headerHtml}<div>${rows}</div>`;

  area.querySelectorAll("[data-up]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quiz.checked) return;
      const i = Number(btn.dataset.up);
      if (i <= 0) return;
      const arr = state.quiz.currentUrut;
      [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
      renderUrutItems(area, headerHtml);
    });
  });

  area.querySelectorAll("[data-down]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quiz.checked) return;
      const i = Number(btn.dataset.down);
      const arr = state.quiz.currentUrut;
      if (i >= arr.length - 1) return;
      [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
      renderUrutItems(area, headerHtml);
    });
  });
}

function evaluateCurrentQuestion() {
  if (state.quiz.checked) return;
  const q = state.quiz.questions[state.quiz.index];
  let isRight = false;

  if (q.tipe === "pg") {
    if (state.quiz.pickedPg === null) {
      alert("Pilih salah satu opsi jawaban terlebih dahulu.");
      return;
    }
    isRight = state.quiz.pickedPg === q.jawaban;
  } else {
    isRight = q.item.every((val, idx) => state.quiz.currentUrut[idx] === val);
  }

  state.quiz.checked = true;
  if (isRight) state.quiz.benar += 1;
  else state.quiz.salah += 1;

  const fb = document.getElementById("kuis-feedback");
  fb.className = `feedback-panel ${isRight ? "is-benar" : "is-salah"}`;
  fb.innerHTML = `
    <div class="core-label">${isRight ? "Jawaban Benar" : "Jawaban Salah"}</div>
    <p class="body-text" style="margin-top:6px">${q.pembahasan}</p>
  `;

  document.getElementById("btn-cek-kuis").classList.add("hidden");
  document.getElementById("btn-lanjut-kuis").classList.remove("hidden");
}

function advanceQuiz() {
  if (state.quiz.index + 1 < state.quiz.questions.length) {
    state.quiz.index += 1;
    renderCurrentQuestion();
  } else {
    completeQuiz("Selesai");
  }
}

function completeQuiz(statusLabel = "Selesai") {
  stopTimer();
  const { benar, salah, elapsedSec, questions } = state.quiz;
  const belum = Math.max(0, questions.length - (benar + salah));
  const durasi = formatClock(elapsedSec);

  document.getElementById("kuis-play").classList.add("hidden");
  const rekapEl = document.getElementById("kuis-rekap");
  rekapEl.classList.remove("hidden");
  rekapEl.innerHTML = `
    <h2 class="reader-heading">Hasil Kuis (${statusLabel})</h2>
    <div class="rekap-stats">
      <div class="stat-box">
        <span class="mono stat-box__num" style="color:var(--status-ok)">${benar}</span>
        <span class="core-label">Benar</span>
      </div>
      <div class="stat-box">
        <span class="mono stat-box__num" style="color:var(--status-bad)">${salah}</span>
        <span class="core-label">Salah</span>
      </div>
      <div class="stat-box">
        <span class="mono stat-box__num">${durasi}</span>
        <span class="core-label">Waktu</span>
      </div>
    </div>
    ${belum ? `<p class="text-muted">Soal belum dijawab: ${belum}</p>` : ""}
    <button type="button" class="btn-primary" id="btn-kuis-reset">Buat Sesi Kuis Baru</button>
  `;

  document.getElementById("btn-kuis-reset").addEventListener("click", () => {
    rekapEl.classList.add("hidden");
    document.getElementById("kuis-setup").classList.remove("hidden");
    document.getElementById("kuis-timer").textContent = "00:00";
  });

  recordDailyActivity();
  const daftarJudul = [...new Set(questions.map((x) => x.babJudul))].join(", ");
  logHistory(
    "Kuis",
    daftarJudul,
    `Benar: ${benar} · Salah: ${salah} · Waktu: ${durasi}`,
    `Kuis (${benar} benar, ${salah} salah)`
  );
}

function computeBestChapter(rawText) {
  const tokens = String(rawText || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  if (!tokens.length) return null;

  const docs = BAB_DATA.map((b) => ({
    bab: b,
    words: `${b.judul} ${b.mapel} ${b.kataKunci.join(" ")} ${b.poinInti.join(" ")} ${b.rumus}`
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2)
  }));

  const df = {};
  docs.forEach((d) => new Set(d.words).forEach((w) => { df[w] = (df[w] || 0) + 1; }));

  const qTf = {};
  tokens.forEach((w) => { qTf[w] = (qTf[w] || 0) + 1; });

  const qVec = {};
  let qNorm = 0;
  Object.entries(qTf).forEach(([w, c]) => {
    const val = (c / tokens.length) * Math.log(1 + docs.length / (1 + (df[w] || 0)));
    qVec[w] = val;
    qNorm += val * val;
  });
  qNorm = Math.sqrt(qNorm) || 1;

  let topMatch = null;
  docs.forEach((d) => {
    const dTf = {};
    d.words.forEach((w) => { dTf[w] = (dTf[w] || 0) + 1; });
    let dot = 0;
    let dNorm = 0;
    const dVec = {};
    Object.entries(dTf).forEach(([w, c]) => {
      const val = (c / Math.max(1, d.words.length)) * Math.log(1 + docs.length / (1 + (df[w] || 0)));
      dVec[w] = val;
      dNorm += val * val;
    });
    dNorm = Math.sqrt(dNorm) || 1;

    Object.keys(qVec).forEach((w) => {
      if (dVec[w]) dot += qVec[w] * dVec[w];
    });
    const score = dot / (qNorm * dNorm);
    if (!topMatch || score > topMatch.score) {
      topMatch = { bab: d.bab, score };
    }
  });

  return topMatch;
}

async function handleOcrExtract() {
  const file = document.getElementById("pindai-file").files?.[0];
  const status = document.getElementById("pindai-status");
  const ta = document.getElementById("pindai-teks");

  if (!file) {
    alert("Pilih gambar terlebih dahulu.");
    return;
  }
  if (typeof Tesseract === "undefined") {
    status.textContent = "OCR belum siap; tulis atau tempel teks di kotak bawah.";
    return;
  }

  status.textContent = "Membaca teks gambar...";
  try {
    const { data } = await Tesseract.recognize(file, "ind+eng");
    ta.value = (data.text || "").trim();
    status.textContent = "Selesai; periksa teks sebelum mencocokkan";
  } catch {
    status.textContent = "Gagal membaca otomatis; silakan koreksi manual";
  }
}

function handleScanAnalyze() {
  const text = document.getElementById("pindai-teks").value.trim();
  if (!text) {
    alert("Masukkan atau baca teks dari foto terlebih dahulu.");
    return;
  }

  const result = computeBestChapter(text);
  const out = document.getElementById("pindai-hasil");
  out.classList.remove("hidden");

  if (!result || result.score === 0) {
    out.innerHTML = `<p class="body-text">Belum ditemukan bab yang cocok kuat. Tambahkan kata kunci topik pada teks.</p>`;
    return;
  }

  const { bab, score } = result;
  const pct = Math.min(99, Math.round(score * 100));
  const summaryLines = text.split(/[.!?
]+/).map((s) => s.trim()).filter(Boolean).slice(0, 2).join(". ");

  out.innerHTML = `
    <div class="bab-card__meta"><span>Kelas ${bab.kelas} · ${bab.mapel}</span><span class="mono">Cocok ${pct}%</span></div>
    <h3 class="reader-sub">${bab.judul}</h3>
    <p class="body-text"><strong class="core-label">Ringkasan Teks:</strong> ${summaryLines || text}</p>
    <p class="body-text" style="margin-top:6px"><strong class="core-label">Inti Bab Terkait:</strong> ${bab.poinInti[0]}</p>
    <p class="bab-card__source" style="margin-top:6px">Sumber: ${bab.sumber}</p>
  `;

  recordDailyActivity();
  logHistory("Pindai", `Kelas ${bab.kelas} · ${bab.mapel} — ${bab.judul}`, `Kecocokan ${pct}%`, bab.judul);
}

function renderAkun() {
  document.getElementById("akun-streak-num").textContent = String(state.streak);
  const list = document.getElementById("akun-riwayat-list");

  if (!state.history.length) {
    list.innerHTML = `<p class="body-text text-muted">Belum ada riwayat belajar tercatat.</p>`;
    return;
  }

  list.innerHTML = state.history.map((item) => `
    <div class="riwayat-card">
      <div>
        <span class="badge-type">${item.jenis}</span>
        <strong class="core-label" style="margin-left:6px">${item.judul}</strong>
        <p class="body-text" style="margin-top:4px;font-size:0.88rem">${item.detail}</p>
      </div>
      <span class="mono text-muted">${item.waktu}</span>
    </div>
  `).join("");
}

function downloadHistoryTxt() {
  if (!state.history.length) {
    alert("Riwayat belajar masih kosong.");
    return;
  }

  const rows = [
    "RIWAYAT & LIBRARY BELAJAR - tempatbelajarkitaSMP",
    `Nama Akun : ${state.username}`,
    `Streak    : ${state.streak}`,
    "================================================",
    ""
  ];

  state.history.forEach((h, i) => {
    rows.push(`${i + 1}. [${h.jenis}] ${h.judul}`);
    rows.push(`   Hasil : ${h.detail}`);
    rows.push(`   Waktu : ${h.waktu}`);
    rows.push("");
  });

  const blob = new Blob([rows.join("
")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `riwayat-${state.username || "siswa"}-smp.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("#kelas-pills .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#kelas-pills .pill-btn").forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.filterKelas = btn.dataset.kelas;
      renderBabCatalog();
    });
  });

  document.getElementById("input-cari-bab").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderBabCatalog();
  });

  document.getElementById("btn-reset-filter").addEventListener("click", () => {
    state.filterKelas = "all";
    state.filterMapel = "all";
    state.searchQuery = "";
    document.getElementById("input-cari-bab").value = "";
    document.querySelectorAll("#kelas-pills .pill-btn").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.kelas === "all");
    });
    renderMapelGrid();
    renderBabCatalog();
  });

  document.getElementById("pilih-bab-rangkuman").addEventListener("change", (e) => {
    state.activeBabId = e.target.value;
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderRangkumanView(true);
    renderFlashcardView();
  });

  document.getElementById("btn-mode-rangkuman").addEventListener("click", () => setRangkumanSubmode("rangkuman"));
  document.getElementById("btn-mode-flashcard").addEventListener("click", () => setRangkumanSubmode("flashcard"));

  const flipCard = () => {
    state.fcFlipped = !state.fcFlipped;
    renderFlashcardView();
  };
  document.getElementById("fc-flip-btn").addEventListener("click", flipCard);
  document.getElementById("btn-fc-flip-action").addEventListener("click", flipCard);
  document.getElementById("btn-fc-prev").addEventListener("click", () => {
    state.fcIndex -= 1;
    state.fcFlipped = false;
    renderFlashcardView();
  });
  document.getElementById("btn-fc-next").addEventListener("click", () => {
    state.fcIndex += 1;
    state.fcFlipped = false;
    renderFlashcardView();
  });

  document.getElementById("kuis-filter-kelas").addEventListener("change", () => renderQuizChecklist());
  document.getElementById("kuis-filter-mapel").addEventListener("change", () => renderQuizChecklist());
  document.getElementById("kuis-jumlah-soal").addEventListener("input", (e) => {
    document.getElementById("kuis-jumlah-val").textContent = e.target.value;
    updateQuizBankCounter();
  });

  document.getElementById("btn-kuis-pilih-semua").addEventListener("click", () => {
    document.querySelectorAll(".kuis-bab-cb").forEach((cb) => { cb.checked = true; });
    updateQuizBankCounter();
  });
  document.getElementById("btn-kuis-kosongkan").addEventListener("click", () => {
    document.querySelectorAll(".kuis-bab-cb").forEach((cb) => { cb.checked = false; });
    updateQuizBankCounter();
  });

  document.getElementById("btn-mulai-kuis").addEventListener("click", beginQuiz);
  document.getElementById("btn-cek-kuis").addEventListener("click", evaluateCurrentQuestion);
  document.getElementById("btn-lanjut-kuis").addEventListener("click", advanceQuiz);
  document.getElementById("btn-akhiri-kuis").addEventListener("click", () => completeQuiz("Diakhiri"));

  document.getElementById("btn-simpan-nama").addEventListener("click", () => {
    const val = document.getElementById("input-nama-pengguna").value.trim();
    if (!val) return;
    state.username = val;
    saveState();
    updateGreetings();
  });

  document.getElementById("btn-tema-white").addEventListener("click", () => setTheme("white"));
  document.getElementById("btn-tema-black").addEventListener("click", () => setTheme("black"));

  document.getElementById("btn-export-txt").addEventListener("click", downloadHistoryTxt);
  document.getElementById("btn-reset-riwayat").addEventListener("click", () => {
    if (!state.history.length) return;
    if (confirm("Hapus seluruh riwayat belajar?")) {
      state.history = [];
      saveState();
      renderAkun();
    }
  });

  const modalPindai = document.getElementById("modal-pindai");
  document.getElementById("btn-buka-pindai").addEventListener("click", () => openDialogSafe(modalPindai));
  document.getElementById("btn-tutup-pindai").addEventListener("click", () => closeDialogSafe(modalPindai));
  modalPindai.addEventListener("click", (e) => {
    if (e.target === modalPindai) closeDialogSafe(modalPindai);
  });

  document.getElementById("pindai-file").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    const wrap = document.getElementById("pindai-preview-wrap");
    const img = document.getElementById("pindai-preview-img");
    if (!file) {
      wrap.classList.add("hidden");
      return;
    }
    img.src = URL.createObjectURL(file);
    wrap.classList.remove("hidden");
    document.getElementById("pindai-status").textContent = "Gambar siap dibaca";
  });

  document.getElementById("btn-proses-ocr").addEventListener("click", handleOcrExtract);
  document.getElementById("btn-analisis-pindai").addEventListener("click", handleScanAnalyze);

  const modalPanduan = document.getElementById("modal-panduan");
  document.getElementById("btn-buka-panduan").addEventListener("click", () => openDialogSafe(modalPanduan));
  document.getElementById("btn-tutup-panduan").addEventListener("click", () => closeDialogSafe(modalPanduan));
  modalPanduan.addEventListener("click", (e) => {
    if (e.target === modalPanduan) closeDialogSafe(modalPanduan);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initLogoFallback();
  setTheme(state.theme);
  updateGreetings();
  renderMapelGrid();
  renderBabCatalog();
  populateRangkumanSelect();
  renderRangkumanView(false);
  renderFlashcardView();
  renderQuizChecklist();
  renderAkun();
  bindEvents();
});
