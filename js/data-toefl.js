/* =====================================================================
   UPGRADE MY ENGLISH — DATA TOEFL CORNER
   ---------------------------------------------------------------------
   - pola      : pola soal tenses yang sering muncul
   - kataKunci : tabel "kalau ketemu kata ini → pikirkan tense ini"
   - strategi  : langkah menjawab Structure dan Written Expression
   - simulasi  : soal simulasi (format sama dengan data-soal.js,
                 tambahan kolom "bagian": "Structure" | "Written Expression")
   - waktuSimulasi : lama simulasi dalam menit
   ===================================================================== */

window.TOEFL = {
  waktuSimulasi: 12,

  pola: [
    {
      judul: "Since / For dengan Perfect Tense",
      isi: "Since dan for hampir selalu \"memanggil\" Perfect Tense. Since + titik waktu, for + lamanya waktu.",
      salah: "She has worked here since five years.",
      benar: "She has worked here for five years.",
      kunci: "Since 2010, since Monday → titik waktu. For two years → lamanya."
    },
    {
      judul: "By the time ...",
      isi: "Bentuk kata kerja setelah by the time menentukan tense bagian utama kalimat.",
      salah: "By the time we arrived, the film has started.",
      benar: "By the time we arrived, the film had started.",
      kunci: "By the time + V2 → had + V3. By the time + V1 → will have + V3."
    },
    {
      judul: "Kesesuaian waktu (sequence of tenses)",
      isi: "Kalau kata kerja utama sudah lampau (said, thought, knew, promised), bagian berikutnya ikut mundur ke bentuk lampau.",
      salah: "In 1990, experts predicted that computers will be in every home.",
      benar: "In 1990, experts predicted that computers would be in every home.",
      kunci: "said/thought/knew + will → would; + has → had."
    },
    {
      judul: "Tanda waktu lampau = Simple Past",
      isi: "Kata ago, last, yesterday, dan in + tahun lampau menunjukkan waktu yang sudah selesai. Jangan pakai have/has.",
      salah: "The museum has opened in 1902.",
      benar: "The museum opened in 1902.",
      kunci: "Waktu lampau yang jelas → V2, bukan have/has + V3."
    },
    {
      judul: "Klausa waktu tidak memakai will",
      isi: "Setelah when, before, after, as soon as, until, by the time — untuk masa depan — pakai Simple Present.",
      salah: "When the population will reach one million, the city will need more schools.",
      benar: "When the population reaches one million, the city will need more schools.",
      kunci: "when/as soon as + V1(s/es), lalu will di bagian lain."
    },
    {
      judul: "Bentuk V2 dan V3 tertukar",
      isi: "Setelah have/has/had harus V3. Kata kerja tidak beraturan sering jadi jebakan.",
      salah: "The team has went to the final twice.",
      benar: "The team has gone to the final twice.",
      kunci: "go–went–gone, begin–began–begun, write–wrote–written."
    },
    {
      judul: "Subjek dan kata kerja harus cocok",
      isi: "Subjek inti sering \"disembunyikan\" oleh frasa panjang. Cari subjek intinya, lalu cocokkan has/have, is/are, was/were.",
      salah: "The results of the survey has been published.",
      benar: "The results of the survey have been published.",
      kunci: "Abaikan frasa of ..., which ..., with ... saat mencari subjek inti."
    },
    {
      judul: "Kata kerja yang disejajarkan",
      isi: "Dua kata kerja yang dihubungkan and/but/or biasanya memakai tense yang sama.",
      salah: "The volcano erupted in 1815 and cause a cold summer.",
      benar: "The volcano erupted in 1815 and caused a cold summer.",
      kunci: "Cek kata kerja sebelum dan sesudah and."
    },
    {
      judul: "Pengandaian dan inversi",
      isi: "If tipe 3 memakai had + V3 dan would have + V3. Bentuk tanpa if dibalik menjadi Had + S + V3.",
      salah: "If the bridge was inspected earlier, the accident would have been prevented.",
      benar: "Had the bridge been inspected earlier, the accident would have been prevented.",
      kunci: "would have + V3 ↔ had + V3."
    },
    {
      judul: "Kata kerja keadaan tidak memakai -ing",
      isi: "Know, believe, belong, contain, own, seem, consist biasanya tidak dipakai dalam bentuk continuous.",
      salah: "This book is containing ten chapters.",
      benar: "This book contains ten chapters.",
      kunci: "Kalau maknanya keadaan, bukan kegiatan → bentuk simple."
    }
  ],

  kataKunci: [
    ["since, for (sampai sekarang)", "Present Perfect / Present Perfect Continuous"],
    ["ago, last, yesterday, in + tahun lampau", "Simple Past"],
    ["now, currently, at the moment", "Present Continuous"],
    ["by the time + V2, before + V2", "Past Perfect"],
    ["while, when (kegiatan panjang di masa lalu)", "Past Continuous"],
    ["by the time + V1, by + waktu masa depan", "Future Perfect"],
    ["this time tomorrow, at 8 p.m. tomorrow", "Future Continuous"],
    ["said, told, thought, knew (lampau) + akan", "Past Future (would)"],
    ["if + had + V3, Had + S + V3", "Past Future Perfect (would have + V3)"],
    ["every day, always, fakta ilmiah", "Simple Present"]
  ],

  strategi: {
    structure: [
      { t: "Cari subjek dan kata kerja utama", d: "Setiap kalimat lengkap butuh satu subjek dan satu kata kerja utama. Kalau kata kerja utamanya yang kosong, jawabannya pasti mengandung kata kerja." },
      { t: "Cari tanda waktu", d: "Garis bawahi kata seperti since, ago, by the time, when, last, tomorrow. Tanda ini menunjuk ke tense tertentu." },
      { t: "Tentukan tense, lalu cek bentuknya", d: "Misalnya Past Perfect = had + V3. Pilihan yang kurang satu bagian (had went, has be) langsung dicoret." },
      { t: "Eliminasi pilihan yang jelas salah", d: "Coret pilihan yang tidak punya kata kerja, yang punya dua kata kerja utama, atau yang bentuknya rusak. Biasanya tersisa dua pilihan; bandingkan dengan tanda waktu." }
    ],
    written: [
      { t: "Baca kalimat utuh dulu", d: "Pahami waktunya: masa lalu, sekarang, atau masa depan. Cari tanda waktu di bagian yang tidak digarisbawahi juga." },
      { t: "Periksa kata kerja yang digarisbawahi", d: "Dalam soal tenses, kesalahan paling sering ada di kata kerja: V2/V3 tertukar, -s/-es hilang, be hilang, atau has/have tidak cocok." },
      { t: "Cocokkan dengan subjek inti", d: "Abaikan frasa penjelas di tengah. \"The list of students\" → subjek intinya list (tunggal)." },
      { t: "Cek pasangan kata", d: "since/for, by the time/had, said/would, if/had. Kalau pasangannya tidak cocok, itulah kesalahannya." }
    ]
  },

  simulasi: [
    /* ----------- STRUCTURE (melengkapi kalimat) ----------- */
    { bagian: "Structure", jenis: "pg", soal: "Since the invention of the printing press, books ___ more accessible to ordinary people.", pilihan: ["became", "have become", "had become", "become"], jawaban: 1, pembahasan: "\"Since + titik waktu\" dan dampaknya masih berlanjut sampai sekarang → Present Perfect: have become. Subjeknya books (jamak), jadi have." },
    { bagian: "Structure", jenis: "pg", soal: "By the time the rescue team reached the village, the floodwaters ___.", pilihan: ["have receded", "had receded", "recede", "will recede"], jawaban: 1, pembahasan: "\"By the time + Simple Past (reached)\" → bagian utama Past Perfect: had receded. Airnya surut lebih dulu sebelum tim tiba." },
    { bagian: "Structure", jenis: "pg", soal: "The researchers announced that they ___ the results the following month.", pilihan: ["will publish", "would publish", "publish", "have published"], jawaban: 1, pembahasan: "Kata kerja pelapor lampau (announced) + \"the following month\" → Past Future: would publish." },
    { bagian: "Structure", jenis: "pg", soal: "Coral reefs ___ about one quarter of all marine species, although they cover less than one percent of the ocean floor.", pilihan: ["supporting", "support", "are supported", "supports"], jawaban: 1, pembahasan: "Ini fakta umum → Simple Present. Subjek coral reefs jamak → support (tanpa -s). \"Supporting\" bukan kata kerja utama; \"are supported\" membuat maknanya pasif dan tidak cocok." },
    { bagian: "Structure", jenis: "pg", soal: "Had the bridge been inspected earlier, the accident ___.", pilihan: ["would be prevented", "would have been prevented", "will have been prevented", "had been prevented"], jawaban: 1, pembahasan: "\"Had + S + V3\" adalah if tipe 3 yang dibalik (= If the bridge had been inspected). Pasangannya would have + V3; karena kecelakaannya dicegah (pasif) → would have been prevented." },
    { bagian: "Structure", jenis: "pg", soal: "When the first settlers arrived in the valley, the local tribes ___ there for centuries.", pilihan: ["have lived", "had been living", "are living", "will live"], jawaban: 1, pembahasan: "Ada \"for centuries\" (lamanya) sampai kejadian lampau (arrived) → Past Perfect Continuous: had been living." },
    { bagian: "Structure", jenis: "pg", soal: "Not until the late nineteenth century ___ widely used in homes.", pilihan: ["electricity became", "did electricity become", "electricity had become", "has electricity become"], jawaban: 1, pembahasan: "Kalimat yang diawali \"Not until\" harus dibalik (inversi): did + S + V1. Waktunya lampau (nineteenth century) → did electricity become." },
    { bagian: "Structure", jenis: "pg", soal: "By the year 2050, the world's population ___ nearly 10 billion, according to some estimates.", pilihan: ["reaches", "will have reached", "has reached", "reached"], jawaban: 1, pembahasan: "\"By + waktu di masa depan\" → Future Perfect: will have reached." },
    { bagian: "Structure", jenis: "pg", soal: "The museum, which ___ in 1902, attracts thousands of visitors every year.", pilihan: ["was founded", "has founded", "founded", "is founded"], jawaban: 0, pembahasan: "Tahun lampau (1902) → Simple Past. Museum didirikan oleh orang lain → pasif: was founded." },
    { bagian: "Structure", jenis: "pg", soal: "The scientists ___ the cave when they discovered a new species of spider.", pilihan: ["were exploring", "have explored", "are exploring", "explore"], jawaban: 0, pembahasan: "Kegiatan panjang (menjelajah gua) dipotong kejadian singkat (discovered) → Past Continuous: were exploring." },

    /* ----------- WRITTEN EXPRESSION (temukan kesalahan) ----------- */
    { bagian: "Written Expression", jenis: "salah", soal: "Since the library [opened] in 1995, it [serves] [more than] a million [readers].", jawaban: 1, pembahasan: "\"Since + kejadian lampau\" sampai sekarang → Present Perfect. Serves → has served." },
    { bagian: "Written Expression", jenis: "salah", soal: "The committee [has discussed] the proposal two weeks ago, but it [has not] [yet] [reached] a decision.", jawaban: 0, pembahasan: "Ada \"two weeks ago\" (waktu lampau yang jelas) → Simple Past. Has discussed → discussed." },
    { bagian: "Written Expression", jenis: "salah", soal: "By the time the concert [began], most of the audience [have] [already] [taken] their seats.", jawaban: 1, pembahasan: "\"By the time + Simple Past (began)\" → Past Perfect. Have → had." },
    { bagian: "Written Expression", jenis: "salah", soal: "In 1990, the scientist [predicted] that computers [will] [become] [common] in every home within twenty years.", jawaban: 1, pembahasan: "Kata kerja utama lampau (predicted) → will mundur menjadi would." },
    { bagian: "Written Expression", jenis: "salah", soal: "When the population of the city [will reach] one million, the government [will need] [to build] [more] schools.", jawaban: 0, pembahasan: "Klausa when untuk masa depan memakai Simple Present: will reach → reaches." },
    { bagian: "Written Expression", jenis: "salah", soal: "Mount Tambora [erupted] in 1815 and [cause] [a] cold \"year without a summer\" [in] 1816.", jawaban: 1, pembahasan: "Dua kata kerja yang dihubungkan and harus sejajar. Erupted (lampau) → cause harus caused." },
    { bagian: "Written Expression", jenis: "salah", soal: "Many students [have been] [study] English [for] [several] years.", jawaban: 1, pembahasan: "Setelah have been harus V-ing: study → studying." },
    { bagian: "Written Expression", jenis: "salah", soal: "Each of the participants [were] [given] a certificate after they [had completed] the [training].", jawaban: 0, pembahasan: "\"Each of the participants\" dihitung tunggal → were menjadi was." },
    { bagian: "Written Expression", jenis: "salah", soal: "If the company [had invested] in new technology, it [would not lose] [so many] [customers] last year.", jawaban: 1, pembahasan: "If tipe 3 (had invested, last year) → would not have lost, bukan would not lose." },
    { bagian: "Written Expression", jenis: "salah", soal: "The children [were] [playing] in the garden when it [suddenly] [begin] to rain.", jawaban: 3, pembahasan: "Kejadian singkat yang memotong di masa lalu → Simple Past: begin → began." }
  ]
};
