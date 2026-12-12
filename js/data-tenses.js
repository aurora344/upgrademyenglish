/* =====================================================================
   UPGRADE MY ENGLISH — DATA MATERI 16 TENSES
   ---------------------------------------------------------------------
   Cara mengedit:
   - Setiap tense adalah satu objek { ... } di dalam array TENSES.
   - "id" dipakai sebagai alamat halaman (contoh: index.html#simple-present).
     Jangan mengubah id kalau siswa sudah memakai website (progress
     mereka tersimpan berdasarkan id ini).
   - "grup" harus salah satu dari: Present, Past, Future, Past Future.
   - Urutan di array = urutan tombol "Tense Sebelumnya / Berikutnya".
   - Di dalam "rumus", setiap blok punya pos / neg / tanya.
     Isinya: ["rumus", "contoh kalimat"].
     Kalau bentuk nominal tidak lazim, pakai "catatan" sebagai ganti pos/neg/tanya.
   - Tanda petik di dalam teks: pakai \' atau tulis teks di dalam "...".
   ===================================================================== */

window.TENSES = [
  /* ============================ PRESENT ============================ */
  {
    id: "simple-present",
    nama: "Simple Present",
    grup: "Present",
    ringkas: "Kebiasaan, fakta, dan jadwal tetap",
    pengertian: "Simple Present dipakai untuk hal yang terjadi berulang-ulang (kebiasaan), fakta, dan kebenaran umum. Pokoknya, sesuatu yang \"biasanya\" atau \"memang begitu\". Kata kerjanya memakai bentuk pertama (V1). Kalau subjeknya he, she, it, atau satu orang/benda, kata kerjanya ditambah -s atau -es.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja (makan, pergi, belajar).",
        pos: ["S + V1 (+s/es)", "She drinks milk every morning."],
        neg: ["S + do/does + not + V1", "She does not drink coffee."],
        tanya: ["Do/Does + S + V1?", "Does she drink milk every morning?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tidak ada kata kerja. Isinya kata sifat, kata benda, atau keterangan tempat.",
        pos: ["S + am/is/are + adj/noun/adv", "I am a student."],
        neg: ["S + am/is/are + not + adj/noun/adv", "They are not at home."],
        tanya: ["Am/Is/Are + S + adj/noun/adv?", "Is he tired?"]
      }
    ],
    fungsi: [
      { f: "Kebiasaan atau rutinitas", c: "I wake up at 5 a.m. every day." },
      { f: "Fakta umum dan kebenaran ilmiah", c: "Water boils at 100 degrees Celsius." },
      { f: "Jadwal tetap (kereta, pelajaran, film)", c: "The train leaves at 7 p.m." },
      { f: "Perasaan, pendapat, dan keadaan", c: "I like fried rice." }
    ],
    signal: ["always", "usually", "often", "sometimes", "seldom", "rarely", "never", "every day", "every week", "once a week", "twice a month", "on Mondays"],
    contoh: [
      { en: "My mother cooks breakfast every morning.", id: "Ibu saya memasak sarapan setiap pagi." },
      { en: "The sun rises in the east.", id: "Matahari terbit di timur." },
      { en: "We don't go to school on Sundays.", id: "Kami tidak pergi ke sekolah pada hari Minggu." },
      { en: "Does your brother play futsal?", id: "Apakah kakakmu bermain futsal?" },
      { en: "The class starts at 7 a.m.", id: "Kelas dimulai pukul 7 pagi." },
      { en: "I am hungry.", id: "Saya lapar." }
    ],
    kesalahan: [
      { salah: "She go to school by bus.", benar: "She goes to school by bus.", alasan: "Subjek she (orang ketiga tunggal) butuh kata kerja + s/es." },
      { salah: "He doesn't likes durian.", benar: "He doesn't like durian.", alasan: "Setelah does/doesn't, kata kerja kembali ke V1 polos tanpa -s. Tanda -s sudah \"dipakai\" oleh does." },
      { salah: "I am agree with you.", benar: "I agree with you.", alasan: "Agree sudah kata kerja, jadi tidak perlu am. Jangan gabungkan be dengan V1." }
    ],
    toefl: "TOEFL sering menguji kesesuaian subjek dan kata kerja (subject–verb agreement). Subjek inti sering dipisah oleh frasa panjang, misalnya \"The list of new students ARE on the board\" — yang benar \"is\", karena subjek intinya \"the list\". Fakta ilmiah hampir selalu memakai Simple Present."
  },
  {
    id: "present-continuous",
    nama: "Present Continuous",
    grup: "Present",
    ringkas: "Sedang terjadi sekarang",
    pengertian: "Present Continuous dipakai untuk kegiatan yang sedang berlangsung sekarang, saat kita berbicara. Rumusnya selalu ada am/is/are lalu kata kerja + -ing. Tense ini juga bisa dipakai untuk rencana dekat yang sudah pasti.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + am/is/are + V-ing", "I am studying English now."],
        neg: ["S + am/is/are + not + V-ing", "She is not watching TV."],
        tanya: ["Am/Is/Are + S + V-ing?", "Are they playing football?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Untuk sikap atau perilaku sementara (hanya saat ini).",
        pos: ["S + am/is/are + being + adj", "He is being very rude today."],
        neg: ["S + am/is/are + not + being + adj", "You are not being serious."],
        tanya: ["Am/Is/Are + S + being + adj?", "Is she being honest?"]
      }
    ],
    fungsi: [
      { f: "Sedang terjadi saat berbicara", c: "Look! The baby is sleeping." },
      { f: "Kegiatan sementara pada periode ini", c: "I am living with my aunt this month." },
      { f: "Rencana pasti dalam waktu dekat", c: "We are visiting Grandma tomorrow." },
      { f: "Perubahan yang sedang berlangsung", c: "The weather is getting hotter." },
      { f: "Keluhan tentang kebiasaan (dengan always)", c: "He is always coming late!" }
    ],
    signal: ["now", "right now", "at the moment", "at present", "currently", "today", "this week", "these days", "Look!", "Listen!"],
    contoh: [
      { en: "I am doing my homework right now.", id: "Saya sedang mengerjakan PR sekarang." },
      { en: "Listen! Someone is knocking on the door.", id: "Dengar! Seseorang sedang mengetuk pintu." },
      { en: "They are not studying at the moment; they are sleeping.", id: "Mereka tidak sedang belajar saat ini; mereka sedang tidur." },
      { en: "Is your sister cooking in the kitchen?", id: "Apakah kakak perempuanmu sedang memasak di dapur?" },
      { en: "We are preparing for the TOEFL test this month.", id: "Kami sedang bersiap untuk tes TOEFL bulan ini." },
      { en: "Prices are going up these days.", id: "Harga-harga sedang naik akhir-akhir ini." }
    ],
    kesalahan: [
      { salah: "I am understanding the lesson.", benar: "I understand the lesson.", alasan: "Kata kerja keadaan (stative verb) seperti understand, know, like, believe, own biasanya tidak memakai -ing." },
      { salah: "She cooking now.", benar: "She is cooking now.", alasan: "Jangan lupa am/is/are sebelum V-ing." },
      { salah: "They are play games.", benar: "They are playing games.", alasan: "Setelah am/is/are, kata kerjanya harus berakhiran -ing." }
    ],
    toefl: "Kata kerja keadaan (know, believe, own, belong, contain, seem) hampir tidak pernah dipakai dalam bentuk continuous — ini jebakan favorit di Written Expression. Kalau ada \"now, at the moment, currently\", cari bentuk am/is/are + V-ing yang lengkap."
  },
  {
    id: "present-perfect",
    nama: "Present Perfect",
    grup: "Present",
    ringkas: "Sudah terjadi, hasilnya terasa sampai sekarang",
    pengertian: "Present Perfect dipakai untuk kejadian yang sudah terjadi dan hasilnya masih terasa sekarang, atau yang dimulai di masa lalu dan masih berlanjut sampai sekarang. Kapan tepatnya terjadi tidak penting. Rumusnya have/has + V3 (kata kerja bentuk ketiga).",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk ketiga (V3).",
        pos: ["S + have/has + V3", "I have finished my homework."],
        neg: ["S + have/has + not + V3", "She has not eaten lunch yet."],
        tanya: ["Have/Has + S + V3?", "Have you ever been to Bali?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai been.",
        pos: ["S + have/has + been + adj/noun/adv", "They have been friends since childhood."],
        neg: ["S + have/has + not + been + adj/noun/adv", "He has not been well lately."],
        tanya: ["Have/Has + S + been + adj/noun/adv?", "Have you been busy this week?"]
      }
    ],
    fungsi: [
      { f: "Pengalaman (pernah/belum pernah)", c: "I have visited Yogyakarta three times." },
      { f: "Baru saja selesai", c: "She has just arrived." },
      { f: "Dimulai di masa lalu dan masih berlanjut", c: "We have lived here since 2015." },
      { f: "Hasilnya masih terasa sekarang", c: "I have lost my key, so I can't get in." }
    ],
    signal: ["already", "yet", "just", "ever", "never", "since", "for", "so far", "recently", "lately", "up to now", "how long"],
    contoh: [
      { en: "I have already eaten.", id: "Saya sudah makan." },
      { en: "She has never seen snow.", id: "Dia belum pernah melihat salju." },
      { en: "We have known each other for ten years.", id: "Kami sudah saling kenal selama sepuluh tahun." },
      { en: "Have you finished the assignment yet?", id: "Apakah kamu sudah menyelesaikan tugasnya?" },
      { en: "My father has worked at this company since 2010.", id: "Ayah saya sudah bekerja di perusahaan ini sejak 2010." },
      { en: "Rina has been sick since Monday.", id: "Rina sudah sakit sejak hari Senin." }
    ],
    kesalahan: [
      { salah: "I have seen him yesterday.", benar: "I saw him yesterday.", alasan: "Kalau waktunya jelas di masa lalu (yesterday, ago, last week), pakai Simple Past, bukan Present Perfect." },
      { salah: "She has live here for five years.", benar: "She has lived here for five years.", alasan: "Setelah have/has harus V3, bukan V1." },
      { salah: "I have studied English since three years.", benar: "I have studied English for three years.", alasan: "Since + titik waktu (2019, Monday). For + lamanya waktu (three years, two hours)." }
    ],
    toefl: "Pola paling sering: since/for. Since diikuti titik waktu (since 2010, since Monday, since I was a child). For diikuti lamanya waktu (for two years). Kalau ada since/for yang berlanjut sampai sekarang, jawabannya have/has + V3. Kalau ada yesterday, ago, last, atau in + tahun lampau, berarti bukan Present Perfect."
  },
  {
    id: "present-perfect-continuous",
    nama: "Present Perfect Continuous",
    grup: "Present",
    ringkas: "Sudah lama dan masih terus berlangsung",
    pengertian: "Present Perfect Continuous dipakai untuk kegiatan yang dimulai di masa lalu dan masih terus dilakukan sampai sekarang. Yang ditekankan adalah lamanya atau prosesnya. Rumusnya have/has + been + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + have/has + been + V-ing", "I have been waiting for an hour."],
        neg: ["S + have/has + not + been + V-ing", "She has not been sleeping well."],
        tanya: ["Have/Has + S + been + V-ing?", "How long have you been learning English?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak dipakai di tense ini. Untuk keadaan (kata sifat/benda), pakai Present Perfect: \"She has been sick for three days.\""
      }
    ],
    fungsi: [
      { f: "Menekankan lamanya kegiatan sampai sekarang", c: "They have been playing games for three hours." },
      { f: "Baru selesai dan hasilnya terlihat", c: "I'm tired because I have been running." },
      { f: "Kegiatan yang diulang-ulang sampai sekarang", c: "She has been calling you all morning." }
    ],
    signal: ["for", "since", "all day", "all morning", "how long", "lately", "recently"],
    contoh: [
      { en: "I have been studying for the TOEFL since August.", id: "Saya sudah belajar untuk TOEFL sejak Agustus (dan masih belajar)." },
      { en: "It has been raining all day.", id: "Hujan turun sepanjang hari." },
      { en: "How long have you been waiting here?", id: "Sudah berapa lama kamu menunggu di sini?" },
      { en: "He has not been working on his thesis lately.", id: "Dia tidak mengerjakan skripsinya akhir-akhir ini." },
      { en: "Your eyes are red. Have you been crying?", id: "Matamu merah. Apakah kamu habis menangis?" },
      { en: "We have been practicing this song for two weeks.", id: "Kami sudah berlatih lagu ini selama dua minggu." }
    ],
    kesalahan: [
      { salah: "I have been knowing her for years.", benar: "I have known her for years.", alasan: "Know adalah kata kerja keadaan, jadi pakai Present Perfect biasa, bukan -ing." },
      { salah: "She has been work here since 2020.", benar: "She has been working here since 2020.", alasan: "Setelah been, kata kerja harus berakhiran -ing." },
      { salah: "I am waiting here for two hours.", benar: "I have been waiting here for two hours.", alasan: "Ada lamanya waktu (for two hours) sampai sekarang, jadi pakai have been + V-ing." }
    ],
    toefl: "Soal biasanya menghilangkan satu bagian: been atau -ing. Cek tiga komponennya lengkap: have/has – been – V-ing. Ingat juga: subjek tunggal memakai has, subjek jamak memakai have."
  },

  /* ============================== PAST ============================== */
  {
    id: "simple-past",
    nama: "Simple Past",
    grup: "Past",
    ringkas: "Sudah terjadi dan selesai di masa lalu",
    pengertian: "Simple Past dipakai untuk kejadian yang terjadi dan sudah selesai di masa lalu. Biasanya waktunya jelas, misalnya kemarin atau tahun lalu. Kata kerjanya memakai bentuk kedua (V2), misalnya went, ate, studied.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk kedua (V2).",
        pos: ["S + V2", "I watched a movie last night."],
        neg: ["S + did + not + V1", "We did not go to school yesterday."],
        tanya: ["Did + S + V1?", "Did you call me?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai was/were.",
        pos: ["S + was/were + adj/noun/adv", "She was absent yesterday."],
        neg: ["S + was/were + not + adj/noun/adv", "They were not at the party."],
        tanya: ["Was/Were + S + adj/noun/adv?", "Were you angry?"]
      }
    ],
    fungsi: [
      { f: "Selesai di masa lalu dengan waktu yang jelas", c: "I met my teacher at the mall yesterday." },
      { f: "Rangkaian kejadian berurutan", c: "He woke up, took a shower, and went to school." },
      { f: "Kebiasaan di masa lalu", c: "When I was a kid, I flew kites every afternoon." },
      { f: "Bercerita", c: "Once upon a time, a king lived in a big castle." }
    ],
    signal: ["yesterday", "last night", "last week", "last year", "ago", "in 2019", "when I was a child", "just now", "this morning (sudah lewat)"],
    contoh: [
      { en: "I bought a new phone last week.", id: "Saya membeli HP baru minggu lalu." },
      { en: "She didn't come to class yesterday.", id: "Dia tidak masuk kelas kemarin." },
      { en: "Did they win the match?", id: "Apakah mereka memenangkan pertandingan itu?" },
      { en: "We were very happy at the graduation.", id: "Kami sangat bahagia saat wisuda." },
      { en: "My grandfather lived in Surabaya in 1980.", id: "Kakek saya tinggal di Surabaya pada tahun 1980." },
      { en: "The students went home two hours ago.", id: "Para siswa pulang dua jam yang lalu." }
    ],
    kesalahan: [
      { salah: "I didn't went to school.", benar: "I didn't go to school.", alasan: "Setelah did/didn't, kata kerja kembali ke V1. Tanda lampau sudah dibawa oleh did." },
      { salah: "She buyed a bag.", benar: "She bought a bag.", alasan: "Buy adalah kata kerja tidak beraturan (irregular): buy – bought – bought." },
      { salah: "Yesterday I go to the market.", benar: "Yesterday I went to the market.", alasan: "Ada yesterday, jadi kata kerjanya harus V2." }
    ],
    toefl: "Kata ago, last, yesterday, dan in + tahun lampau adalah tanda Simple Past, bukan Present Perfect. Hafalkan kata kerja tidak beraturan: TOEFL suka menukar V2 dan V3, misalnya \"He has went\" (salah) — yang benar \"He went\" atau \"He has gone\"."
  },
  {
    id: "past-continuous",
    nama: "Past Continuous",
    grup: "Past",
    ringkas: "Sedang terjadi pada suatu waktu di masa lalu",
    pengertian: "Past Continuous dipakai untuk kegiatan yang sedang berlangsung pada waktu tertentu di masa lalu. Sering dipakai bersama Simple Past ketika ada kejadian lain yang \"memotong\". Rumusnya was/were + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + was/were + V-ing", "I was sleeping at 10 p.m. last night."],
        neg: ["S + was/were + not + V-ing", "They were not listening to the teacher."],
        tanya: ["Was/Were + S + V-ing?", "Was she crying when you came?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Untuk sikap atau perilaku sementara di masa lalu.",
        pos: ["S + was/were + being + adj", "He was being silly at the party."],
        neg: ["S + was/were + not + being + adj", "You were not being fair."],
        tanya: ["Was/Were + S + being + adj?", "Was he being rude?"]
      }
    ],
    fungsi: [
      { f: "Sedang terjadi pada jam tertentu di masa lalu", c: "At 8 p.m. yesterday, I was having dinner." },
      { f: "Kegiatan yang dipotong kejadian lain", c: "I was taking a bath when the phone rang." },
      { f: "Dua kegiatan berlangsung bersamaan", c: "While Mom was cooking, Dad was reading the newspaper." },
      { f: "Menggambarkan suasana dalam cerita", c: "The sun was shining and the birds were singing." }
    ],
    signal: ["while", "when", "as", "at that time", "at 7 p.m. yesterday", "all day yesterday", "this time last week"],
    contoh: [
      { en: "I was studying when the lights went out.", id: "Saya sedang belajar ketika lampu padam." },
      { en: "What were you doing at 9 last night?", id: "Apa yang sedang kamu lakukan jam 9 tadi malam?" },
      { en: "She was not paying attention during the lesson.", id: "Dia tidak sedang memperhatikan selama pelajaran." },
      { en: "While we were walking home, it started to rain.", id: "Saat kami sedang berjalan pulang, hujan mulai turun." },
      { en: "They were playing football at 4 p.m. yesterday.", id: "Mereka sedang bermain sepak bola jam 4 sore kemarin." },
      { en: "Was Dimas sleeping when you called him?", id: "Apakah Dimas sedang tidur ketika kamu meneleponnya?" }
    ],
    kesalahan: [
      { salah: "When I arrived, she cooking.", benar: "When I arrived, she was cooking.", alasan: "Butuh was/were sebelum V-ing." },
      { salah: "While I was watching TV, the phone was ringing.", benar: "While I was watching TV, the phone rang.", alasan: "Kegiatan panjang memakai Past Continuous, kejadian singkat yang memotong memakai Simple Past." },
      { salah: "They was playing in the yard.", benar: "They were playing in the yard.", alasan: "I/he/she/it memakai was; you/we/they memakai were." }
    ],
    toefl: "Pola yang sering muncul: \"while + Past Continuous, Simple Past\" atau \"when + Simple Past, Past Continuous\". Cek juga kecocokan was (subjek tunggal) dan were (subjek jamak)."
  },
  {
    id: "past-perfect",
    nama: "Past Perfect",
    grup: "Past",
    ringkas: "Sudah selesai sebelum kejadian lampau lain",
    pengertian: "Past Perfect dipakai untuk kejadian yang sudah selesai SEBELUM kejadian lain di masa lalu. Gampangnya: \"masa lalunya masa lalu\". Rumusnya had + V3.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk ketiga (V3).",
        pos: ["S + had + V3", "The train had left when we arrived."],
        neg: ["S + had + not + V3", "I had not finished my homework before the teacher came."],
        tanya: ["Had + S + V3?", "Had you eaten before you left?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai had been.",
        pos: ["S + had + been + adj/noun/adv", "She had been a teacher before she became a writer."],
        neg: ["S + had + not + been + adj/noun/adv", "They had not been there before."],
        tanya: ["Had + S + been + adj/noun/adv?", "Had he been sick before the exam?"]
      }
    ],
    fungsi: [
      { f: "Kejadian pertama dari dua kejadian lampau", c: "When I got to the cinema, the movie had started." },
      { f: "Menjelaskan sebab keadaan di masa lalu", c: "He was sad because he had lost his wallet." },
      { f: "Pengalaman sebelum titik tertentu di masa lalu", c: "I had never flown before 2020." },
      { f: "Kalimat pengandaian masa lalu (if)", c: "If I had studied, I would have passed." }
    ],
    signal: ["before", "after", "by the time", "already", "when", "until", "never ... before"],
    contoh: [
      { en: "By the time we arrived, the class had already begun.", id: "Saat kami tiba, kelas sudah dimulai." },
      { en: "She had finished her work before she went home.", id: "Dia sudah menyelesaikan pekerjaannya sebelum pulang." },
      { en: "I didn't know him because I had never met him.", id: "Saya tidak mengenalnya karena belum pernah bertemu dengannya." },
      { en: "Had you ever seen the sea before you moved to Bali?", id: "Apakah kamu pernah melihat laut sebelum pindah ke Bali?" },
      { en: "After he had eaten, he took a nap.", id: "Setelah makan, dia tidur siang." },
      { en: "The shop had closed when I got there.", id: "Tokonya sudah tutup ketika saya sampai di sana." }
    ],
    kesalahan: [
      { salah: "Before I came, she already left.", benar: "Before I came, she had already left.", alasan: "Dia pergi lebih dulu daripada saya datang, jadi kejadian pertama memakai had + V3." },
      { salah: "I had went there before.", benar: "I had gone there before.", alasan: "Setelah had harus V3 (gone), bukan V2 (went)." },
      { salah: "By the time I arrive, the bus had left.", benar: "By the time I arrived, the bus had left.", alasan: "Ceritanya di masa lalu, jadi kedua bagian kalimat harus sama-sama lampau." }
    ],
    toefl: "\"By the time + Simple Past\" → bagian utama memakai Past Perfect. \"By the time + Simple Present\" → bagian utama memakai Future Perfect. Ini salah satu pola favorit TOEFL."
  },
  {
    id: "past-perfect-continuous",
    nama: "Past Perfect Continuous",
    grup: "Past",
    ringkas: "Sudah lama berlangsung sebelum kejadian lampau lain",
    pengertian: "Past Perfect Continuous dipakai untuk kegiatan yang sudah berlangsung selama beberapa waktu sampai terjadi kejadian lain di masa lalu. Yang ditekankan adalah lamanya. Rumusnya had + been + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + had + been + V-ing", "I had been waiting for two hours when he finally came."],
        neg: ["S + had + not + been + V-ing", "She had not been sleeping long when the alarm rang."],
        tanya: ["Had + S + been + V-ing?", "How long had you been living there before you moved?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak dipakai di tense ini. Untuk keadaan, pakai Past Perfect: \"He had been sick for a week before he went to the doctor.\""
      }
    ],
    fungsi: [
      { f: "Lamanya kegiatan sebelum kejadian lampau lain", c: "We had been walking for an hour when it started to rain." },
      { f: "Menjelaskan penyebab keadaan di masa lalu", c: "She was tired because she had been working all day." }
    ],
    signal: ["for", "since", "before", "by the time", "how long", "when", "all day"],
    contoh: [
      { en: "They had been playing for 30 minutes when the referee stopped the game.", id: "Mereka sudah bermain selama 30 menit ketika wasit menghentikan pertandingan." },
      { en: "His eyes were red because he had been crying.", id: "Matanya merah karena dia habis menangis." },
      { en: "I had been living in Jakarta for five years before I moved to Bandung.", id: "Saya sudah tinggal di Jakarta selama lima tahun sebelum pindah ke Bandung." },
      { en: "How long had you been learning English before you took the test?", id: "Sudah berapa lama kamu belajar bahasa Inggris sebelum ikut tes itu?" },
      { en: "She had not been studying hard, so she failed.", id: "Dia tidak belajar dengan serius, jadi dia gagal." },
      { en: "The road was wet because it had been raining.", id: "Jalannya basah karena habis hujan." }
    ],
    kesalahan: [
      { salah: "I had been wait for an hour.", benar: "I had been waiting for an hour.", alasan: "Setelah been, kata kerja harus berakhiran -ing." },
      { salah: "He has been working there for 10 years when the factory closed.", benar: "He had been working there for 10 years when the factory closed.", alasan: "Pabriknya tutup di masa lalu (closed), jadi pakai had been, bukan has been." },
      { salah: "I had been knowing him since school.", benar: "I had known him since school.", alasan: "Know adalah kata kerja keadaan, jadi tidak memakai -ing." }
    ],
    toefl: "Biasanya muncul bersama \"for + lamanya waktu\" dan \"when/before + Simple Past\". Pastikan bentuknya lengkap: had + been + V-ing."
  },

  /* ============================= FUTURE ============================= */
  {
    id: "simple-future",
    nama: "Simple Future",
    grup: "Future",
    ringkas: "Akan terjadi di masa depan",
    pengertian: "Simple Future dipakai untuk hal yang akan terjadi di masa depan. Bentuknya will + V1, atau am/is/are going to + V1. Will dipakai untuk keputusan spontan, janji, dan perkiraan. Going to dipakai untuk rencana yang sudah dipikirkan sebelumnya.",
    rumus: [
      {
        judul: "Kalimat Verbal (will)",
        ket: "Ada kata kerja bentuk pertama (V1).",
        pos: ["S + will + V1", "I will call you tonight."],
        neg: ["S + will + not (won't) + V1", "She will not come tomorrow."],
        tanya: ["Will + S + V1?", "Will you help me?"]
      },
      {
        judul: "Kalimat Verbal (going to)",
        ket: "Untuk rencana yang sudah disiapkan.",
        pos: ["S + am/is/are + going to + V1", "We are going to visit Bali next month."],
        neg: ["S + am/is/are + not + going to + V1", "I am not going to buy a new phone."],
        tanya: ["Am/Is/Are + S + going to + V1?", "Are you going to join the contest?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai will be.",
        pos: ["S + will + be + adj/noun/adv", "I will be a doctor someday."],
        neg: ["S + will + not + be + adj/noun/adv", "It will not be easy."],
        tanya: ["Will + S + be + adj/noun/adv?", "Will you be at home tonight?"]
      }
    ],
    fungsi: [
      { f: "Keputusan spontan saat itu juga", c: "The phone is ringing. I will answer it." },
      { f: "Perkiraan (prediksi)", c: "I think it will rain later." },
      { f: "Janji atau tawaran", c: "I will help you with your homework." },
      { f: "Rencana yang sudah disiapkan (going to)", c: "I am going to study abroad next year." },
      { f: "Perkiraan dengan bukti yang terlihat (going to)", c: "Look at those dark clouds! It is going to rain." }
    ],
    signal: ["tomorrow", "next week", "next month", "next year", "tonight", "soon", "later", "in 2030", "in two days"],
    contoh: [
      { en: "I will send you the file tonight.", id: "Saya akan mengirimkan filenya nanti malam." },
      { en: "They won't be late.", id: "Mereka tidak akan terlambat." },
      { en: "Will you come to my birthday party?", id: "Apakah kamu akan datang ke pesta ulang tahunku?" },
      { en: "We are going to have a test next Monday.", id: "Kami akan ada ujian Senin depan." },
      { en: "She will be 17 next month.", id: "Dia akan berumur 17 tahun bulan depan." },
      { en: "Don't worry, I will help you.", id: "Jangan khawatir, saya akan membantumu." }
    ],
    kesalahan: [
      { salah: "I will to go to Bandung.", benar: "I will go to Bandung.", alasan: "Setelah will langsung V1, tanpa to." },
      { salah: "She will comes tomorrow.", benar: "She will come tomorrow.", alasan: "Setelah will, kata kerja selalu V1 polos (tanpa -s)." },
      { salah: "When she will arrive, I will call you.", benar: "When she arrives, I will call you.", alasan: "Setelah when, if, before, after, as soon as, until, untuk masa depan pakai Simple Present, bukan will." }
    ],
    toefl: "Setelah will selalu V1 polos. Klausa waktu yang diawali when, before, after, as soon as, until tidak memakai will walaupun maknanya masa depan — sering jadi soal Written Expression."
  },
  {
    id: "future-continuous",
    nama: "Future Continuous",
    grup: "Future",
    ringkas: "Akan sedang terjadi pada waktu tertentu",
    pengertian: "Future Continuous dipakai untuk kegiatan yang akan sedang berlangsung pada waktu tertentu di masa depan. Bayangkan kamu melihat dirimu di masa depan, dan saat itu kamu sedang melakukan sesuatu. Rumusnya will + be + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + will + be + V-ing", "At 8 p.m. tomorrow, I will be watching the final match."],
        neg: ["S + will + not + be + V-ing", "She will not be working this weekend."],
        tanya: ["Will + S + be + V-ing?", "Will you be using your laptop tonight?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak lazim di tense ini. Untuk keadaan di masa depan, pakai Simple Future: \"I will be busy tomorrow.\""
      }
    ],
    fungsi: [
      { f: "Sedang berlangsung pada waktu tertentu di masa depan", c: "This time next week, we will be lying on the beach." },
      { f: "Kegiatan yang akan terpotong kejadian lain", c: "When you arrive, I will be waiting at the gate." },
      { f: "Menanyakan rencana orang dengan sopan", c: "Will you be joining us for dinner?" }
    ],
    signal: ["at this time tomorrow", "this time next week", "at 10 a.m. tomorrow", "when you arrive", "all day tomorrow"],
    contoh: [
      { en: "This time tomorrow, I will be taking the TOEFL test.", id: "Besok jam segini, saya sedang mengikuti tes TOEFL." },
      { en: "Don't call me at 7; I will be having dinner.", id: "Jangan telepon saya jam 7; saya sedang makan malam." },
      { en: "Will you be using the car this evening?", id: "Apakah kamu akan memakai mobilnya sore ini?" },
      { en: "They won't be studying at that time.", id: "Mereka tidak akan sedang belajar pada waktu itu." },
      { en: "When you get home, we will be sleeping.", id: "Ketika kamu sampai di rumah, kami sudah sedang tidur." },
      { en: "Next year, she will be studying in Australia.", id: "Tahun depan, dia akan sedang kuliah di Australia." }
    ],
    kesalahan: [
      { salah: "Tomorrow at 9, I will be study.", benar: "Tomorrow at 9, I will be studying.", alasan: "Setelah will be, kata kerja harus berakhiran -ing." },
      { salah: "When you come, I will waiting for you.", benar: "When you come, I will be waiting for you.", alasan: "Jangan lupa be di antara will dan V-ing." },
      { salah: "When you will arrive, I will be waiting.", benar: "When you arrive, I will be waiting.", alasan: "Klausa when untuk masa depan memakai Simple Present." }
    ],
    toefl: "Waktu yang spesifik di masa depan (at this time tomorrow) + kegiatan yang sedang berlangsung → will be + V-ing. Cek kelengkapan: will – be – V-ing."
  },
  {
    id: "future-perfect",
    nama: "Future Perfect",
    grup: "Future",
    ringkas: "Akan sudah selesai sebelum waktu tertentu",
    pengertian: "Future Perfect dipakai untuk kegiatan yang akan sudah selesai sebelum waktu tertentu di masa depan. Ada \"batas waktu\" di masa depan, dan kegiatannya sudah beres sebelum batas itu. Rumusnya will + have + V3.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk ketiga (V3).",
        pos: ["S + will + have + V3", "By next June, I will have graduated."],
        neg: ["S + will + not + have + V3", "She will not have finished the report by Friday."],
        tanya: ["Will + S + have + V3?", "Will you have completed the project by tomorrow?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai will have been.",
        pos: ["S + will + have + been + adj/noun/adv", "By 2030, I will have been a teacher for 20 years."],
        neg: ["S + will + not + have + been + adj/noun/adv", "By Friday, he will not have been here for a month."],
        tanya: ["Will + S + have + been + adj/noun/adv?", "Will she have been in Japan for a year by December?"]
      }
    ],
    fungsi: [
      { f: "Selesai sebelum batas waktu di masa depan", c: "By 9 p.m., I will have finished my homework." },
      { f: "Selesai sebelum kejadian lain di masa depan", c: "When you arrive, the movie will have started." },
      { f: "Lamanya sesuatu sampai titik di masa depan", c: "By next month, I will have worked here for five years." }
    ],
    signal: ["by tomorrow", "by next week", "by the end of", "by the time + Simple Present", "by then", "before"],
    contoh: [
      { en: "By the end of this month, I will have read five novels.", id: "Pada akhir bulan ini, saya akan sudah membaca lima novel." },
      { en: "By the time you wake up, I will have left for work.", id: "Saat kamu bangun nanti, saya sudah berangkat kerja." },
      { en: "Will they have finished the building by 2027?", id: "Apakah mereka akan sudah menyelesaikan gedung itu pada 2027?" },
      { en: "She won't have arrived by 7 p.m.", id: "Dia belum akan tiba pada jam 7 malam." },
      { en: "In June, my parents will have been married for 25 years.", id: "Pada bulan Juni, orang tua saya akan sudah menikah selama 25 tahun." },
      { en: "By the time the test starts, we will have studied all 16 tenses.", id: "Saat tes dimulai nanti, kita sudah mempelajari semua 16 tenses." }
    ],
    kesalahan: [
      { salah: "By the time he will come, I will have left.", benar: "By the time he comes, I will have left.", alasan: "Setelah by the time (untuk masa depan) pakai Simple Present." },
      { salah: "I will have finish it by Monday.", benar: "I will have finished it by Monday.", alasan: "Setelah will have harus V3." },
      { salah: "By next week, she will has written the essay.", benar: "By next week, she will have written the essay.", alasan: "Setelah will selalu have, walaupun subjeknya she." }
    ],
    toefl: "\"By the time + Simple Present\" → Future Perfect. \"By + waktu di masa depan\" (by next year, by 2030) juga tanda kuat. Ingat: will has selalu salah; yang benar will have."
  },
  {
    id: "future-perfect-continuous",
    nama: "Future Perfect Continuous",
    grup: "Future",
    ringkas: "Sudah berlangsung sekian lama pada titik di masa depan",
    pengertian: "Future Perfect Continuous menekankan lamanya kegiatan yang akan terus berlangsung sampai titik tertentu di masa depan. Biasanya ada dua hal: batas waktu (by ...) dan lamanya (for ...). Rumusnya will + have + been + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + will + have + been + V-ing", "By December, I will have been teaching for ten years."],
        neg: ["S + will + not + have + been + V-ing", "By next month, she will not have been working here for long."],
        tanya: ["Will + S + have + been + V-ing?", "How long will you have been studying by the time you graduate?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak dipakai di tense ini. Untuk keadaan, pakai Future Perfect: \"By June, they will have been married for 20 years.\""
      }
    ],
    fungsi: [
      { f: "Lamanya kegiatan sampai titik di masa depan", c: "By 5 p.m., we will have been waiting for three hours." },
      { f: "Lamanya kegiatan sampai kejadian lain di masa depan", c: "When she retires, she will have been working here for 30 years." }
    ],
    signal: ["by + waktu masa depan", "for + lamanya", "by the time", "how long"],
    contoh: [
      { en: "By next year, I will have been living in this city for a decade.", id: "Tahun depan, saya sudah tinggal di kota ini selama sepuluh tahun." },
      { en: "At 10 a.m., the students will have been taking the test for two hours.", id: "Pada jam 10 pagi, para siswa sudah mengerjakan tes selama dua jam." },
      { en: "How long will you have been working here by 2030?", id: "Pada 2030, sudah berapa lama kamu bekerja di sini?" },
      { en: "By the time he arrives, I will have been waiting for an hour.", id: "Saat dia tiba nanti, saya sudah menunggu selama satu jam." },
      { en: "She won't have been studying for long by the time the exam starts.", id: "Dia belum lama belajar saat ujian dimulai nanti." },
      { en: "In July, we will have been learning English together for three years.", id: "Pada bulan Juli, kita sudah belajar bahasa Inggris bersama selama tiga tahun." }
    ],
    kesalahan: [
      { salah: "By 2030, I will have been teach for 20 years.", benar: "By 2030, I will have been teaching for 20 years.", alasan: "Setelah been, kata kerja harus berakhiran -ing." },
      { salah: "By next month, he will be working here for a year.", benar: "By next month, he will have been working here for a year.", alasan: "Ada by + masa depan dan for + lamanya, jadi pakai will have been + V-ing." },
      { salah: "By the time she will graduate, she will have been studying for four years.", benar: "By the time she graduates, she will have been studying for four years.", alasan: "Setelah by the time untuk masa depan pakai Simple Present." }
    ],
    toefl: "Jarang ditanyakan langsung, tapi sering muncul sebagai pilihan jawaban. Ciri lengkapnya: \"by + masa depan\" dan \"for + lamanya\". Pastikan urutannya benar: will – have – been – V-ing."
  },

  /* =========================== PAST FUTURE =========================== */
  {
    id: "past-future",
    nama: "Past Future",
    grup: "Past Future",
    ringkas: "\"Akan\" yang dilihat dari masa lalu",
    pengertian: "Past Future artinya \"akan\", tetapi dilihat dari masa lalu. Misalnya kemarin temanmu bilang dia akan datang. Rumusnya would + V1 (atau was/were going to + V1). Tense ini sering muncul di kalimat tidak langsung (reported speech) dan kalimat pengandaian (if).",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk pertama (V1).",
        pos: ["S + would + V1", "She said she would come."],
        neg: ["S + would + not + V1", "He said he would not join the trip."],
        tanya: ["Would + S + V1?", "Would you come if I invited you?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai would be.",
        pos: ["S + would + be + adj/noun/adv", "I knew the test would be difficult."],
        neg: ["S + would + not + be + adj/noun/adv", "They said it would not be expensive."],
        tanya: ["Would + S + be + adj/noun/adv?", "Would it be fun?"]
      }
    ],
    fungsi: [
      { f: "Masa depan dilihat dari masa lalu (kalimat tidak langsung)", c: "He said he would call me the next day." },
      { f: "Rencana di masa lalu (was/were going to)", c: "I was going to visit you, but it rained." },
      { f: "Kebiasaan di masa lalu", c: "When I was a child, my grandmother would tell me stories every night." },
      { f: "Pengandaian yang tidak nyata sekarang (if tipe 2)", c: "If I had money, I would buy a new laptop." }
    ],
    signal: ["the next day", "the following week", "the day after", "a week later", "said that", "promised that", "thought that", "if + V2"],
    contoh: [
      { en: "My friend said that she would come to my house the next day.", id: "Teman saya bilang dia akan datang ke rumah saya keesokan harinya." },
      { en: "I knew you would pass the test.", id: "Saya tahu kamu akan lulus tes itu." },
      { en: "They promised they would not tell anyone.", id: "Mereka berjanji tidak akan memberi tahu siapa pun." },
      { en: "If I were you, I would study harder.", id: "Kalau saya jadi kamu, saya akan belajar lebih giat." },
      { en: "We were going to go camping, but it rained.", id: "Kami tadinya mau berkemah, tapi hujan turun." },
      { en: "When we were kids, we would play outside until dark.", id: "Waktu kecil, kami biasa bermain di luar sampai gelap." }
    ],
    kesalahan: [
      { salah: "Last week, she said she will call me.", benar: "Last week, she said she would call me.", alasan: "Kata kerja pelapornya lampau (said), jadi will mundur menjadi would." },
      { salah: "I would to go with you.", benar: "I would go with you.", alasan: "Setelah would langsung V1, tanpa to." },
      { salah: "If I have money, I would buy it.", benar: "If I had money, I would buy it.", alasan: "Pengandaian tipe 2: if + V2, lalu would + V1." }
    ],
    toefl: "Perhatikan kesesuaian waktu (sequence of tenses). Kalau kata kerja utamanya lampau (said, thought, knew, promised), bagian berikutnya memakai would, bukan will."
  },
  {
    id: "past-future-continuous",
    nama: "Past Future Continuous",
    grup: "Past Future",
    ringkas: "\"Akan sedang\" yang dilihat dari masa lalu",
    pengertian: "Past Future Continuous dipakai untuk kegiatan yang (menurut perkiraan di masa lalu) akan sedang berlangsung pada waktu tertentu. Biasanya muncul di kalimat tidak langsung dan pengandaian. Rumusnya would + be + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + would + be + V-ing", "She said she would be waiting at the station."],
        neg: ["S + would + not + be + V-ing", "I knew they would not be sleeping at that time."],
        tanya: ["Would + S + be + V-ing?", "Would he be studying at that hour?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak lazim di tense ini. Untuk keadaan, pakai Past Future: \"He said he would be busy.\""
      }
    ],
    fungsi: [
      { f: "Kalimat tidak langsung dari Future Continuous", c: "\"I will be working.\" → He said he would be working." },
      { f: "Perkiraan kegiatan yang sedang berlangsung", c: "I thought you would be sleeping by then." },
      { f: "Pengandaian kegiatan yang sedang berlangsung", c: "If he were here, he would be helping us." }
    ],
    signal: ["the next day at ...", "at that time", "said that", "thought that", "knew that", "the following morning"],
    contoh: [
      { en: "She told me she would be studying at the library the next afternoon.", id: "Dia bilang dia akan sedang belajar di perpustakaan keesokan sorenya." },
      { en: "I thought you would be sleeping, so I didn't call.", id: "Saya kira kamu sedang tidur, jadi saya tidak menelepon." },
      { en: "They said they would be traveling around Europe the following month.", id: "Mereka bilang mereka akan sedang berkeliling Eropa bulan berikutnya." },
      { en: "If it weren't raining, the children would be playing outside.", id: "Kalau tidak sedang hujan, anak-anak pasti sedang bermain di luar." },
      { en: "He promised he would not be playing games during class.", id: "Dia berjanji tidak akan main game selama pelajaran." },
      { en: "Would she be teaching at that time?", id: "Apakah dia akan sedang mengajar pada waktu itu?" }
    ],
    kesalahan: [
      { salah: "She said she will be waiting.", benar: "She said she would be waiting.", alasan: "Kata kerja pelapornya lampau (said), jadi will berubah menjadi would." },
      { salah: "He said he would be work late.", benar: "He said he would be working late.", alasan: "Setelah would be, kata kerja harus berakhiran -ing." },
      { salah: "I thought you would sleeping.", benar: "I thought you would be sleeping.", alasan: "Jangan lupa be di antara would dan V-ing." }
    ],
    toefl: "Di TOEFL, bentuk ini biasanya muncul dalam kalimat tidak langsung. Cari kata kerja pelapor yang lampau (said, told, thought), lalu pastikan bentuk would + be + V-ing lengkap."
  },
  {
    id: "past-future-perfect",
    nama: "Past Future Perfect",
    grup: "Past Future",
    ringkas: "Pengandaian masa lalu: \"seandainya dulu ...\"",
    pengertian: "Past Future Perfect dipakai untuk sesuatu yang \"akan sudah terjadi\" dilihat dari masa lalu. Paling sering dipakai untuk pengandaian masa lalu: sesuatu yang bisa saja terjadi, tapi kenyataannya tidak. Rumusnya would + have + V3.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja bentuk ketiga (V3).",
        pos: ["S + would + have + V3", "If I had studied, I would have passed."],
        neg: ["S + would + not + have + V3", "She would not have missed the bus if she had woken up earlier."],
        tanya: ["Would + S + have + V3?", "Would you have come if I had invited you?"]
      },
      {
        judul: "Kalimat Nominal",
        ket: "Tanpa kata kerja, pakai would have been.",
        pos: ["S + would + have + been + adj/noun/adv", "It would have been fun if you had joined."],
        neg: ["S + would + not + have + been + adj/noun/adv", "He would not have been late if he had taken a taxi."],
        tanya: ["Would + S + have + been + adj/noun/adv?", "Would she have been happy?"]
      }
    ],
    fungsi: [
      { f: "Pengandaian masa lalu (if tipe 3)", c: "If you had told me, I would have helped you." },
      { f: "Kalimat tidak langsung dari Future Perfect", c: "He said he would have finished by noon." },
      { f: "Hal yang tadinya mau dilakukan tapi tidak terjadi", c: "I would have called you, but my phone died." }
    ],
    signal: ["if + had + V3", "but ...", "said that ... by", "Had + S + V3 (tanpa if)"],
    contoh: [
      { en: "If it hadn't rained, we would have gone to the beach.", id: "Seandainya tidak hujan, kami pasti sudah pergi ke pantai." },
      { en: "I would have bought the book, but I didn't have enough money.", id: "Saya sebenarnya mau membeli buku itu, tapi uang saya tidak cukup." },
      { en: "She said she would have finished the report by Friday.", id: "Dia bilang dia akan sudah menyelesaikan laporan itu pada hari Jumat." },
      { en: "Would you have accepted the job if they had offered it?", id: "Apakah kamu akan menerima pekerjaan itu seandainya mereka menawarkannya?" },
      { en: "They would not have lost if they had practiced more.", id: "Mereka tidak akan kalah seandainya lebih banyak berlatih." },
      { en: "It would have been better to leave earlier.", id: "Seharusnya lebih baik kalau berangkat lebih awal." }
    ],
    kesalahan: [
      { salah: "If I had known, I would helped you.", benar: "If I had known, I would have helped you.", alasan: "Pengandaian masa lalu butuh would + have + V3." },
      { salah: "If I knew yesterday, I would have come.", benar: "If I had known yesterday, I would have come.", alasan: "Bagian if untuk pengandaian masa lalu memakai had + V3." },
      { salah: "I would have went to the party.", benar: "I would have gone to the party.", alasan: "Setelah have harus V3 (gone), bukan V2 (went)." }
    ],
    toefl: "Pola if tipe 3: \"If + had + V3, ... would have + V3\". Ada juga bentuk tanpa if yang dibalik: \"Had I known, I would have come.\" Bentuk ini sering keluar di bagian Structure."
  },
  {
    id: "past-future-perfect-continuous",
    nama: "Past Future Perfect Continuous",
    grup: "Past Future",
    ringkas: "Lamanya kegiatan dalam pengandaian masa lalu",
    pengertian: "Past Future Perfect Continuous menekankan lamanya kegiatan yang (dilihat dari masa lalu) akan terus berlangsung sampai titik tertentu, atau yang sebenarnya tidak terjadi karena hanya pengandaian. Rumusnya would + have + been + V-ing.",
    rumus: [
      {
        judul: "Kalimat Verbal",
        ket: "Ada kata kerja + -ing.",
        pos: ["S + would + have + been + V-ing", "He said that by June he would have been working there for ten years."],
        neg: ["S + would + not + have + been + V-ing", "She wouldn't have been waiting so long if the bus had come on time."],
        tanya: ["Would + S + have + been + V-ing?", "Would you have been studying all night if the test hadn't been cancelled?"]
      },
      {
        judul: "Kalimat Nominal",
        catatan: "Bentuk nominal tidak dipakai di tense ini. Untuk keadaan, pakai Past Future Perfect: \"It would have been fun.\""
      }
    ],
    fungsi: [
      { f: "Kalimat tidak langsung dari Future Perfect Continuous", c: "He said that by June he would have been working there for five years." },
      { f: "Pengandaian tentang lamanya kegiatan", c: "If she hadn't moved, she would have been living here for 20 years." }
    ],
    signal: ["by + waktu", "for + lamanya", "if + had + V3", "said that", "by now"],
    contoh: [
      { en: "She told me that by December she would have been teaching for ten years.", id: "Dia bilang pada bulan Desember dia akan sudah mengajar selama sepuluh tahun." },
      { en: "If the bus had come on time, I wouldn't have been standing in the rain for an hour.", id: "Seandainya busnya datang tepat waktu, saya tidak akan berdiri di bawah hujan selama satu jam." },
      { en: "He said that by noon they would have been driving for six hours.", id: "Dia bilang pada siang hari mereka akan sudah menyetir selama enam jam." },
      { en: "If we hadn't moved, we would have been living in Medan for 15 years by now.", id: "Seandainya kami tidak pindah, sekarang kami sudah tinggal di Medan selama 15 tahun." },
      { en: "Would you have been waiting there all day if I hadn't called?", id: "Apakah kamu akan menunggu di sana seharian seandainya saya tidak menelepon?" },
      { en: "I would have been studying abroad by now if the scholarship hadn't been cancelled.", id: "Sekarang saya pasti sedang kuliah di luar negeri seandainya beasiswanya tidak dibatalkan." }
    ],
    kesalahan: [
      { salah: "He said he would have been work there for years.", benar: "He said he would have been working there for years.", alasan: "Setelah been, kata kerja harus berakhiran -ing." },
      { salah: "She said that by June she will have been teaching for 10 years.", benar: "She said that by June she would have been teaching for 10 years.", alasan: "Kata kerja pelapornya lampau (said), jadi will berubah menjadi would." },
      { salah: "If I had stayed, I would been living there.", benar: "If I had stayed, I would have been living there.", alasan: "Bentuk lengkapnya would + have + been + V-ing; have tidak boleh hilang." }
    ],
    toefl: "Tense ini paling jarang muncul. Cukup kenali polanya: would + have + been + V-ing. Pilihan jawaban yang kehilangan salah satu bagian (would been, would have be) pasti salah."
  }
];
