'use strict';

const el = id => document.getElementById(id);
const ikon = nama => `<svg aria-hidden="true"><use href="#${nama}"/></svg>`;
const halaman = {
  simulasi: ['Simulasi Sorting', `Pilih satu dari ${Object.keys(materi).length} algoritma dan amati cara data diurutkan.`],
  bandingkan: ['Bandingkan Algoritma', 'Pilih 2–12 algoritma untuk mengurutkan data yang sama, satu langkah setiap ketukan.'],
  materi: ['Materi Sorting', 'Pelajari cara kerja, contoh, dan kompleksitas setiap algoritma.'],
  kuis: ['Kuis Sorting', 'Pilih jawabanmu, lalu lihat penjelasan di setiap soal.']
};
const namaGerak = {
  Pertukaran: 'Ditukar', Pergeseran: 'Digeser', Penggabungan: 'Digabung',
  Pencatatan: 'Disusun', Penempatan: 'Disusun', Pemindahan: 'Dipindah'
};
const penjelasanMenurun = {
  cocktail: 'Gerakkan angka kecil ke kanan dan angka besar ke kiri secara bergantian. Setiap sapuan mempersempit bagian yang belum terurut.',
  selection: 'Cari angka terbesar di bagian yang belum terurut, lalu pindahkan ke posisi paling kiri dari bagian itu.',
  heap: 'Susun data sebagai pohon dengan angka terkecil di akar. Pindahkan akar ke ujung, perkecil pohon, lalu rapikan lagi.'
};
let laman;
let jenis = 'bubble';
let angka = [64, 32, 78, 46, 90, 25, 56, 38, 72, 50];
let pilihanBanding;
let lintasan = [];
let batas = 0;
let posisi = 0;
let pemutar = null;
let jadwalUkur;
const formatWaktu = new Intl.NumberFormat('id-ID', { maximumSignificantDigits: 3, useGrouping: false });

function perbaruiTombol() {
  const berjalan = pemutar !== null;
  const selesai = posisi === batas;
  for (const { kartu, riwayat } of lintasan) {
    if (!kartu) continue;
    const tuntas = posisi >= riwayat.length - 1;
    const status = kartu.querySelector('.badge');
    status.textContent = tuntas ? 'Selesai' : berjalan ? 'Berjalan' : posisi ? 'Jeda' : 'Siap';
    status.classList.toggle('advanced', !tuntas);
  }
  el('play').querySelector('use').setAttribute('href', berjalan ? '#icon-pause' : '#icon-play');
  el('play').querySelector('span').textContent = berjalan ? 'Jeda' : selesai ? 'Ulangi' : posisi ? 'Lanjut' : 'Mulai';
}

function jeda() {
  if (pemutar === null) return;
  clearInterval(pemutar);
  pemutar = null;
  perbaruiTombol();
}

function gambarLangkah({ id, riwayat, grafik, kartu }, indeks) {
  const langkah = riwayat[indeks];
  const selesai = indeks === riwayat.length - 1;
  const batang = grafik.querySelector('.bars').children;
  langkah.urutan.forEach((id, i) => {
    const status = langkah.tetap.includes(i) ? 'tetap' : langkah.aktif.includes(i) ? langkah.aksi : '';
    batang[id].className = `bar ${status}`;
    batang[id].style.left = `${(i + 0.5) * 100 / angka.length}%`;
  });
  grafik.setAttribute('aria-label', `Urutan angka: ${langkah.urutan.map(i => angka[i]).join(', ')}`);
  const info = materi[id];
  if (info.papan) {
    const grup = kartu ? kartu.querySelector('.groups') : el('groups');
    grup.innerHTML = langkah.wadah.length
      ? langkah.wadah.map(item => `<span class="${item.aktif && !selesai ? 'current' : ''}"><b>${item.label}${id === 'counting' ? '' : ':'}</b> ${item.isi}</span>`).join('')
      : info.petunjuk;
  }
  if (kartu) {
    kartu.querySelector('progress').value = indeks;
    kartu.querySelector('.step-count').textContent = indeks;
    kartu.querySelector('.comparisons').textContent = langkah.perbandingan;
    kartu.querySelector('.operations').textContent = langkah.operasi;
    kartu.querySelector('.explanation').textContent = indeks ? langkah.pesan : deskripsi(id);
  } else {
    el('comparisons').textContent = langkah.perbandingan;
    el('actions').textContent = langkah.operasi;
    el('message').textContent = langkah.pesan;
  }
}

function tampilkan(indeks) {
  const sebelumnya = posisi;
  posisi = indeks;
  const selesai = posisi === batas;
  if (selesai) jeda();
  for (const jalur of lintasan) {
    // Grafik yang lebih pendek tetap di hasil akhir sampai waktu dimundurkan.
    const akhir = jalur.riwayat.length - 1;
    if (sebelumnya >= akhir && indeks >= akhir) continue;
    gambarLangkah(jalur, Math.min(indeks, akhir));
  }
  el('position').textContent = posisi;
  el('progress').value = posisi;
  el('progress').style.setProperty('--filled', `${100 * posisi / batas}%`);
  el('previous').disabled = posisi === 0;
  el('next').disabled = selesai;
  el('recap').hidden = !selesai || lintasan.length === 1;
  perbaruiTombol();
  if (lintasan.length > 1 && !selesai && (indeks === 0 || sebelumnya === batas)
      && el('bench').getBoundingClientRect().top < 0) {
    el('bench').scrollIntoView({ block: 'start' });
  }
}

function deskripsi(id) {
  return el('direction').value === 'desc' && penjelasanMenurun[id] || materi[id].ringkas;
}

function infoTunggal() {
  const info = materi[jenis];
  el('name').textContent = info.nama;
  el('level').textContent = info.tingkat;
  el('level').classList.toggle('advanced', info.tingkat !== 'Dasar');
  el('distribution').hidden = !info.papan;
  el('groupTitle').textContent = info.papan || '';
  document.querySelector('.info .more').href = `#materi/${jenis}`;
  el('description').textContent = deskripsi(jenis);
  el('timeLabel').textContent = info.waktu[1].endsWith('*') ? 'Batas waktu' : 'Waktu rata-rata';
  el('timeCost').textContent = info.waktu[1].replace('*', '');
  el('spaceCost').textContent = info.ruang;
  el('actionName').textContent = info.operasi;
  el('movement').textContent = namaGerak[info.operasi];
}

function buatKartu(id, akhir) {
  const info = materi[id];
  const kartu = el('laneTemplate').content.firstElementChild.cloneNode(true);
  kartu.querySelector('h2').innerHTML = ikon(info.ikon) + info.nama;
  kartu.querySelector('small').textContent = `/ ${akhir}`;
  kartu.querySelector('progress').max = akhir;
  kartu.querySelector('progress').setAttribute('aria-label', `Kemajuan ${info.nama}`);
  kartu.querySelector('.operation-name').textContent = info.operasi;
  if (info.papan) {
    const grup = kartu.querySelector('.groups');
    grup.hidden = false;
    grup.setAttribute('aria-label', info.papan);
  }
  el('lanes').append(kartu);
  return kartu;
}

function buatGrafik(grafik) {
  const batang = grafik.querySelector('.bars');
  const indeks = grafik.querySelector('.indexes');

  // Sisakan tinggi minimum sehingga angka nol dan negatif tetap bisa dibaca.
  const dasar = Math.min(0, ...angka);
  const rentang = Math.max(...angka) - dasar;
  grafik.style.setProperty('--count', angka.length);
  batang.replaceChildren();
  indeks.replaceChildren();
  angka.forEach((nilai, i) => {
    const bar = document.createElement('div');
    bar.style.height = `${rentang ? 12 + 86 * (nilai - dasar) / rentang : 60}%`;
    const label = document.createElement('span');
    label.textContent = nilai;
    bar.append(label);
    batang.append(bar);
    const posisiAwal = document.createElement('span');
    posisiAwal.textContent = i;
    indeks.append(posisiAwal);
  });
}

function buatRingkasan() {
  const urut = lintasan.slice().sort((a, b) => a.riwayat.length - b.riwayat.length);
  el('results').innerHTML = urut.map(({ id, riwayat }) => {
    const info = materi[id];
    const akhir = riwayat.at(-1);
    return `<tr><th scope="row"><a href="#materi/${id}">${info.nama}</a></th>
      <td id="time-${id}"></td><td>${riwayat.length - 1}</td><td>${akhir.perbandingan}</td>
      <td>${akhir.operasi} ${info.operasi.toLowerCase()}</td>
      <td>${info.ruang}</td><td>${info.stabil ? 'Ya' : 'Tidak'}</td></tr>`;
  }).join('');
}

function tampilkanWaktu({ id, kartu }, teks) {
  if (kartu) {
    kartu.querySelector('.duration').textContent = teks;
    el(`time-${id}`).textContent = teks;
  } else {
    el('singleTime').textContent = teks;
  }
}

function ukurSemua() {
  cancelAnimationFrame(jadwalUkur);
  el('remeasure').disabled = true;
  const menurun = el('direction').value === 'desc';
  for (const jalur of lintasan) tampilkanWaktu(jalur, 'Mengukur…');

  // Beri peramban kesempatan menggambar dan menangani input di antara algoritma.
  let i = 0;
  function berikutnya() {
    const jalur = lintasan[i++];
    const waktu = ukurEksekusi(jalur.id, angka, menurun);
    tampilkanWaktu(jalur, waktu > 0 ? `${formatWaktu.format(waktu)} µs` : 'Tak terukur');
    if (i < lintasan.length) jadwalUkur = requestAnimationFrame(berikutnya);
    else el('remeasure').disabled = false;
  }
  jadwalUkur = requestAnimationFrame(berikutnya);
}

function siapkan() {
  jeda();
  const bersama = laman === 'bandingkan';
  const menurun = el('direction').value === 'desc';
  el('bench').classList.toggle('comparing', bersama);
  el('plot').hidden = bersama;
  el('lanes').hidden = !bersama;
  el('choose').hidden = !bersama;
  el('finish').hidden = !bersama;
  el('lanes').replaceChildren();
  if (bersama) {
    pilihanBanding ??= ['bubble', jenis === 'bubble' ? 'selection' : jenis];
    el('selectedCount').textContent = pilihanBanding.length;
    el('distribution').hidden = true;
    el('movement').textContent = 'Berpindah';
    el('lanes').classList.toggle('many', pilihanBanding.length === 3 || pilihanBanding.length > 4);
  } else {
    infoTunggal();
  }
  const daftar = bersama ? pilihanBanding : [jenis];
  lintasan = daftar.map(id => {
    const riwayat = simulasi(id, angka, menurun);
    const kartu = bersama ? buatKartu(id, riwayat.length - 1) : null;
    const grafik = kartu ? kartu.querySelector('.plot') : el('plot');
    buatGrafik(grafik);
    return { id, kartu, grafik, riwayat };
  });
  batas = Math.max(...lintasan.map(jalur => jalur.riwayat.length - 1));
  el('progress').max = batas;
  el('total').textContent = batas;
  if (bersama) buatRingkasan();
  tampilkan(0);
  ukurSemua();
}

function pindah(indeks) {
  jeda();
  tampilkan(Math.max(0, Math.min(indeks, batas)));
}

function jadwalkan() {
  pemutar = setInterval(() => tampilkan(posisi + 1), 850 / Number(el('speed').value));
}

function putar() {
  if (pemutar !== null) return jeda();
  if (posisi === batas) tampilkan(0);
  jadwalkan();
  tampilkan(posisi + 1);
}

el('remeasure').onclick = ukurSemua;
el('play').onclick = putar;
el('reset').onclick = () => pindah(0);
el('previous').onclick = () => pindah(posisi - 1);
el('next').onclick = () => pindah(posisi + 1);
el('finish').onclick = () => {
  pindah(batas);
  el('recap').scrollIntoView({ block: 'start' });
};
el('progress').oninput = e => pindah(Number(e.target.value));
el('direction').onchange = siapkan;
el('speed').onchange = () => {
  el('bench').style.setProperty('--move-time', `${Math.min(420, 380 / Number(el('speed').value))}ms`);
  if (pemutar !== null) {
    clearInterval(pemutar);
    jadwalkan();
  }
};
el('random').onclick = () => {
  angka = angka.map(() => 10 + Math.floor(Math.random() * 90));
  siapkan();
};
document.addEventListener('visibilitychange', () => { if (document.hidden) jeda(); });
document.addEventListener('keydown', e => {
  if (el('page-simulasi').hidden || el('editor').open || el('picker').open || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Escape' && document.body.classList.contains('focus-mode')) return modeFokus(false);
  if (e.target.closest('input, select, textarea')) return;
  if (e.key === 'ArrowLeft') pindah(posisi - 1);
  else if (e.key === 'ArrowRight') pindah(posisi + 1);
  else if (e.key.toLowerCase() === 'r') pindah(0);
  else if (e.key === ' ' && !e.target.closest('a, button')) putar();
  else return;
  e.preventDefault();
});

el('choicesList').innerHTML = Object.entries(materi).map(([id, info]) =>
  `<label><input type="checkbox" name="algoritma" value="${id}">${ikon(info.ikon)}${info.nama}</label>`).join('');

const pilihan = document.querySelectorAll('#choicesList input');
function hitungPilihan() {
  const jumlah = el('choicesList').querySelectorAll(':checked').length;
  el('toggleAll').textContent = jumlah === pilihan.length ? 'Hapus semua' : 'Pilih semua';
  el('compareSelected').disabled = jumlah < 2;
  el('compareSelected').textContent = `Bandingkan ${jumlah} algoritma`;
}

el('choose').onclick = () => {
  jeda();
  for (const opsi of pilihan) opsi.checked = pilihanBanding.includes(opsi.value);
  hitungPilihan();
  el('picker').showModal();
};
el('closePicker').onclick = () => el('picker').close();
el('choicesList').onchange = hitungPilihan;
el('toggleAll').onclick = () => {
  const semua = [...pilihan].every(opsi => opsi.checked);
  for (const opsi of pilihan) opsi.checked = !semua;
  hitungPilihan();
};
el('pickForm').onsubmit = e => {
  e.preventDefault();
  pilihanBanding = new FormData(e.target).getAll('algoritma');
  el('picker').close();
  siapkan();
};

el('edit').onclick = () => {
  jeda();
  el('numbers').value = angka.join(', ');
  el('error').textContent = '';
  el('editor').showModal();
  el('numbers').select();
};
el('cancel').onclick = () => el('editor').close();
for (const tombol of document.querySelectorAll('[data-numbers]')) {
  tombol.onclick = () => {
    el('numbers').value = tombol.dataset.numbers;
    el('error').textContent = '';
  };
}
el('dataForm').onsubmit = e => {
  e.preventDefault();
  const bagian = el('numbers').value.trim().split(/\s*,\s*|\s+/);
  if (bagian.length < 2 || bagian.length > 12 || bagian.some(s => !/^[+-]?\d+$/.test(s) || Math.abs(Number(s)) > 99)) {
    el('error').textContent = 'Gunakan 2–12 bilangan bulat antara −99 dan 99. Contoh: 6, -2, 0, 6.';
    el('numbers').focus();
    return;
  }
  angka = bagian.map(Number);
  el('editor').close();
  siapkan();
};

function modeFokus(aktif) {
  document.body.classList.toggle('focus-mode', aktif);
  el('focusMode').setAttribute('aria-pressed', aktif);
  el('focusMode').title = aktif ? 'Kembali ke tampilan biasa (Esc)' : 'Perbesar simulasi';
  el('focusMode').innerHTML = ikon(aktif ? 'shrink' : 'expand');
  window.scrollTo(0, 0);
}
el('focusMode').onclick = () => modeFokus(!document.body.classList.contains('focus-mode'));
el('theme').onclick = () => {
  const gelap = document.documentElement.classList.toggle('dark');
  el('theme').setAttribute('aria-pressed', gelap);
  el('theme').innerHTML = ikon(gelap ? 'sun' : 'moon');
};

function bacaMateri() {
  const info = materi[jenis];
  el('lessonName').textContent = info.nama;
  el('lessonIntro').textContent = info.ringkas;
  el('instructions').innerHTML = info.langkah.map(teks => `<li>${teks}</li>`).join('');
  el('source').href = `https://github.com/LALUARIFTA/Materi-Sort/blob/main/sort/src/main/java/com/mycompany/sort/${info.nama.replace(' ', '')}.java`;
  const baris = info.contoh.map(teks => teks.split(/\s+/));
  el('tryExample').href = `#simulasi/${jenis}`;
  el('tryExample').onclick = () => {
    angka = baris[0].map(Number);
    el('direction').value = 'asc';
    siapkan();
  };
  el('sequence').innerHTML = baris.map((deret, i) => {
    const kotak = deret.map((n, j) => `<b class="${i && n !== baris[i - 1][j] ? 'changed' : ''}">${n}</b>`).join('');
    return `<div><span>${i ? 'Tahap ' + i : 'Awal'}</span>${kotak}</div>`;
  }).join('');
  el('observe').textContent = info.amati;
  el('why').textContent = info.alasan;
  el('costs').innerHTML = Object.entries(materi).map(([id, data]) => `
    <tr class="${id === jenis ? 'selected' : ''}">
      <th scope="row"><a href="#materi/${id}">${data.nama}</a></th>
      ${[...data.waktu, data.ruang, data.stabil ? 'Ya' : 'Tidak'].map(v => `<td>${v}</td>`).join('')}
    </tr>`).join('');
}

let nomor = 0;
let skor = 0;
function pertanyaan() {
  const soal = kuis[nomor];
  el('questionNumber').textContent = soal ? `Soal ${nomor + 1} dari ${kuis.length}` : 'Hasil kuis';
  el('score').textContent = `Benar: ${skor}`;
  el('quizProgress').max = kuis.length;
  el('quizProgress').value = nomor;
  el('answers').replaceChildren();
  el('feedback').hidden = true;
  el('continue').hidden = !!soal;
  el('studyAgain').hidden = !!soal;
  if (!soal) {
    el('question').textContent = `Kamu menjawab ${skor} dari ${kuis.length} soal dengan benar.`;
    el('continue').textContent = 'Ulangi kuis';
    return;
  }
  el('question').textContent = soal.soal;
  soal.opsi.forEach((jawaban, i) => {
    const tombol = document.createElement('button');
    tombol.innerHTML = `<span>${'ABCD'[i]}</span>${jawaban}`;
    tombol.onclick = () => {
      const benar = i === soal.benar;
      if (benar) skor++;
      else tombol.className = 'wrong';
      for (const opsi of el('answers').children) opsi.disabled = true;
      el('answers').children[soal.benar].className = 'correct';
      el('score').textContent = `Benar: ${skor}`;
      el('quizProgress').value = nomor + 1;
      el('feedback').textContent = (benar ? 'Tepat! ' : `Jawaban yang tepat adalah ${'ABCD'[soal.benar]}. `) + soal.alasan;
      el('feedback').hidden = false;
      el('continue').textContent = nomor === kuis.length - 1 ? 'Lihat hasil' : 'Soal berikutnya';
      el('continue').hidden = false;
    };
    el('answers').append(tombol);
  });
}
el('continue').onclick = () => {
  if (nomor === kuis.length) {
    nomor = 0;
    skor = 0;
  } else nomor++;
  pertanyaan();
  el('question').focus({ preventScroll: true });
  el('page-kuis').scrollIntoView({ block: 'nearest' });
};

el('algorithms').innerHTML = Object.entries(materi).map(([id, item]) =>
  `<a data-algorithm="${id}">${ikon(item.ikon)}${item.nama}</a>`).join('');

function navigasi() {
  jeda();
  if (document.body.classList.contains('focus-mode')) modeFokus(false);
  const [tujuan, topik] = location.hash.slice(1).split('/');
  laman = Object.hasOwn(halaman, tujuan) ? tujuan : 'simulasi';
  if (Object.hasOwn(materi, topik)) jenis = topik;
  const [judul, deskripsi] = halaman[laman];
  el('title').textContent = judul;
  el('subtitle').textContent = deskripsi;
  document.title = `SortLab — ${judul}`;
  const bersama = laman === 'bandingkan';
  const pemain = bersama || laman === 'simulasi';
  el('page-simulasi').hidden = !pemain;
  el('page-materi').hidden = laman !== 'materi';
  el('page-kuis').hidden = laman !== 'kuis';
  for (const tautan of document.querySelectorAll('header nav a')) {
    tautan.setAttribute('aria-current', tautan.hash === `#${laman}` ? 'page' : 'false');
  }
  el('algorithms').hidden = bersama || laman === 'kuis';
  for (const tautan of el('algorithms').children) {
    const id = tautan.dataset.algorithm;
    tautan.href = `#${laman}/${id}`;
    tautan.setAttribute('aria-current', id === jenis ? 'true' : 'false');
  }
  if (pemain && (bersama ? lintasan.length < 2 : lintasan.length !== 1 || lintasan[0].id !== jenis)) siapkan();
  if (laman === 'materi') bacaMateri();
  window.scrollTo(0, 0);
}

pertanyaan();
window.addEventListener('hashchange', navigasi);
navigasi();
