/* =====================================================================
   UPGRADE MY ENGLISH — LOGIKA HALAMAN
   Materi dan soal ada di data-tenses.js, data-soal.js, data-toefl.js.
   File ini tidak perlu diubah untuk menambah soal atau materi.
   ===================================================================== */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const T = window.TENSES || [];
  const S = window.SOAL || [];
  const TF = window.TOEFL || {};
  const LETTER = "ABCD";
  const JENIS = { pg: "Pilihan ganda", isian: "Isian", salah: "Temukan kesalahan" };
  const GRUP = [
    { id: "Present", ket: "Sekarang: kebiasaan, yang sedang terjadi, dan yang sudah terjadi sampai sekarang." },
    { id: "Past", ket: "Masa lalu: kejadian yang sudah lewat." },
    { id: "Future", ket: "Masa depan: yang akan terjadi." },
    { id: "Past Future", ket: "\"Akan\" yang dilihat dari masa lalu: sering di kalimat tidak langsung dan pengandaian." }
  ];
  const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- penyimpanan di browser ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  let done = new Set(store.get("ume_progress", []));

  function updProg() {
    const n = T.filter(t => done.has(t.id)).length;
    const pct = T.length ? (n / T.length) * 100 : 0;
    $("#progTxt").textContent = n + "/" + T.length;
    $("#progBar").style.width = pct + "%";
    const bt = $("#bpTxt"), bb = $("#bpBar");
    if (bt) bt.textContent = n + " dari " + T.length + " tense sudah dipelajari";
    if (bb) bb.style.width = pct + "%";
  }
  function setDone(id, on) {
    on ? done.add(id) : done.delete(id);
    store.set("ume_progress", [...done]);
    updProg();
    const b = $("#mark");
    if (b && b.dataset.id === id) paintMark(b);
  }
  function paintMark(b) {
    const on = done.has(b.dataset.id);
    b.className = "btn " + (on ? "done" : "ghost");
    b.innerHTML = on ? CHECK.replace("<svg", '<svg width="20" height="20"') + " Sudah dipelajari" : "Tandai sudah dipelajari";
    b.setAttribute("aria-pressed", on);
  }

  /* ---------- alat bantu ---------- */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?,]+$/g, "").replace(/\s+/g, " ").trim();
  const tName = id => (T.find(t => t.id === id) || {}).nama || id;
  const plain = s => String(s).replace(/\[([^\]]+)\]/g, "$1");
  function segs(s) {
    const out = []; let last = 0, k = 0;
    String(s).replace(/\[([^\]]+)\]/g, (m, inner, at) => { out.push({ t: s.slice(last, at) }); out.push({ k: k++, t: inner }); last = at + m.length; return m; });
    out.push({ t: s.slice(last) });
    return out;
  }
  const prep = q => ({ ...q, order: q.jenis === "pg" ? shuffle(q.pilihan.map((_, i) => i)) : null });
  function grade(q, pick) {
    if (q.jenis === "isian") return (q.jawaban || []).some(a => norm(a) === norm(pick));
    return pick !== undefined && pick !== null && Number(pick) === Number(q.jawaban);
  }
  function rightText(q) {
    if (q.jenis === "pg") return q.pilihan[q.jawaban];
    if (q.jenis === "isian") return q.jawaban[0];
    const sg = segs(q.soal).find(x => x.k === q.jawaban);
    return LETTER[q.jawaban] + " (" + (sg ? sg.t : "") + ")";
  }
  function pickText(q, pick) {
    if (pick === undefined || pick === null || pick === "") return "tidak dijawab";
    if (q.jenis === "pg") return q.pilihan[pick];
    if (q.jenis === "isian") return pick;
    const sg = segs(q.soal).find(x => x.k === Number(pick));
    return LETTER[pick] + " (" + (sg ? sg.t : "") + ")";
  }

  /* Tampilan satu soal (dipakai latihan dan simulasi) */
  function qBody(q, uid) {
    if (q.jenis === "pg") {
      return `<div class="qtext">${esc(q.soal)}</div>
        <div class="opts">${q.order.map((oi, k) => `<button class="opt" type="button" data-o="${oi}"><i>${LETTER[k]}</i><span>${esc(q.pilihan[oi])}</span></button>`).join("")}</div>`;
    }
    if (q.jenis === "isian") {
      return `<div class="qtext">${esc(q.soal)}</div>
        <div class="qhint">Tulis bentuk kata kerja yang tepat untuk bagian ___ (lihat petunjuk dalam kurung).</div>
        <form class="fill"><input id="isi-${uid}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ketik jawabanmu" aria-label="Jawaban"><button class="btn" type="submit">Cek jawaban</button></form>`;
    }
    return `<div class="qhint">Klik bagian bergaris bawah (A–D) yang salah.</div>
      <div class="sent">${segs(q.soal).map(p => p.k === undefined ? esc(p.t) : `<button class="seg" type="button" data-s="${p.k}"><u>${esc(p.t)}</u><small>${LETTER[p.k]}</small></button>`).join("")}</div>`;
  }
  function paint(box, q, pick, ok) {
    if (q.jenis === "pg") {
      $$(".opt", box).forEach(b => {
        b.disabled = true;
        if (Number(b.dataset.o) === q.jawaban) b.classList.add("ok");
        else if (String(b.dataset.o) === String(pick)) b.classList.add("no");
      });
    } else if (q.jenis === "salah") {
      $$(".seg", box).forEach(b => {
        b.disabled = true; b.classList.remove("pick");
        if (Number(b.dataset.s) === q.jawaban) b.classList.add("ok");
        else if (String(b.dataset.s) === String(pick)) b.classList.add("no");
      });
    } else {
      const inp = $("input", box), btn = $(".fill .btn", box);
      if (inp) { inp.readOnly = true; inp.classList.add(ok ? "ok" : "no"); if (pick !== undefined) inp.value = pick; }
      if (btn) btn.disabled = true;
    }
  }
  const fbHtml = (q, ok) => `<div class="fb ${ok ? "ok" : "no"}"><strong>${ok ? "Benar!" : "Belum tepat."}</strong>${ok ? "" : `<p>Jawaban yang benar: <b>${esc(rightText(q))}</b></p>`}<p>${esc(q.pembahasan)}</p></div>`;
  const pesan = p => p >= 0.9 ? "Luar biasa! Kamu sudah sangat menguasai materi ini." : p >= 0.7 ? "Bagus! Tinggal sedikit lagi untuk sempurna." : p >= 0.5 ? "Lumayan. Baca lagi bagian rumus dan kesalahan umum, lalu coba ulangi." : "Jangan menyerah. Pelajari lagi materinya pelan-pelan, lalu ulangi latihannya.";

  /* ---------- Kuis langkah demi langkah ---------- */
  function Quiz(el, getPool, opt = {}) {
    let qs = [], i = 0, score = 0, log = [], answered = false;
    function start() {
      const pool = getPool();
      if (!pool.length) { el.innerHTML = `<div class="quiz"><p>Belum ada soal yang cocok dengan filter ini. Coba ubah pilihan tense, tingkat, atau jenis soal.</p></div>`; return; }
      qs = shuffle(pool).slice(0, opt.n ? Math.min(opt.n(), pool.length) : pool.length).map(prep);
      i = 0; score = 0; log = []; show();
    }
    function show() {
      if (i >= qs.length) return finish();
      const q = qs[i]; answered = false;
      el.innerHTML = `<div class="quiz">
        <div class="qtop"><span>Soal ${i + 1} dari ${qs.length}</span><span class="lv ${esc(q.level)}">${esc(q.level)}</span><span>${JENIS[q.jenis] || ""}${opt.showTense ? " · " + esc(tName(q.tense)) : ""}</span><span class="sc">Skor: ${score}</span></div>
        <div class="bar"><i style="width:${(i / qs.length) * 100}%"></i></div>
        ${qBody(q, "q" + i)}
        <div class="fbw" aria-live="polite"></div>
        <div class="qnav"></div></div>`;
    }
    function answer(pick) {
      if (answered) return;
      const q = qs[i], ok = grade(q, pick);
      answered = true; if (ok) score++;
      log.push({ q, pick, ok });
      paint(el, q, pick, ok);
      $(".fbw", el).innerHTML = fbHtml(q, ok);
      $(".sc", el).textContent = "Skor: " + score;
      $(".qnav", el).innerHTML = `<button class="btn" type="button" data-act="next">${i + 1 < qs.length ? "Soal berikutnya" : "Lihat skor"}</button>`;
      $("[data-act=next]", el).focus({ preventScroll: true });
    }
    function finish() {
      const wrong = log.filter(x => !x.ok);
      el.innerHTML = `<div class="quiz"><div class="result">
        <div class="muted">Skor kamu</div>
        <div class="num">${score}/${qs.length}</div>
        <p>${pesan(score / qs.length)}</p>
        <div class="xtra"></div>
        <div class="acts"><button class="btn" type="button" data-act="again">Ulangi</button>${opt.acts || ""}</div>
        ${wrong.length ? `<div class="review"><h3>Soal yang perlu dipelajari lagi</h3>${wrong.map(x => `<div><b>${esc(plain(x.q.soal))}</b><p>Jawabanmu: ${esc(pickText(x.q, x.pick))} · Benar: <b>${esc(rightText(x.q))}</b></p><p>${esc(x.q.pembahasan)}</p></div>`).join("")}</div>` : ""}
      </div></div>`;
      if (opt.onFinish) opt.onFinish(score, qs.length, $(".xtra", el));
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || !el.contains(b)) return;
      if (b.dataset.act === "again") { start(); el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); return; }
      if (b.dataset.act === "next") { i++; show(); const f = $(".opt, .seg, input", el); if (f) f.focus({ preventScroll: true }); return; }
      if (b.classList.contains("opt")) answer(b.dataset.o);
      else if (b.classList.contains("seg")) answer(b.dataset.s);
    });
    el.addEventListener("submit", e => {
      e.preventDefault();
      const inp = $("input", el);
      if (!inp || answered) return;
      if (!inp.value.trim()) { inp.focus(); return; }
      answer(inp.value.trim());
    });
    return { start };
  }

  /* ---------- Halaman: Daftar Tenses ---------- */
  function card(t) {
    const on = done.has(t.id);
    return `<a class="card${on ? " learned" : ""}" href="#${esc(t.id)}">
      ${on ? `<span class="done" title="Sudah dipelajari">${CHECK}</span>` : ""}
      <h3>${esc(t.nama)}</h3><p>${esc(t.ringkas)}</p><code>${esc(t.rumus[0].pos[0])}</code></a>`;
  }
  function viewTenses(app) {
    app.innerHTML = `<section class="pagehead band"><div class="wrap">
        <h1>Daftar Tenses</h1>
        <p>Klik kartu untuk membuka materinya. Tanda centang hijau berarti tense itu sudah kamu pelajari. Kotak hijau di bawah nama adalah rumus kalimat positifnya.</p>
        <div class="bigprog"><div class="bar"><i id="bpBar"></i></div><strong id="bpTxt"></strong></div>
      </div></section>
      <section class="band"><div class="wrap">
        ${GRUP.map(g => `<div class="grp"><header><h2>${esc(g.id)}</h2><span>${esc(g.ket)}</span></header>
          <div class="cards">${T.filter(t => t.grup === g.id).map(card).join("")}</div></div>`).join("")}
      </div></section>`;
    updProg();
  }

  /* ---------- Halaman: Materi ---------- */
  const SYM = { pos: ["pos", "+", "Positif"], neg: ["neg", "–", "Negatif"], tanya: ["ask", "?", "Tanya"] };
  function rblok(r) {
    if (r.catatan) return `<div class="rblok"><h3>${esc(r.judul)}</h3><div class="note">${esc(r.catatan)}</div></div>`;
    return `<div class="rblok"><h3>${esc(r.judul)}</h3>${r.ket ? `<p>${esc(r.ket)}</p>` : ""}
      ${["pos", "neg", "tanya"].filter(k => r[k]).map(k => `<div class="rrow ${SYM[k][0]}"><span class="sym" aria-label="${SYM[k][2]}">${SYM[k][1]}</span><div><b>${esc(r[k][0])}</b><span>${esc(r[k][1])}</span></div></div>`).join("")}
    </div>`;
  }
  function viewMateri(app, id) {
    const k = T.findIndex(t => t.id === id), t = T[k], prev = T[k - 1], next = T[k + 1];
    const toc = [["rumus", "Rumus"], ["fungsi", "Kapan dipakai"], ["signal", "Keterangan waktu"], ["contoh", "Contoh"], ["kesalahan", "Kesalahan umum"], ["toefl-note", "TOEFL Note"], ["kuis", "Latihan singkat"]];
    app.innerHTML = `
      <section class="pagehead band mhead"><div class="wrap">
        <div>
          <div class="crumb"><a href="#tenses">Daftar Tenses</a> › ${esc(t.grup)}</div>
          <span class="chip">${esc(t.grup)} · tense ${k + 1} dari ${T.length}</span>
          <h1 style="margin-top:12px">${esc(t.nama)}</h1>
          <p class="def">${esc(t.pengertian)}</p>
          <div class="markrow"><button id="mark" type="button" data-id="${esc(t.id)}"></button></div>
        </div>
        <div class="formula-hero"><small>Rumus utama · kalimat positif</small><div class="f">${esc(t.rumus[0].pos[0])}</div><p class="e">${esc(t.rumus[0].pos[1])}</p></div>
      </div></section>
      <nav class="toc" aria-label="Bagian materi"><div class="wrap scroll">${toc.map(([s, l]) => `<button type="button" data-go="sec-${s}">${l}</button>`).join("")}</div></nav>

      <section class="sec" id="sec-rumus"><div class="wrap">
        <h2>Rumus</h2>
        <p class="muted">Hijau = kalimat positif, merah = negatif, biru = tanya.</p>
        <div class="rumus">${t.rumus.map(rblok).join("")}</div>
      </div></section>

      <section class="sec" id="sec-fungsi"><div class="wrap">
        <h2>Kapan dipakai?</h2>
        <ol class="fungsi">${t.fungsi.map(f => `<li><b>${esc(f.f)}</b><i>${esc(f.c)}</i></li>`).join("")}</ol>
      </div></section>

      <section class="sec" id="sec-signal"><div class="wrap">
        <h2>Keterangan waktu (time signals)</h2>
        <p class="muted">Kata-kata ini sering muncul bersama ${esc(t.nama)}. Kalau kamu melihatnya di soal, ingat tense ini.</p>
        <div class="signals">${t.signal.map(s => `<span>${esc(s)}</span>`).join("")}</div>
      </div></section>

      <section class="sec" id="sec-contoh"><div class="wrap">
        <h2>Contoh kalimat</h2>
        <ul class="contoh">${t.contoh.map(c => `<li><b>${esc(c.en)}</b><span>${esc(c.id)}</span></li>`).join("")}</ul>
      </div></section>

      <section class="sec" id="sec-kesalahan"><div class="wrap">
        <h2>Kesalahan umum</h2>
        <div class="salah">${t.kesalahan.map(s => `<article><div class="x">❌ <s>${esc(s.salah)}</s></div><div class="v">✅ ${esc(s.benar)}</div><p>${esc(s.alasan)}</p></article>`).join("")}</div>
      </div></section>

      <section class="sec" id="sec-toefl-note"><div class="wrap">
        <div class="toeflnote"><span class="ic">TOEFL</span><div><h3>TOEFL Note</h3><p>${esc(t.toefl)}</p></div></div>
      </div></section>

      <section class="sec" id="sec-kuis"><div class="wrap">
        <h2>Latihan singkat</h2>
        <p class="muted">5 soal acak tentang ${esc(t.nama)}. Benar minimal 3, tense ini otomatis ditandai sudah dipelajari.</p>
        <div id="kuis"></div>
      </div></section>

      <section class="sec"><div class="wrap pager">
        ${prev ? `<a href="#${esc(prev.id)}"><small>← Tense Sebelumnya</small><b>${esc(prev.nama)}</b></a>` : `<a href="#tenses"><small>← Kembali</small><b>Daftar Tenses</b></a>`}
        ${next ? `<a class="nx" href="#${esc(next.id)}"><small>Tense Berikutnya →</small><b>${esc(next.nama)}</b></a>` : `<a class="nx" href="#latihan"><small>Semua tense selesai →</small><b>Latihan Campuran</b></a>`}
      </div></section>`;

    const mark = $("#mark");
    paintMark(mark);
    mark.addEventListener("click", () => setDone(t.id, !done.has(t.id)));

    Quiz($("#kuis"), () => S.filter(q => q.tense === t.id), {
      n: () => 5,
      acts: next ? `<a class="btn ghost" href="#${esc(next.id)}">Lanjut ke ${esc(next.nama)}</a>` : `<a class="btn ghost" href="#latihan">Ke Latihan Campuran</a>`,
      onFinish(score, total, box) {
        if (score >= 3) {
          const baru = !done.has(t.id);
          setDone(t.id, true);
          box.innerHTML = `<p style="color:var(--pos);font-weight:600">${baru ? "Tense ini sekarang ditandai sudah dipelajari." : "Tense ini sudah tercatat sebagai dipelajari."}</p>`;
        } else {
          box.innerHTML = `<p class="muted">Butuh minimal 3 jawaban benar supaya tense ini ditandai sudah dipelajari.</p>`;
        }
      }
    }).start();
  }

  /* ---------- Halaman: Latihan ---------- */
  function viewLatihan(app) {
    const f = Object.assign({ tense: "", level: "", jenis: "", n: "10" }, store.get("ume_filter", {}));
    app.innerHTML = `
      <section class="pagehead band"><div class="wrap">
        <h1>Latihan Campuran</h1>
        <p>Soal diambil dari semua tenses dan diacak setiap kali dimulai. Setelah menjawab, kamu langsung tahu benar atau salah beserta penjelasannya. Gunakan filter untuk fokus pada tense atau tingkat kesulitan tertentu.</p>
      </div></section>
      <section class="band"><div class="wrap">
        <form class="filters" id="flt">
          <label>Tense<select id="f-tense"><option value="">Semua tenses</option>${GRUP.map(g => `<optgroup label="${esc(g.id)}">${T.filter(t => t.grup === g.id).map(t => `<option value="${esc(t.id)}">${esc(t.nama)}</option>`).join("")}</optgroup>`).join("")}</select></label>
          <label>Tingkat kesulitan<select id="f-level"><option value="">Semua tingkat</option><option value="mudah">Mudah</option><option value="sedang">Sedang</option><option value="sulit">Sulit</option></select></label>
          <label>Jenis soal<select id="f-jenis"><option value="">Semua jenis</option><option value="pg">Pilihan ganda</option><option value="isian">Isian</option><option value="salah">Temukan kesalahan</option></select></label>
          <label>Jumlah soal<select id="f-n"><option value="10">10 soal</option><option value="20">20 soal</option><option value="30">30 soal</option><option value="0">Semua yang cocok</option></select></label>
          <button class="btn" type="submit">Mulai latihan</button>
          <p class="count" id="f-count"></p>
        </form>
        <div class="lat">
          <div id="lat-quiz"></div>
          <aside class="side">
            <div><b>Pilihan ganda</b>Pilih satu jawaban yang paling tepat untuk mengisi bagian yang kosong.</div>
            <div><b>Isian</b>Tulis bentuk kata kerja yang benar sesuai petunjuk dalam kurung. Contoh: (not/like) → doesn't like. Huruf besar atau kecil tidak berpengaruh.</div>
            <div><b>Temukan kesalahan</b>Klik satu bagian bergaris bawah (A–D) yang salah, persis seperti bagian Written Expression TOEFL.</div>
            <div><b>Bank soal</b>${S.length} soal untuk ${T.length} tenses: mudah, sedang, dan sulit.</div>
          </aside>
        </div>
      </div></section>`;
    const sel = { tense: $("#f-tense"), level: $("#f-level"), jenis: $("#f-jenis"), n: $("#f-n") };
    Object.keys(sel).forEach(k => { sel[k].value = f[k]; if (sel[k].value !== f[k]) sel[k].value = ""; });
    if (!sel.n.value) sel.n.value = "10";
    const pool = () => S.filter(q => (!sel.tense.value || q.tense === sel.tense.value) && (!sel.level.value || q.level === sel.level.value) && (!sel.jenis.value || q.jenis === sel.jenis.value));
    const nWanted = () => Number(sel.n.value) || 0;
    const count = () => {
      const p = pool().length, n = nWanted();
      $("#f-count").textContent = p + " soal cocok dengan filter ini" + (p ? " · yang dikerjakan: " + (n && n < p ? n : p) + " soal" : "");
    };
    const quiz = Quiz($("#lat-quiz"), pool, { n: () => nWanted() || 9999, showTense: true });
    Object.values(sel).forEach(s => s.addEventListener("change", () => {
      store.set("ume_filter", { tense: sel.tense.value, level: sel.level.value, jenis: sel.jenis.value, n: sel.n.value });
      count();
    }));
    $("#flt").addEventListener("submit", e => { e.preventDefault(); quiz.start(); $("#lat-quiz").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); });
    count();
    quiz.start();
  }

  /* ---------- Halaman: TOEFL Corner ---------- */
  let timerId = null;
  const stopTimer = () => { if (timerId) clearInterval(timerId); timerId = null; };

  function viewToefl(app) {
    const sim = TF.simulasi || [], menit = TF.waktuSimulasi || 12, st = TF.strategi || { structure: [], written: [] };
    const nS = sim.filter(q => q.bagian === "Structure").length, nW = sim.length - nS;
    app.innerHTML = `
      <section class="thero band"><div class="wrap">
        <div>
          <h1>TOEFL Corner</h1>
          <p>Fokus pada bagian Structure &amp; Written Expression TOEFL ITP. Pelajari pola soal tenses yang paling sering muncul, strategi menjawab, lalu uji dirimu dengan simulasi ${sim.length} soal ber-timer.</p>
          <button class="btn big" type="button" data-go="sec-sim">Mulai Simulasi</button>
        </div>
        <div class="facts">
          <div><b>40</b><span>soal</span></div>
          <div><b>25</b><span>menit</span></div>
          <div><b>±37</b><span>detik per soal</span></div>
          <div class="w"><b>Structure</b> (15 soal): melengkapi kalimat yang rumpang.<br><b>Written Expression</b> (25 soal): menemukan satu bagian yang salah dari empat bagian bergaris bawah.</div>
        </div>
      </div></section>

      <section class="sec"><div class="wrap">
        <h2>Pola soal tenses yang paling sering muncul</h2>
        <p class="muted">Hafalkan pasangan-pasangan ini. Sebagian besar soal tenses di TOEFL hanya menguji apakah kata kerja cocok dengan tanda waktunya.</p>
        <div class="pola">${(TF.pola || []).map(p => `<article><h3>${esc(p.judul)}</h3><p>${esc(p.isi)}</p><div class="x">❌ ${esc(p.salah)}</div><div class="v">✅ ${esc(p.benar)}</div><p class="k">Kunci: ${esc(p.kunci)}</p></article>`).join("")}</div>
      </div></section>

      <section class="sec" style="background:var(--soft)"><div class="wrap split">
        <div>
          <h2>Kata kunci → tense</h2>
          <p class="muted">Begitu melihat kata kunci di kiri, langsung pikirkan tense di kanan.</p>
        </div>
        <div class="scroll"><table class="kk"><thead><tr><th>Kalau ada kata ...</th><th>Pikirkan tense ...</th></tr></thead>
          <tbody>${(TF.kataKunci || []).map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div>
      </div></section>

      <section class="sec"><div class="wrap">
        <h2>Strategi menjawab</h2>
        <p class="muted">Kerjakan dengan urutan langkah yang sama setiap kali, supaya cepat dan tidak terjebak.</p>
        <div class="strat">
          <div><h3>Structure (melengkapi kalimat)</h3><ol>${st.structure.map(s => `<li><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div></li>`).join("")}</ol></div>
          <div><h3>Written Expression (temukan kesalahan)</h3><ol>${st.written.map(s => `<li><div><b>${esc(s.t)}</b><span>${esc(s.d)}</span></div></li>`).join("")}</ol></div>
        </div>
      </div></section>

      <section class="sec" id="sec-sim"><div class="wrap">
        <h2>Simulasi ${sim.length} soal</h2>
        <p class="muted">${nS} soal Structure + ${nW} soal Written Expression. Waktu ${menit} menit. Jawaban tidak langsung dinilai; pembahasan lengkap muncul setelah kamu menekan Selesai atau waktu habis.</p>
        <div id="sim" class="simbox"></div>
      </div></section>`;
    Sim($("#sim"), sim, menit);
  }

  function Sim(el, bank, menit) {
    let qs = [], picks = [], end = 0, t0 = 0, finished = false, warned = false;
    function intro() {
      stopTimer();
      el.innerHTML = `<p>Siapkan diri seperti ujian sungguhan: cari tempat tenang dan jangan membuka materi. Kamu bisa mengganti jawaban selama waktu masih berjalan.</p>
        <button class="btn big" type="button" data-act="start">Mulai simulasi (${menit} menit)</button>`;
    }
    function start() {
      const sec = b => shuffle(bank.filter(q => q.bagian === b)).map(prep);
      qs = [...sec("Structure"), ...sec("Written Expression")];
      picks = new Array(qs.length).fill(null); finished = false; warned = false;
      t0 = Date.now(); end = t0 + menit * 60000;
      let lastSec = "";
      el.innerHTML = `<div class="timer" id="timer" role="timer"><span>Sisa waktu <b id="tleft">${menit}:00</b></span><span id="tans">0/${qs.length} dijawab</span><button class="btn" type="button" data-act="submit">Selesai</button></div>
        ${qs.map((q, k) => {
          let head = "";
          if (q.bagian !== lastSec) { lastSec = q.bagian; head = `<div class="simsec">${esc(q.bagian)}${q.bagian === "Structure" ? " · pilih jawaban yang melengkapi kalimat" : " · klik bagian yang salah"}</div>`; }
          return head + `<div class="simq" data-q="${k}"><div class="n">Soal ${k + 1}</div>${qBody(q, "s" + k)}<div class="fbw"></div></div>`;
        }).join("")}
        <p id="warn" class="muted" aria-live="polite"></p>
        <div class="qnav"><button class="btn big" type="button" data-act="submit">Selesai &amp; lihat pembahasan</button></div>`;
      tick(); stopTimer(); timerId = setInterval(tick, 1000);
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    function tick() {
      const left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000);
      const tl = $("#tleft", el); if (!tl) return stopTimer();
      tl.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
      $("#timer", el).classList.toggle("low", s <= 60);
      if (left <= 0) submit(true);
    }
    function submit(timeUp) {
      if (finished) return;
      const empty = picks.filter(p => p === null).length;
      if (!timeUp && empty && !warned) {
        warned = true;
        $("#warn", el).textContent = "Masih ada " + empty + " soal yang belum dijawab. Tekan Selesai sekali lagi kalau kamu yakin ingin mengakhiri.";
        return;
      }
      finished = true; stopTimer();
      const used = Math.min(menit * 60, Math.round((Date.now() - t0) / 1000));
      let sS = 0, sW = 0;
      $$(".simq", el).forEach(box => {
        const k = Number(box.dataset.q), q = qs[k], ok = grade(q, picks[k]);
        if (ok) q.bagian === "Structure" ? sS++ : sW++;
        paint(box, q, picks[k], ok);
        $(".fbw", box).innerHTML = fbHtml(q, ok) + (picks[k] === null ? `<p class="muted" style="margin:6px 0 0">Soal ini tidak dijawab.</p>` : "");
      });
      const tot = sS + sW, nS = qs.filter(q => q.bagian === "Structure").length;
      $("#timer", el).outerHTML = `<div><h3>${timeUp ? "Waktu habis! " : ""}Hasil simulasi</h3>
        <div class="simsum"><div><b>${tot}/${qs.length}</b><span>Total benar</span></div><div><b>${sS}/${nS}</b><span>Structure</span></div><div><b>${sW}/${qs.length - nS}</b><span>Written Expression</span></div></div>
        <p>${pesan(tot / qs.length)} Waktu yang dipakai: ${Math.floor(used / 60)} menit ${used % 60} detik. Baca pembahasan di setiap soal di bawah ini.</p></div>`;
      $("#warn", el).textContent = "";
      $(".qnav", el).innerHTML = `<button class="btn big" type="button" data-act="start">Ulangi simulasi</button>`;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b || !el.contains(b)) return;
      if (b.dataset.act === "start") return start();
      if (b.dataset.act === "submit") return submit(false);
      if (finished) return;
      const box = b.closest(".simq"); if (!box) return;
      const k = Number(box.dataset.q);
      const v = b.classList.contains("opt") ? b.dataset.o : b.classList.contains("seg") ? b.dataset.s : null;
      if (v === null) return;
      picks[k] = Number(v);
      $$(".opt, .seg", box).forEach(x => x.classList.toggle("pick", x === b));
      $("#tans", el).textContent = picks.filter(p => p !== null).length + "/" + qs.length + " dijawab";
      warned = false; $("#warn", el).textContent = "";
    });
    intro();
  }

  /* ---------- Pencarian ---------- */
  const IDX = T.map(t => ({ href: "#" + t.id, title: t.nama, sub: t.grup + " · " + t.ringkas, hay: norm([t.nama, t.grup, t.ringkas, t.signal.join(" "), t.rumus.map(r => r.pos ? r.pos[0] : "").join(" ")].join(" ")) }))
    .concat([
      { href: "#tenses", title: "Daftar Tenses", sub: "Semua 16 tenses dan progress belajar", hay: "daftar tenses semua progress" },
      { href: "#latihan", title: "Latihan Campuran", sub: "Soal acak dari semua tenses", hay: "latihan soal kuis quiz practice campuran" },
      { href: "#toefl", title: "TOEFL Corner", sub: "Pola soal, strategi, simulasi ber-timer", hay: "toefl itp structure written expression simulasi strategi pola" }
    ]);
  const inp = $("#cari"), box = $("#hasil");
  let sel = 0, res = [];
  function renderSearch() {
    const q = norm(inp.value);
    if (!q) { box.classList.remove("open"); box.innerHTML = ""; return; }
    const words = q.split(" ");
    res = IDX.filter(x => words.every(w => x.hay.includes(w)))
      .sort((a, b) => (norm(b.title).includes(q) ? 1 : 0) - (norm(a.title).includes(q) ? 1 : 0))
      .slice(0, 8);
    sel = 0;
    box.innerHTML = res.length ? res.map((r, i) => `<a href="${esc(r.href)}" class="${i === 0 ? "sel" : ""}" role="option">${esc(r.title)}<small>${esc(r.sub)}</small></a>`).join("") : `<p>Tidak ada tense yang cocok dengan "${esc(inp.value)}".</p>`;
    box.classList.add("open");
  }
  const closeSearch = () => { box.classList.remove("open"); inp.value = ""; inp.blur(); };
  inp.addEventListener("input", renderSearch);
  inp.addEventListener("focus", renderSearch);
  inp.addEventListener("keydown", e => {
    const links = $$("a", box);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!links.length) return;
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links.forEach((a, i) => a.classList.toggle("sel", i === sel));
    } else if (e.key === "Enter") {
      e.preventDefault(); if (res[sel]) { location.hash = res[sel].href; closeSearch(); }
    } else if (e.key === "Escape") closeSearch();
  });
  box.addEventListener("click", e => { if (e.target.closest("a")) closeSearch(); });
  document.addEventListener("click", e => { if (!e.target.closest(".search")) box.classList.remove("open"); });

  /* ---------- Mode gelap ---------- */
  $("#tema").addEventListener("click", () => {
    const root = document.documentElement;
    const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const nx = cur === "dark" ? "light" : "dark";
    root.dataset.theme = nx;
    try { localStorage.setItem("ume_tema", nx); } catch (e) {}
  });

  /* ---------- Hapus progress ---------- */
  const rb = $("#reset");
  let rbArmed = false;
  rb.addEventListener("click", () => {
    if (!rbArmed) { rbArmed = true; rb.textContent = "Yakin? Klik sekali lagi untuk menghapus"; setTimeout(() => { rbArmed = false; rb.textContent = "Hapus progress belajar"; }, 5000); return; }
    done = new Set(); store.set("ume_progress", []); updProg(); rbArmed = false; rb.textContent = "Progress sudah dihapus";
    route();
  });

  /* ---------- Gulir ke bagian ---------- */
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (!g) return;
    const s = document.getElementById(g.dataset.go);
    if (s) s.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Navigasi (alamat #halaman) ---------- */
  const VIEWS = { tenses: viewTenses, latihan: viewLatihan, toefl: viewToefl };
  function route() {
    stopTimer();
    const h = decodeURIComponent(location.hash.slice(1));
    const home = $("#v-beranda"), app = $("#v-app");
    let key = "beranda";
    if (VIEWS[h]) { key = h; home.hidden = true; app.hidden = false; VIEWS[h](app); }
    else if (T.some(t => t.id === h)) { key = "tenses"; home.hidden = true; app.hidden = false; viewMateri(app, h); }
    else { home.hidden = false; app.hidden = true; app.innerHTML = ""; }
    $$("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === key));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  updProg();
  route();
}
