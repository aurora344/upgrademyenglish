/* =====================================================================
   UPGRADE MY ENGLISH — BANK SOAL LATIHAN
   ---------------------------------------------------------------------
   Setiap soal adalah satu objek. Kolom yang dipakai:
     tense     : id tense (harus sama dengan id di data-tenses.js)
     level     : "mudah" | "sedang" | "sulit"
     jenis     : "pg"     = pilihan ganda
                 "isian"  = melengkapi kata kerja
                 "salah"  = temukan kesalahan (gaya Written Expression)
     soal      : teks soal
     pilihan   : (khusus "pg") daftar jawaban. Urutan pilihan diacak otomatis.
     jawaban   : "pg"    → nomor urut pilihan yang benar, mulai dari 0
                 "isian" → daftar jawaban yang diterima, misalnya ["doesn't like", "does not like"]
                 "salah" → nomor bagian yang salah: 0 = A, 1 = B, 2 = C, 3 = D
     pembahasan: penjelasan singkat yang muncul setelah siswa menjawab

   Untuk soal "salah", beri kurung siku [ ... ] pada 4 bagian yang digarisbawahi.
   Contoh: "She [always] [go] to the library [on] [Saturdays]."  → jawaban: 1 (B)

   5 soal "Latihan singkat" di setiap halaman materi diambil acak dari bank ini.
   ===================================================================== */

window.SOAL = [
  /* ---------------- SIMPLE PRESENT ---------------- */
  { tense: "simple-present", level: "mudah", jenis: "pg", soal: "My sister ___ to school by bike every day.", pilihan: ["goes", "go", "going", "is go"], jawaban: 0, pembahasan: "Subjek \"my sister\" = she, jadi kata kerjanya V1 + s. \"Every day\" menunjukkan kebiasaan." },
  { tense: "simple-present", level: "mudah", jenis: "pg", soal: "___ your father work on Saturdays?", pilihan: ["Do", "Does", "Is", "Are"], jawaban: 1, pembahasan: "\"Your father\" = he, jadi kalimat tanyanya memakai Does + S + V1." },
  { tense: "simple-present", level: "sedang", jenis: "pg", soal: "The earth ___ around the sun.", pilihan: ["move", "moved", "moves", "is move"], jawaban: 2, pembahasan: "Ini fakta ilmiah, jadi pakai Simple Present. Subjek \"the earth\" tunggal, jadi moves." },
  { tense: "simple-present", level: "sulit", jenis: "pg", soal: "The list of new students ___ on the board.", pilihan: ["are", "were", "be", "is"], jawaban: 3, pembahasan: "Subjek intinya \"the list\" (tunggal), bukan \"students\". Jadi pakai is." },
  { tense: "simple-present", level: "mudah", jenis: "isian", soal: "Water ___ (boil) at 100 degrees Celsius.", jawaban: ["boils"], pembahasan: "Fakta ilmiah memakai Simple Present. \"Water\" tunggal, jadi boils." },
  { tense: "simple-present", level: "sedang", jenis: "isian", soal: "Andi ___ (not/like) spicy food.", jawaban: ["doesn't like", "does not like"], pembahasan: "Kalimat negatif untuk he/she: does not + V1. Kata kerjanya kembali polos: like." },
  { tense: "simple-present", level: "sedang", jenis: "isian", soal: "The train to Surabaya ___ (leave) at 7 p.m. every night.", jawaban: ["leaves"], pembahasan: "Jadwal tetap memakai Simple Present. \"The train\" tunggal, jadi leaves." },
  { tense: "simple-present", level: "mudah", jenis: "salah", soal: "She [always] [go] to the library [on] [Saturdays].", jawaban: 1, pembahasan: "Subjek she butuh V1 + s/es: go → goes." },
  { tense: "simple-present", level: "sedang", jenis: "salah", soal: "My brother [doesn't] [likes] [watching] horror movies [at night].", jawaban: 1, pembahasan: "Setelah doesn't, kata kerja kembali ke V1 polos: likes → like." },
  { tense: "simple-present", level: "sulit", jenis: "salah", soal: "Each of the students [have] [a] dictionary that [helps] them [understand] new words.", jawaban: 0, pembahasan: "\"Each of the students\" dihitung tunggal, jadi have → has." },

  /* ---------------- PRESENT CONTINUOUS ---------------- */
  { tense: "present-continuous", level: "mudah", jenis: "pg", soal: "Look! The children ___ in the rain.", pilihan: ["play", "plays", "are playing", "played"], jawaban: 2, pembahasan: "\"Look!\" menunjukkan sesuatu sedang terjadi sekarang. Subjek jamak → are playing." },
  { tense: "present-continuous", level: "mudah", jenis: "pg", soal: "Please be quiet. The baby ___.", pilihan: ["is sleeping", "sleeps", "sleep", "slept"], jawaban: 0, pembahasan: "Bayinya sedang tidur saat ini, jadi pakai is + V-ing." },
  { tense: "present-continuous", level: "sedang", jenis: "pg", soal: "I ___ the answer to this question.", pilihan: ["am knowing", "know", "knowing", "am know"], jawaban: 1, pembahasan: "Know adalah kata kerja keadaan (stative), jadi tidak memakai -ing. Yang benar: I know." },
  { tense: "present-continuous", level: "sulit", jenis: "pg", soal: "Currently, the government ___ a new program to reduce plastic waste.", pilihan: ["develop", "has develop", "develops", "is developing"], jawaban: 3, pembahasan: "\"Currently\" = saat ini sedang. Subjek tunggal → is developing." },
  { tense: "present-continuous", level: "mudah", jenis: "isian", soal: "Listen! Someone ___ (sing) in the next room.", jawaban: ["is singing"], pembahasan: "\"Listen!\" menandakan kegiatan sedang berlangsung. Someone tunggal → is singing." },
  { tense: "present-continuous", level: "sedang", jenis: "isian", soal: "We ___ (not/study) right now; we are taking a break.", jawaban: ["are not studying", "aren't studying"], pembahasan: "Negatif Present Continuous: are + not + V-ing." },
  { tense: "present-continuous", level: "sedang", jenis: "isian", soal: "My parents ___ (visit) my uncle in Medan this week.", jawaban: ["are visiting"], pembahasan: "\"This week\" = kegiatan sementara pada periode ini. Subjek jamak → are visiting." },
  { tense: "present-continuous", level: "mudah", jenis: "salah", soal: "Right now, the students [are] [write] [an essay] [in] class.", jawaban: 1, pembahasan: "Setelah are harus V-ing: write → writing." },
  { tense: "present-continuous", level: "sedang", jenis: "salah", soal: "She [is] [cooking] in the kitchen and [her brother] [watching] TV.", jawaban: 3, pembahasan: "Bagian kedua punya subjek sendiri (her brother), jadi butuh is: watching → is watching." },
  { tense: "present-continuous", level: "sulit", jenis: "salah", soal: "This box [is containing] old books [that] my grandfather [kept] [for years].", jawaban: 0, pembahasan: "Contain adalah kata kerja keadaan, jadi tidak memakai -ing: is containing → contains." },

  /* ---------------- PRESENT PERFECT ---------------- */
  { tense: "present-perfect", level: "mudah", jenis: "pg", soal: "I ___ my homework. Can I play now?", pilihan: ["finish", "am finish", "have finished", "finishing"], jawaban: 2, pembahasan: "PR-nya sudah selesai dan hasilnya terasa sekarang (boleh main). Pakai have + V3." },
  { tense: "present-perfect", level: "mudah", jenis: "pg", soal: "She has lived in Bogor ___ 2018.", pilihan: ["since", "for", "ago", "in"], jawaban: 0, pembahasan: "2018 adalah titik waktu, jadi pakai since." },
  { tense: "present-perfect", level: "sedang", jenis: "pg", soal: "We have known each other ___ ten years.", pilihan: ["since", "ago", "for", "during"], jawaban: 2, pembahasan: "\"Ten years\" adalah lamanya waktu, jadi pakai for." },
  { tense: "present-perfect", level: "sulit", jenis: "pg", soal: "Since the new manager arrived, the company ___ a lot.", pilihan: ["changes", "changed", "is changing", "has changed"], jawaban: 3, pembahasan: "Since + kejadian lampau, lalu berlanjut sampai sekarang → has + V3." },
  { tense: "present-perfect", level: "mudah", jenis: "isian", soal: "Have you ever ___ (eat) rendang?", jawaban: ["eaten"], pembahasan: "Setelah have harus V3: eat – ate – eaten." },
  { tense: "present-perfect", level: "sedang", jenis: "isian", soal: "They ___ (not/finish) the project yet.", jawaban: ["have not finished", "haven't finished"], pembahasan: "\"Yet\" dipakai di Present Perfect. Negatif: have not + V3." },
  { tense: "present-perfect", level: "sulit", jenis: "isian", soal: "Rina ___ (be) sick since last Monday.", jawaban: ["has been"], pembahasan: "Ada since (sampai sekarang) dan kalimat nominal (sick) → has been." },
  { tense: "present-perfect", level: "mudah", jenis: "salah", soal: "I [have] [saw] that movie [three times] [already].", jawaban: 1, pembahasan: "Setelah have harus V3: saw → seen." },
  { tense: "present-perfect", level: "sedang", jenis: "salah", soal: "My father [has worked] at the hospital [since] fifteen years [and] [still] enjoys it.", jawaban: 1, pembahasan: "\"Fifteen years\" adalah lamanya waktu, jadi since → for." },
  { tense: "present-perfect", level: "sulit", jenis: "salah", soal: "She [has visited] Lombok [last year] [with] her [classmates].", jawaban: 0, pembahasan: "Ada \"last year\" (waktu lampau yang jelas), jadi harus Simple Past: has visited → visited." },

  /* ---------------- PRESENT PERFECT CONTINUOUS ---------------- */
  { tense: "present-perfect-continuous", level: "mudah", jenis: "pg", soal: "I ___ for you for an hour! Where have you been?", pilihan: ["wait", "was wait", "am wait", "have been waiting"], jawaban: 3, pembahasan: "Menunggu sejak sejam lalu sampai sekarang → have been + V-ing." },
  { tense: "present-perfect-continuous", level: "sedang", jenis: "pg", soal: "It ___ since this morning, so the streets are wet.", pilihan: ["rains", "has been raining", "rained", "is rain"], jawaban: 1, pembahasan: "Since this morning sampai sekarang, menekankan prosesnya → has been raining." },
  { tense: "present-perfect-continuous", level: "sedang", jenis: "pg", soal: "How long ___ English?", pilihan: ["you have been learning", "are you learn", "have you been learning", "did you learning"], jawaban: 2, pembahasan: "Kalimat tanya: Have + S + been + V-ing. Urutan have lalu you." },
  { tense: "present-perfect-continuous", level: "sulit", jenis: "pg", soal: "Her eyes are red because she ___.", pilihan: ["has been crying", "cried", "cries", "is cry"], jawaban: 0, pembahasan: "Kegiatan baru selesai dan hasilnya terlihat sekarang (mata merah) → has been crying." },
  { tense: "present-perfect-continuous", level: "mudah", jenis: "isian", soal: "We ___ (practice) this song for two weeks.", jawaban: ["have been practicing", "have been practising"], pembahasan: "For two weeks sampai sekarang → have been + V-ing." },
  { tense: "present-perfect-continuous", level: "sedang", jenis: "isian", soal: "She ___ (work) on her thesis since August.", jawaban: ["has been working"], pembahasan: "Since August sampai sekarang, subjek she → has been working." },
  { tense: "present-perfect-continuous", level: "sulit", jenis: "isian", soal: "He ___ (not/sleep) well lately.", jawaban: ["has not been sleeping", "hasn't been sleeping"], pembahasan: "\"Lately\" + kegiatan yang berlangsung → has not been + V-ing." },
  { tense: "present-perfect-continuous", level: "mudah", jenis: "salah", soal: "They [have] [been] [play] games [for] three hours.", jawaban: 2, pembahasan: "Setelah been harus V-ing: play → playing." },
  { tense: "present-perfect-continuous", level: "sedang", jenis: "salah", soal: "My mother [has been] [cook] in the kitchen [since] [early morning].", jawaban: 1, pembahasan: "Setelah has been harus V-ing: cook → cooking." },
  { tense: "present-perfect-continuous", level: "sulit", jenis: "salah", soal: "The students [has been] [preparing] for the exam [for] [several weeks].", jawaban: 0, pembahasan: "\"The students\" jamak, jadi has been → have been." },

  /* ---------------- SIMPLE PAST ---------------- */
  { tense: "simple-past", level: "mudah", jenis: "pg", soal: "We ___ to the zoo last Sunday.", pilihan: ["go", "gone", "went", "going"], jawaban: 2, pembahasan: "\"Last Sunday\" = masa lalu, jadi pakai V2: went." },
  { tense: "simple-past", level: "mudah", jenis: "pg", soal: "___ you see the news yesterday?", pilihan: ["Did", "Do", "Were", "Have"], jawaban: 0, pembahasan: "Kalimat tanya Simple Past: Did + S + V1." },
  { tense: "simple-past", level: "sedang", jenis: "pg", soal: "She didn't ___ the bus this morning.", pilihan: ["caught", "catch", "catches", "catching"], jawaban: 1, pembahasan: "Setelah didn't, kata kerja kembali ke V1: catch." },
  { tense: "simple-past", level: "sulit", jenis: "pg", soal: "The first Indonesian satellite, Palapa A1, ___ in 1976.", pilihan: ["has launched", "launches", "has been launched", "was launched"], jawaban: 3, pembahasan: "Ada tahun lampau (1976), dan satelit itu diluncurkan oleh orang lain → bentuk pasif lampau: was launched." },
  { tense: "simple-past", level: "mudah", jenis: "isian", soal: "I ___ (buy) a new bag two days ago.", jawaban: ["bought"], pembahasan: "\"Ago\" = Simple Past. buy – bought – bought." },
  { tense: "simple-past", level: "sedang", jenis: "isian", soal: "They ___ (be) very tired after the trip.", jawaban: ["were"], pembahasan: "Kalimat nominal lampau dengan subjek jamak → were." },
  { tense: "simple-past", level: "sulit", jenis: "isian", soal: "My grandfather ___ (teach) at this school in 1985.", jawaban: ["taught"], pembahasan: "Tahun lampau → V2. teach – taught – taught." },
  { tense: "simple-past", level: "mudah", jenis: "salah", soal: "Yesterday, I [go] to the market [with] my mother [and] [bought] some fruit.", jawaban: 0, pembahasan: "Ada yesterday, jadi go → went (sejajar dengan bought)." },
  { tense: "simple-past", level: "sedang", jenis: "salah", soal: "He [didn't] [came] to the meeting [because] he [was] sick.", jawaban: 1, pembahasan: "Setelah didn't harus V1: came → come." },
  { tense: "simple-past", level: "sulit", jenis: "salah", soal: "Ten years ago, the village [has] [only] one school, but now it [has] [three].", jawaban: 0, pembahasan: "\"Ten years ago\" = Simple Past, jadi has yang pertama → had." },

  /* ---------------- PAST CONTINUOUS ---------------- */
  { tense: "past-continuous", level: "mudah", jenis: "pg", soal: "At 8 p.m. last night, I ___ dinner.", pilihan: ["have", "am having", "was having", "had had"], jawaban: 2, pembahasan: "Jam tertentu di masa lalu + kegiatan yang sedang berlangsung → was + V-ing." },
  { tense: "past-continuous", level: "sedang", jenis: "pg", soal: "While Mom was cooking, Dad ___ the newspaper.", pilihan: ["was reading", "reads", "is reading", "has read"], jawaban: 0, pembahasan: "Dua kegiatan berlangsung bersamaan di masa lalu → keduanya Past Continuous." },
  { tense: "past-continuous", level: "sedang", jenis: "pg", soal: "I was taking a bath when the phone ___.", pilihan: ["rings", "was ringing", "ring", "rang"], jawaban: 3, pembahasan: "Kejadian singkat yang memotong memakai Simple Past: rang." },
  { tense: "past-continuous", level: "sulit", jenis: "pg", soal: "What ___ when the earthquake happened?", pilihan: ["did you do", "were you doing", "you were doing", "have you done"], jawaban: 1, pembahasan: "Menanyakan kegiatan yang sedang berlangsung saat gempa terjadi → were you doing." },
  { tense: "past-continuous", level: "mudah", jenis: "isian", soal: "They ___ (play) football at 4 p.m. yesterday.", jawaban: ["were playing"], pembahasan: "Jam tertentu di masa lalu, subjek jamak → were playing." },
  { tense: "past-continuous", level: "sedang", jenis: "isian", soal: "She ___ (not/listen) when the teacher explained the rules.", jawaban: ["was not listening", "wasn't listening"], pembahasan: "Negatif Past Continuous: was not + V-ing." },
  { tense: "past-continuous", level: "sulit", jenis: "isian", soal: "While we ___ (walk) home, it started to rain.", jawaban: ["were walking"], pembahasan: "While + kegiatan panjang → Past Continuous, subjek we → were walking." },
  { tense: "past-continuous", level: "mudah", jenis: "salah", soal: "When I [arrived], my sister [was] [watch] TV [in] the living room.", jawaban: 2, pembahasan: "Setelah was harus V-ing: watch → watching." },
  { tense: "past-continuous", level: "sedang", jenis: "salah", soal: "The students [was] [doing] a group project [when] the bell [rang].", jawaban: 0, pembahasan: "\"The students\" jamak, jadi was → were." },
  { tense: "past-continuous", level: "sulit", jenis: "salah", soal: "As the teacher [was explaining] the lesson, two students [were] [whisper] [to] each other.", jawaban: 2, pembahasan: "Setelah were harus V-ing: whisper → whispering." },

  /* ---------------- PAST PERFECT ---------------- */
  { tense: "past-perfect", level: "mudah", jenis: "pg", soal: "When we arrived at the cinema, the movie ___.", pilihan: ["already started", "has already started", "already starts", "had already started"], jawaban: 3, pembahasan: "Filmnya mulai lebih dulu sebelum kami tiba → had + V3." },
  { tense: "past-perfect", level: "sedang", jenis: "pg", soal: "She was sad because she ___ her wallet.", pilihan: ["had lost", "loses", "has lost", "is losing"], jawaban: 0, pembahasan: "Kehilangan dompet terjadi lebih dulu dan menjadi sebab dia sedih (lampau) → had lost." },
  { tense: "past-perfect", level: "sedang", jenis: "pg", soal: "By the time the police came, the thief ___.", pilihan: ["escaped", "has escaped", "had escaped", "escapes"], jawaban: 2, pembahasan: "By the time + Simple Past → bagian utama Past Perfect." },
  { tense: "past-perfect", level: "sulit", jenis: "pg", soal: "I didn't recognize him because I ___ him before.", pilihan: ["never met", "had never met", "have never met", "never meet"], jawaban: 1, pembahasan: "Belum pernah bertemu sebelum titik di masa lalu → had never met." },
  { tense: "past-perfect", level: "mudah", jenis: "isian", soal: "The train ___ (leave) before we got to the station.", jawaban: ["had left"], pembahasan: "Keretanya pergi lebih dulu → had + V3 (leave – left – left)." },
  { tense: "past-perfect", level: "sedang", jenis: "isian", soal: "After she ___ (finish) her homework, she went to bed.", jawaban: ["had finished"], pembahasan: "Menyelesaikan PR terjadi sebelum tidur → had finished." },
  { tense: "past-perfect", level: "sulit", jenis: "isian", soal: "They ___ (not/eat) anything before the exam started.", jawaban: ["had not eaten", "hadn't eaten"], pembahasan: "Sebelum ujian dimulai (lampau) → had not + V3 (eat – ate – eaten)." },
  { tense: "past-perfect", level: "mudah", jenis: "salah", soal: "Before I came, the guests [had] [already] [went] [home].", jawaban: 2, pembahasan: "Setelah had harus V3: went → gone." },
  { tense: "past-perfect", level: "sedang", jenis: "salah", soal: "By the time Rani [arrived], the class [has] [already] [begun].", jawaban: 1, pembahasan: "By the time + Simple Past → had, bukan has." },
  { tense: "past-perfect", level: "sulit", jenis: "salah", soal: "He [told] me that he [has] never [seen] such a beautiful beach [before].", jawaban: 1, pembahasan: "Kata kerja pelapornya lampau (told), jadi has mundur menjadi had." },

  /* ---------------- PAST PERFECT CONTINUOUS ---------------- */
  { tense: "past-perfect-continuous", level: "mudah", jenis: "pg", soal: "We ___ for an hour when it started to rain.", pilihan: ["have been walking", "had been walking", "walked", "are walking"], jawaban: 1, pembahasan: "Sudah berjalan selama sejam sampai hujan turun (lampau) → had been walking." },
  { tense: "past-perfect-continuous", level: "sedang", jenis: "pg", soal: "She was tired because she ___ all day.", pilihan: ["has been working", "works", "had been working", "is working"], jawaban: 2, pembahasan: "Penyebab lelah di masa lalu, menekankan lamanya → had been working." },
  { tense: "past-perfect-continuous", level: "sedang", jenis: "pg", soal: "The road was wet because it ___.", pilihan: ["had been raining", "rains", "has rained", "is raining"], jawaban: 0, pembahasan: "Hujan sebelumnya menyebabkan jalan basah (lampau) → had been raining." },
  { tense: "past-perfect-continuous", level: "sulit", jenis: "pg", soal: "How long ___ in Jakarta before you moved to Bandung?", pilihan: ["have you been living", "you had been living", "did you been living", "had you been living"], jawaban: 3, pembahasan: "Kalimat tanya: Had + S + been + V-ing." },
  { tense: "past-perfect-continuous", level: "mudah", jenis: "isian", soal: "I ___ (wait) for two hours when he finally came.", jawaban: ["had been waiting"], pembahasan: "Lamanya menunggu sampai dia datang (lampau) → had been waiting." },
  { tense: "past-perfect-continuous", level: "sedang", jenis: "isian", soal: "They ___ (play) for 30 minutes when the referee stopped the game.", jawaban: ["had been playing"], pembahasan: "For 30 minutes + when + Simple Past → had been playing." },
  { tense: "past-perfect-continuous", level: "sulit", jenis: "isian", soal: "He failed the test because he ___ (not/study) seriously.", jawaban: ["had not been studying", "hadn't been studying"], pembahasan: "Penyebab di masa lalu, menekankan proses → had not been studying." },
  { tense: "past-perfect-continuous", level: "mudah", jenis: "salah", soal: "I [had] [been] [wait] for the bus [for] 40 minutes before it came.", jawaban: 2, pembahasan: "Setelah been harus V-ing: wait → waiting." },
  { tense: "past-perfect-continuous", level: "sedang", jenis: "salah", soal: "His eyes [were] red because he [has been] [crying] [for] hours.", jawaban: 1, pembahasan: "Ceritanya lampau (were), jadi has been → had been." },
  { tense: "past-perfect-continuous", level: "sulit", jenis: "salah", soal: "The workers [had been] [building] the bridge [since] two years when the flood [destroyed] it.", jawaban: 2, pembahasan: "\"Two years\" adalah lamanya waktu, jadi since → for." },

  /* ---------------- SIMPLE FUTURE ---------------- */
  { tense: "simple-future", level: "mudah", jenis: "pg", soal: "I think it ___ tomorrow.", pilihan: ["rain", "will rain", "rained", "raining"], jawaban: 1, pembahasan: "Perkiraan (I think) tentang masa depan → will + V1." },
  { tense: "simple-future", level: "mudah", jenis: "pg", soal: "Don't worry. I ___ you with your homework.", pilihan: ["helped", "am help", "helps", "will help"], jawaban: 3, pembahasan: "Janji atau tawaran → will + V1." },
  { tense: "simple-future", level: "sedang", jenis: "pg", soal: "Look at those dark clouds! It ___ rain.", pilihan: ["is going to", "will to", "going to", "goes to"], jawaban: 0, pembahasan: "Perkiraan dengan bukti yang terlihat (awan gelap) → be going to." },
  { tense: "simple-future", level: "sulit", jenis: "pg", soal: "I will call you as soon as I ___ in Jakarta.", pilihan: ["will arrive", "arrived", "arrive", "am arriving"], jawaban: 2, pembahasan: "Setelah \"as soon as\" untuk masa depan, pakai Simple Present: arrive." },
  { tense: "simple-future", level: "mudah", jenis: "isian", soal: "She ___ (be) 17 next month.", jawaban: ["will be"], pembahasan: "Next month + kalimat nominal → will be." },
  { tense: "simple-future", level: "sedang", jenis: "isian", soal: "We ___ (not/go) to school next Monday because it's a holiday.", jawaban: ["will not go", "won't go"], pembahasan: "Negatif Simple Future: will not / won't + V1." },
  { tense: "simple-future", level: "sulit", jenis: "isian", soal: "If it rains this afternoon, we ___ (stay) at home.", jawaban: ["will stay"], pembahasan: "If tipe 1: if + Simple Present, will + V1." },
  { tense: "simple-future", level: "mudah", jenis: "salah", soal: "My uncle [will] [comes] [to] our house [next week].", jawaban: 1, pembahasan: "Setelah will harus V1 polos: comes → come." },
  { tense: "simple-future", level: "sedang", jenis: "salah", soal: "They [will] [to visit] [their] grandparents [tomorrow].", jawaban: 1, pembahasan: "Setelah will tidak memakai to: to visit → visit." },
  { tense: "simple-future", level: "sulit", jenis: "salah", soal: "When the teacher [will arrive], the students [will start] [the] presentation [immediately].", jawaban: 0, pembahasan: "Klausa when untuk masa depan memakai Simple Present: will arrive → arrives." },

  /* ---------------- FUTURE CONTINUOUS ---------------- */
  { tense: "future-continuous", level: "mudah", jenis: "pg", soal: "This time tomorrow, I ___ on the beach.", pilihan: ["will lie", "am lying", "will be lying", "lie"], jawaban: 2, pembahasan: "\"This time tomorrow\" + kegiatan sedang berlangsung → will be + V-ing." },
  { tense: "future-continuous", level: "sedang", jenis: "pg", soal: "Don't call me at 7 p.m. I ___ dinner then.", pilihan: ["will be having", "will have had", "have", "had"], jawaban: 0, pembahasan: "Pada jam 7 nanti, kegiatan makan sedang berlangsung → will be having." },
  { tense: "future-continuous", level: "sedang", jenis: "pg", soal: "___ your laptop tonight? I need to borrow it.", pilihan: ["Will you using", "Will you be using", "Are you use", "Do you be using"], jawaban: 1, pembahasan: "Menanyakan rencana dengan sopan: Will + S + be + V-ing." },
  { tense: "future-continuous", level: "sulit", jenis: "pg", soal: "When you arrive at the airport, I ___ for you at Gate 3.", pilihan: ["wait", "have waited", "waited", "will be waiting"], jawaban: 3, pembahasan: "Saat kamu tiba nanti, saya sedang menunggu → will be waiting." },
  { tense: "future-continuous", level: "mudah", jenis: "isian", soal: "At 10 a.m. tomorrow, we ___ (take) the English test.", jawaban: ["will be taking"], pembahasan: "Jam tertentu di masa depan + kegiatan berlangsung → will be taking." },
  { tense: "future-continuous", level: "sedang", jenis: "isian", soal: "She ___ (not/work) this weekend, so she can join us.", jawaban: ["will not be working", "won't be working"], pembahasan: "Negatif: will not be + V-ing." },
  { tense: "future-continuous", level: "sulit", jenis: "isian", soal: "This time next week, they ___ (fly) to Tokyo.", jawaban: ["will be flying"], pembahasan: "\"This time next week\" = sedang berlangsung di masa depan → will be flying." },
  { tense: "future-continuous", level: "mudah", jenis: "salah", soal: "At 9 p.m. tonight, I [will] [be] [watch] the final match [on] TV.", jawaban: 2, pembahasan: "Setelah will be harus V-ing: watch → watching." },
  { tense: "future-continuous", level: "sedang", jenis: "salah", soal: "This time next month, she [will] [being] [traveling] [around] Bali.", jawaban: 1, pembahasan: "Setelah will harus be (V1), bukan being: will be traveling." },
  { tense: "future-continuous", level: "sulit", jenis: "salah", soal: "When you [will come] home tonight, we [will be] [having] [dinner].", jawaban: 0, pembahasan: "Klausa when untuk masa depan memakai Simple Present: will come → come." },

  /* ---------------- FUTURE PERFECT ---------------- */
  { tense: "future-perfect", level: "mudah", jenis: "pg", soal: "By next June, I ___ from university.", pilihan: ["will graduate", "graduated", "have graduated", "will have graduated"], jawaban: 3, pembahasan: "By + waktu masa depan → will have + V3." },
  { tense: "future-perfect", level: "sedang", jenis: "pg", soal: "By the time you wake up, I ___ for work.", pilihan: ["will leave", "will have left", "leave", "had left"], jawaban: 1, pembahasan: "By the time + Simple Present → Future Perfect: will have left." },
  { tense: "future-perfect", level: "sedang", jenis: "pg", soal: "She ___ the report by Friday, so you can read it on Saturday.", pilihan: ["will have finished", "has finished", "finishes", "will finishing"], jawaban: 0, pembahasan: "Selesai sebelum batas waktu (by Friday) → will have finished." },
  { tense: "future-perfect", level: "sulit", jenis: "pg", soal: "By the time the guests ___, we will have cleaned the house.", pilihan: ["will arrive", "arrived", "arrive", "will have arrived"], jawaban: 2, pembahasan: "Setelah by the time untuk masa depan pakai Simple Present: arrive." },
  { tense: "future-perfect", level: "mudah", jenis: "isian", soal: "By 9 p.m., I ___ (finish) my homework.", jawaban: ["will have finished"], pembahasan: "By + jam di masa depan → will have + V3." },
  { tense: "future-perfect", level: "sedang", jenis: "isian", soal: "By next month, they ___ (build) the new bridge.", jawaban: ["will have built"], pembahasan: "By next month → will have + V3 (build – built – built)." },
  { tense: "future-perfect", level: "sulit", jenis: "isian", soal: "In June, my parents ___ (be) married for 25 years.", jawaban: ["will have been"], pembahasan: "Kalimat nominal Future Perfect: will have been." },
  { tense: "future-perfect", level: "mudah", jenis: "salah", soal: "By the end of this year, she [will] [have] [wrote] [three] novels.", jawaban: 2, pembahasan: "Setelah have harus V3: wrote → written." },
  { tense: "future-perfect", level: "sedang", jenis: "salah", soal: "By the time we [will get] there, the concert [will have] [already] [started].", jawaban: 0, pembahasan: "Setelah by the time untuk masa depan pakai Simple Present: will get → get." },
  { tense: "future-perfect", level: "sulit", jenis: "salah", soal: "By the time she retires, she [will has] [worked] [here] [for] 30 years.", jawaban: 0, pembahasan: "Setelah will selalu have: will has → will have." },

  /* ---------------- FUTURE PERFECT CONTINUOUS ---------------- */
  { tense: "future-perfect-continuous", level: "mudah", jenis: "pg", soal: "By December, I ___ English for five years.", pilihan: ["will be teaching", "will have been teaching", "have been teaching", "will teaching"], jawaban: 1, pembahasan: "By + masa depan dan for + lamanya → will have been + V-ing." },
  { tense: "future-perfect-continuous", level: "sedang", jenis: "pg", soal: "By 5 p.m., we ___ for three hours.", pilihan: ["will wait", "have waited", "will have been waiting", "are waiting"], jawaban: 2, pembahasan: "Lamanya menunggu sampai jam 5 nanti → will have been waiting." },
  { tense: "future-perfect-continuous", level: "sedang", jenis: "pg", soal: "When she retires next year, she ___ at this company for 30 years.", pilihan: ["works", "has been working", "will work", "will have been working"], jawaban: 3, pembahasan: "Lamanya bekerja sampai kejadian di masa depan (pensiun) → will have been working." },
  { tense: "future-perfect-continuous", level: "sulit", jenis: "pg", soal: "How long ___ by the time you graduate?", pilihan: ["will you have been studying", "will you be study", "have you been studying", "you will have been studying"], jawaban: 0, pembahasan: "Kalimat tanya: Will + S + have been + V-ing." },
  { tense: "future-perfect-continuous", level: "mudah", jenis: "isian", soal: "By next year, I ___ (live) in this city for ten years.", jawaban: ["will have been living", "will have lived"], pembahasan: "By + masa depan dan for + lamanya → will have been living. (Will have lived juga benar; bentuk -ing lebih menekankan prosesnya.)" },
  { tense: "future-perfect-continuous", level: "sedang", jenis: "isian", soal: "At 10 a.m., the students ___ (take) the test for two hours.", jawaban: ["will have been taking"], pembahasan: "Lamanya kegiatan sampai jam 10 nanti → will have been taking." },
  { tense: "future-perfect-continuous", level: "sulit", jenis: "isian", soal: "By the time he arrives, I ___ (wait) for an hour.", jawaban: ["will have been waiting"], pembahasan: "By the time + Simple Present dan for + lamanya → will have been waiting." },
  { tense: "future-perfect-continuous", level: "mudah", jenis: "salah", soal: "By next month, she [will] [have] [been] [work] here for a year.", jawaban: 3, pembahasan: "Setelah been harus V-ing: work → working." },
  { tense: "future-perfect-continuous", level: "sedang", jenis: "salah", soal: "By 2030, Mr. Budi [will have] [being] [teaching] at this school [for] 25 years.", jawaban: 1, pembahasan: "Setelah have harus been (V3 dari be), bukan being." },
  { tense: "future-perfect-continuous", level: "sulit", jenis: "salah", soal: "By the time the plane [will land], the passengers [will have been] [sitting] [for] 14 hours.", jawaban: 0, pembahasan: "Setelah by the time untuk masa depan pakai Simple Present: will land → lands." },

  /* ---------------- PAST FUTURE ---------------- */
  { tense: "past-future", level: "mudah", jenis: "pg", soal: "She said that she ___ me the next day.", pilihan: ["will call", "calls", "would call", "calling"], jawaban: 2, pembahasan: "Kata kerja pelapornya lampau (said) → would + V1." },
  { tense: "past-future", level: "sedang", jenis: "pg", soal: "If I had more money, I ___ a new laptop.", pilihan: ["would buy", "will buy", "buy", "bought"], jawaban: 0, pembahasan: "If tipe 2: if + V2, would + V1." },
  { tense: "past-future", level: "sedang", jenis: "pg", soal: "I knew the test ___ difficult.", pilihan: ["will be", "is", "be", "would be"], jawaban: 3, pembahasan: "Knew (lampau) → bagian berikutnya memakai would. Kalimat nominal → would be." },
  { tense: "past-future", level: "sulit", jenis: "pg", soal: "When we were children, our grandmother ___ us stories every night.", pilihan: ["will tell", "would tell", "would told", "tells"], jawaban: 1, pembahasan: "Kebiasaan di masa lalu bisa memakai would + V1." },
  { tense: "past-future", level: "mudah", jenis: "isian", soal: "He promised that he ___ (help) me with my project.", jawaban: ["would help"], pembahasan: "Promised (lampau) → would + V1." },
  { tense: "past-future", level: "sedang", jenis: "isian", soal: "They said it ___ (not/be) expensive.", jawaban: ["would not be", "wouldn't be"], pembahasan: "Said (lampau) + kalimat nominal negatif → would not be." },
  { tense: "past-future", level: "sulit", jenis: "isian", soal: "If I were you, I ___ (take) the TOEFL test this year.", jawaban: ["would take"], pembahasan: "If I were you (if tipe 2) → would + V1." },
  { tense: "past-future", level: "mudah", jenis: "salah", soal: "My friend [said] [that] she [will] [come] to my party.", jawaban: 2, pembahasan: "Said (lampau) → will berubah menjadi would." },
  { tense: "past-future", level: "sedang", jenis: "salah", soal: "He [told] me he [would] [to bring] [his] guitar.", jawaban: 2, pembahasan: "Setelah would langsung V1, tanpa to: to bring → bring." },
  { tense: "past-future", level: "sulit", jenis: "salah", soal: "If I [have] a car, I [would] [drive] you [home].", jawaban: 0, pembahasan: "If tipe 2 memakai V2 di bagian if: have → had." },

  /* ---------------- PAST FUTURE CONTINUOUS ---------------- */
  { tense: "past-future-continuous", level: "mudah", jenis: "pg", soal: "She told me she ___ at the library the next afternoon.", pilihan: ["will be studying", "is studying", "studies", "would be studying"], jawaban: 3, pembahasan: "Told (lampau) + sedang berlangsung nanti → would be + V-ing." },
  { tense: "past-future-continuous", level: "sedang", jenis: "pg", soal: "I thought you ___, so I didn't call you.", pilihan: ["would be sleeping", "will be sleeping", "sleep", "are sleeping"], jawaban: 0, pembahasan: "Thought (lampau) + perkiraan kegiatan sedang berlangsung → would be sleeping." },
  { tense: "past-future-continuous", level: "sedang", jenis: "pg", soal: "If it weren't raining, the children ___ outside.", pilihan: ["will be playing", "would be playing", "are playing", "would playing"], jawaban: 1, pembahasan: "Pengandaian kegiatan yang sedang berlangsung → would be + V-ing." },
  { tense: "past-future-continuous", level: "sulit", jenis: "pg", soal: "They said they ___ around Europe the following month.", pilihan: ["will be traveling", "would traveling", "would be traveling", "will travel"], jawaban: 2, pembahasan: "Said (lampau) → would be + V-ing. \"Would traveling\" salah karena tidak ada be." },
  { tense: "past-future-continuous", level: "mudah", jenis: "isian", soal: "He said he ___ (wait) for me at the station.", jawaban: ["would be waiting"], pembahasan: "Said (lampau) + kegiatan sedang berlangsung → would be waiting." },
  { tense: "past-future-continuous", level: "sedang", jenis: "isian", soal: "I knew they ___ (not/sleep) at that time.", jawaban: ["would not be sleeping", "wouldn't be sleeping"], pembahasan: "Negatif: would not be + V-ing." },
  { tense: "past-future-continuous", level: "sulit", jenis: "isian", soal: "She said that at 8 p.m. the next day she ___ (teach) a class.", jawaban: ["would be teaching"], pembahasan: "Jam tertentu di masa depan dari sudut masa lalu → would be teaching." },
  { tense: "past-future-continuous", level: "mudah", jenis: "salah", soal: "He said he [would] [be] [work] late [that] night.", jawaban: 2, pembahasan: "Setelah would be harus V-ing: work → working." },
  { tense: "past-future-continuous", level: "sedang", jenis: "salah", soal: "Mira said she [will be] [waiting] for us [at] the [gate].", jawaban: 0, pembahasan: "Said (lampau) → will be berubah menjadi would be." },
  { tense: "past-future-continuous", level: "sulit", jenis: "salah", soal: "I [thought] you [would sleeping] [when] I [called].", jawaban: 1, pembahasan: "Bentuknya kurang be: would sleeping → would be sleeping." },

  /* ---------------- PAST FUTURE PERFECT ---------------- */
  { tense: "past-future-perfect", level: "mudah", jenis: "pg", soal: "If I had studied harder, I ___ the exam.", pilihan: ["would pass", "will pass", "passed", "would have passed"], jawaban: 3, pembahasan: "If + had + V3 → would have + V3 (pengandaian masa lalu)." },
  { tense: "past-future-perfect", level: "sedang", jenis: "pg", soal: "If you had told me, I ___ you.", pilihan: ["would have helped", "would help", "will help", "helped"], jawaban: 0, pembahasan: "If tipe 3: would have + V3." },
  { tense: "past-future-perfect", level: "sedang", jenis: "pg", soal: "I ___ the book, but I didn't have enough money.", pilihan: ["will have bought", "would have bought", "would buy", "buy"], jawaban: 1, pembahasan: "Sesuatu yang tadinya mau dilakukan di masa lalu, tapi tidak terjadi → would have bought." },
  { tense: "past-future-perfect", level: "sulit", jenis: "pg", soal: "___ about the meeting, I would have come.", pilihan: ["If I knew", "I had known", "Had I known", "Have I known"], jawaban: 2, pembahasan: "Bentuk if tipe 3 tanpa if dibalik: Had + S + V3 (= If I had known)." },
  { tense: "past-future-perfect", level: "mudah", jenis: "isian", soal: "If it hadn't rained, we ___ (go) to the beach.", jawaban: ["would have gone"], pembahasan: "If tipe 3 → would have + V3 (go – went – gone)." },
  { tense: "past-future-perfect", level: "sedang", jenis: "isian", soal: "They ___ (not/lose) if they had practiced more.", jawaban: ["would not have lost", "wouldn't have lost"], pembahasan: "Negatif: would not have + V3 (lose – lost – lost)." },
  { tense: "past-future-perfect", level: "sulit", jenis: "isian", soal: "She said she ___ (finish) the report by Friday.", jawaban: ["would have finished"], pembahasan: "Kalimat tidak langsung dari Future Perfect: will have → would have finished." },
  { tense: "past-future-perfect", level: "mudah", jenis: "salah", soal: "If I had known, I [would] [have] [help] [you].", jawaban: 2, pembahasan: "Setelah have harus V3: help → helped." },
  { tense: "past-future-perfect", level: "sedang", jenis: "salah", soal: "If she [knew] the answer yesterday, she [would have] [raised] [her] hand.", jawaban: 0, pembahasan: "If tipe 3 memakai had + V3: knew → had known." },
  { tense: "past-future-perfect", level: "sulit", jenis: "salah", soal: "We [would have] [went] to the concert if the tickets [had not been] [sold out].", jawaban: 1, pembahasan: "Setelah have harus V3: went → gone." },

  /* ---------------- PAST FUTURE PERFECT CONTINUOUS ---------------- */
  { tense: "past-future-perfect-continuous", level: "mudah", jenis: "pg", soal: "She told me that by December she ___ for ten years.", pilihan: ["will have been teaching", "would have been teaching", "would teaching", "has been teaching"], jawaban: 1, pembahasan: "Told (lampau) + by + for → would have been + V-ing." },
  { tense: "past-future-perfect-continuous", level: "sedang", jenis: "pg", soal: "If the bus had come on time, I ___ in the rain for an hour.", pilihan: ["won't have been standing", "wouldn't stand", "wouldn't have been standing", "didn't stand"], jawaban: 2, pembahasan: "Pengandaian masa lalu yang menekankan lamanya → wouldn't have been standing." },
  { tense: "past-future-perfect-continuous", level: "sedang", jenis: "pg", soal: "He said that by noon they ___ for six hours.", pilihan: ["would have been driving", "will have been driving", "would driving", "have been driving"], jawaban: 0, pembahasan: "Said (lampau) + by + for → would have been driving." },
  { tense: "past-future-perfect-continuous", level: "sulit", jenis: "pg", soal: "If we hadn't moved, we ___ in Medan for 15 years by now.", pilihan: ["will have been living", "would be lived", "had been living", "would have been living"], jawaban: 3, pembahasan: "Pengandaian (if + had + V3) dan lamanya (for 15 years) → would have been living." },
  { tense: "past-future-perfect-continuous", level: "mudah", jenis: "isian", soal: "He said that by June he ___ (work) there for five years.", jawaban: ["would have been working"], pembahasan: "Said (lampau) + by + for → would have been working." },
  { tense: "past-future-perfect-continuous", level: "sedang", jenis: "isian", soal: "If the teacher hadn't stopped us, we ___ (talk) all class long.", jawaban: ["would have been talking"], pembahasan: "Pengandaian masa lalu tentang kegiatan yang berlangsung lama → would have been talking." },
  { tense: "past-future-perfect-continuous", level: "sulit", jenis: "isian", soal: "I ___ (not/wait) so long if you had told me you would be late.", jawaban: ["would not have been waiting", "wouldn't have been waiting"], pembahasan: "Negatif: would not have been + V-ing." },
  { tense: "past-future-perfect-continuous", level: "mudah", jenis: "salah", soal: "She said that by June she [would] [have] [been] [teach] for ten years.", jawaban: 3, pembahasan: "Setelah been harus V-ing: teach → teaching." },
  { tense: "past-future-perfect-continuous", level: "sedang", jenis: "salah", soal: "He said that by 2025 he [will have been] [working] [there] [for] two decades.", jawaban: 0, pembahasan: "Said (lampau) → will have been berubah menjadi would have been." },
  { tense: "past-future-perfect-continuous", level: "sulit", jenis: "salah", soal: "If I [had stayed] in that company, I [would been] [working] there [for] 12 years by now.", jawaban: 1, pembahasan: "Bentuknya kurang have: would been → would have been." }
];
