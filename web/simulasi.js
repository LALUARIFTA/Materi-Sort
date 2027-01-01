// Setiap batang punya identitas tetap, termasuk saat dua nilainya sama.
// Simpan urutan identitas per langkah agar pemutaran bisa maju maupun mundur.
function simulasi(jenis, angka, menurun) {
  const riwayat = [];
  const urutkan = buatPengurut(jenis, angka, menurun, riwayat);
  urutkan(angka.map((_, i) => i));
  return riwayat;
}

// Median dari lima rata-rata per pengurutan, dalam mikrodetik.
// Satu pengurutan 2–12 angka sering lebih singkat daripada resolusi jam peramban.
function ukurEksekusi(jenis, angka, menurun) {
  const urutkan = buatPengurut(jenis, angka, menurun);
  const awal = angka.map((_, i) => i);
  const paket = [];
  const sampel = [];
  for (let i = 0; i < 64; i++) urutkan(awal.slice());

  let jumlah = 128;
  while (sampel.length < 5) {
    // Pulihkan urutan awal di luar interval pengukuran. Pakai ulang array yang ada.
    for (const salinan of paket) {
      for (let j = 0; j < awal.length; j++) salinan[j] = j;
    }
    while (paket.length < jumlah) paket.push(awal.slice());

    const mulai = performance.now();
    for (let i = 0; i < jumlah; i++) urutkan(paket[i]);
    const durasi = performance.now() - mulai;

    if (durasi < 1 && jumlah < 16384) {
      jumlah *= 2;
    } else {
      sampel.push(durasi * 1000 / jumlah);
    }
  }
  sampel.sort((a, b) => a - b);
  return sampel[2];
}

// Animasi dan pengukuran memakai algoritma yang sama. Tanpa riwayat, lewati
// pencatatan langkah, pembuatan pesan, dan penyalinan data untuk tampilan.
function buatPengurut(jenis, angka, menurun, riwayat) {
  let urutan;
  const nilai = i => angka[urutan[i]];
  const akhir = angka.length - 1;
  const tetap = riwayat && new Set();
  let perbandingan = 0;
  let operasi = 0;
  let wadah = [];

  const catat = riwayat && ((pesan, aksi = '', aktif = []) => {
    riwayat.push({ urutan: urutan.slice(), tetap: [...tetap], aktif, aksi, pesan, perbandingan, operasi, wadah });
  });

  function banding(i, j, pesan) {
    if (riwayat) {
      perbandingan++;
      catat(pesan || `Bandingkan ${nilai(i)} dan ${nilai(j)}.`, 'banding', [i, j]);
    }
    return menurun ? nilai(j) - nilai(i) : nilai(i) - nilai(j);
  }

  function tukar(i, j, pesan) {
    if (i === j) return;
    if (riwayat) pesan ||= `Tukar posisi ${nilai(i)} dan ${nilai(j)}.`;
    [urutan[i], urutan[j]] = [urutan[j], urutan[i]];
    if (riwayat) {
      operasi++;
      catat(pesan, 'gerak', [i, j]);
    }
  }

  function kunci(i) {
    if (!riwayat) return;
    tetap.add(i);
    catat(`${nilai(i)} sudah di posisi akhirnya, indeks ${i}.`);
  }

  function bubble() {
    for (let batas = akhir; batas > 0; batas--) {
      let berubah = false;
      for (let i = 0; i < batas; i++) {
        if (banding(i, i + 1) > 0) {
          tukar(i, i + 1);
          berubah = true;
        }
      }
      if (!berubah) {
        catat?.('Tidak ada pertukaran dalam satu putaran. Pengurutan bisa berhenti lebih awal.');
        return;
      }
      kunci(batas);
    }
  }

  function selection() {
    for (let i = 0; i < akhir; i++) {
      let calon = i;
      for (let j = i + 1; j <= akhir; j++) {
        const tanya = riwayat && `Apakah ${nilai(j)} lebih ${menurun ? 'besar' : 'kecil'} dari kandidat ${nilai(calon)}?`;
        if (banding(j, calon, tanya) < 0) calon = j;
      }
      tukar(i, calon);
      kunci(i);
    }
  }

  function insertion() {
    for (let i = 1; i <= akhir; i++) {
      let j = i;
      while (j > 0 && banding(j - 1, j, riwayat && `Bandingkan kunci ${nilai(j)} dengan ${nilai(j - 1)} di kirinya.`) > 0) {
        tukar(j - 1, j, riwayat && `Geser ${nilai(j - 1)} ke kanan agar ${nilai(j)} bisa disisipkan.`);
        j--;
      }
      catat?.(`${nilai(j)} disisipkan di indeks ${j}. Bagian 0 sampai ${i} kini terurut.`);
    }
  }

  function merge(kiri, kanan) {
    if (kiri >= kanan) return;
    const tengah = Math.floor((kiri + kanan) / 2);
    merge(kiri, tengah);
    merge(tengah + 1, kanan);
    const hasil = [];
    let i = kiri;
    let j = tengah + 1;
    while (i <= tengah && j <= kanan) {
      const pesan = riwayat && `Bandingkan ${nilai(i)} dari bagian kiri dan ${nilai(j)} dari bagian kanan.`;
      hasil.push(banding(i, j, pesan) <= 0 ? urutan[i++] : urutan[j++]);
    }
    while (i <= tengah) hasil.push(urutan[i++]);
    while (j <= kanan) hasil.push(urutan[j++]);
    urutan.splice(kiri, hasil.length, ...hasil);
    if (riwayat) {
      operasi++;
      catat(`Gabungkan kedua bagian dari indeks ${kiri} sampai ${kanan}.`, 'gerak', hasil.map((_, k) => kiri + k));
    }
  }

  function quick(kiri, kanan) {
    if (kiri > kanan) return;
    if (kiri === kanan) {
      kunci(kiri);
      return;
    }
    const pivot = riwayat && nilai(kanan);
    catat?.(`Pilih ${pivot}, angka terakhir di bagian aktif, sebagai pivot.`, 'banding', [kanan]);
    let batas = kiri;
    for (let i = kiri; i < kanan; i++) {
      if (banding(i, kanan, riwayat && `Bandingkan ${nilai(i)} dengan pivot ${pivot}.`) < 0) {
        tukar(batas, i, riwayat && `Pindahkan ${nilai(i)} ke kelompok di kiri pivot.`);
        batas++;
      }
    }
    tukar(batas, kanan, riwayat && `Tempatkan pivot ${pivot} di antara kedua kelompok.`);
    kunci(batas);
    quick(kiri, batas - 1);
    quick(batas + 1, kanan);
  }

  function turunkan(induk, ukuran) {
    while (2 * induk + 1 < ukuran) {
      let anak = 2 * induk + 1;
      if (anak + 1 < ukuran && banding(anak, anak + 1) < 0) anak++;
      if (banding(induk, anak, riwayat && `Bandingkan induk ${nilai(induk)} dengan anak ${nilai(anak)}.`) >= 0) return;
      tukar(induk, anak);
      induk = anak;
    }
  }

  function heap() {
    for (let i = Math.floor(urutan.length / 2) - 1; i >= 0; i--) turunkan(i, urutan.length);
    catat?.(`${menurun ? 'Min' : 'Max'}-heap terbentuk. Akar pohon berada di indeks 0.`);
    for (let i = akhir; i > 0; i--) {
      tukar(0, i, riwayat && `Pindahkan akar ${nilai(0)} ke ujung bagian aktif.`);
      kunci(i);
      turunkan(0, i);
    }
  }

  function shell() {
    for (let jarak = Math.floor(angka.length / 2); jarak > 0; jarak = Math.floor(jarak / 2)) {
      catat?.(`Gunakan jarak ${jarak}. Sisipkan angka di antara elemen yang berjarak sama.`);
      for (let i = jarak; i <= akhir; i++) {
        for (let j = i; j >= jarak; j -= jarak) {
          const kiri = j - jarak;
          if (banding(kiri, j, riwayat && `Jarak ${jarak}: bandingkan ${nilai(kiri)} dan ${nilai(j)}.`) <= 0) break;
          tukar(kiri, j, riwayat && `Geser ${nilai(kiri)} sejauh ${jarak} posisi ke kanan.`);
        }
      }
    }
  }

  function cocktail() {
    let kiri = 0;
    let kanan = akhir;
    while (kiri < kanan) {
      let berubah = false;
      for (let i = kiri; i < kanan; i++) {
        if (banding(i, i + 1, riwayat && `Ke kanan: bandingkan ${nilai(i)} dan ${nilai(i + 1)}.`) > 0) {
          tukar(i, i + 1);
          berubah = true;
        }
      }
      if (!berubah) break;
      kunci(kanan--);
      berubah = false;
      for (let i = kanan; i > kiri; i--) {
        if (banding(i - 1, i, riwayat && `Ke kiri: bandingkan ${nilai(i - 1)} dan ${nilai(i)}.`) > 0) {
          tukar(i - 1, i);
          berubah = true;
        }
      }
      if (!berubah) break;
      kunci(kiri++);
    }
  }

  function comb() {
    let jarak = angka.length;
    let berubah;
    do {
      jarak = Math.max(1, Math.floor(jarak * 10 / 13));
      berubah = false;
      for (let i = 0; i + jarak <= akhir; i++) {
        const j = i + jarak;
        if (banding(i, j, riwayat && `Jarak ${jarak}: bandingkan ${nilai(i)} dan ${nilai(j)}.`) > 0) {
          tukar(i, j);
          berubah = true;
        }
      }
    } while (jarak > 1 || berubah);
  }

  function counting() {
    const min = Math.min(...angka);
    const frekuensi = Array(Math.max(...angka) - min + 1).fill(0);
    for (let i = 0; i <= akhir; i++) {
      const k = nilai(i) - min;
      frekuensi[k]++;
      if (!riwayat) continue;
      operasi++;
      wadah = [];
      frekuensi.forEach((jumlah, j) => {
        if (jumlah) wadah.push({ label: min + j, isi: `× ${jumlah}`, aktif: k === j });
      });
      if (menurun) wadah.reverse();
      catat(`Catat ${nilai(i)}. Frekuensinya sekarang ${frekuensi[k]}.`, 'banding', [i]);
    }

    // Awal setiap kelompok adalah jumlah elemen yang mendahuluinya.
    const posisi = [];
    let awal = 0;
    for (let i = 0; i < frekuensi.length; i++) {
      const k = menurun ? frekuensi.length - 1 - i : i;
      posisi[k] = awal;
      awal += frekuensi[k];
    }
    const hasil = [];
    for (const id of urutan) hasil[posisi[angka[id] - min]++] = id;

    if (!riwayat) {
      for (let i = 0; i <= akhir; i++) urutan[i] = hasil[i];
      return;
    }
    // Pindahkan identitas satu per satu agar tidak ada batang ganda saat animasi.
    hasil.forEach((id, i) => {
      urutan.splice(urutan.indexOf(id), 1);
      urutan.splice(i, 0, id);
      wadah = wadah.map(item => ({ ...item, aktif: item.label === angka[id] }));
      catat(`Letakkan ${angka[id]} di indeks ${i} sesuai tabel frekuensi.`, 'gerak', [i]);
      tetap.add(i);
    });
  }

  // Setiap snapshot menyimpan isi kelompok saat itu, bukan referensi yang akan berubah.
  function tampilkanKelompok(kelompok, aktif) {
    wadah = kelompok.filter(item => item.ids.length).map(item => ({
      label: item.label, isi: item.ids.map(id => angka[id]).join(', '), aktif: item === aktif
    }));
  }

  function sebar(jumlah, indeks, label, pesan) {
    const grup = Array.from({ length: jumlah }, (_, i) => ({ label: riwayat && label(i), ids: [] }));
    const arah = menurun ? grup.slice().reverse() : grup;
    urutan.forEach((id, i) => {
      const tujuan = grup[indeks(angka[id])];
      tujuan.ids.push(id);
      if (riwayat) {
        operasi++;
        tampilkanKelompok(arah, tujuan);
        catat(pesan(angka[id], tujuan.label), 'banding', [i]);
      }
    });
    urutan.splice(0, urutan.length, ...arah.flatMap(item => item.ids));
    return arah;
  }

  function radix() {
    const offset = -Math.min(0, ...angka);
    const maks = Math.max(...angka) + offset;
    if (offset) catat?.(`Tambahkan ${offset} ke setiap nilai untuk membaca digit tanpa tanda negatif.`);
    for (let faktor = 1; faktor === 1 || faktor <= maks; faktor *= 10) {
      const tempat = faktor === 1 ? 'satuan' : faktor === 10 ? 'puluhan' : 'ratusan';
      const grup = sebar(10, n => Math.floor((n + offset) / faktor) % 10, i => i,
        (n, digit) => `Digit ${tempat} dari ${offset ? `${n} + ${offset} = ` : ''}${n + offset} adalah ${digit}.`);
      if (riwayat) {
        tampilkanKelompok(grup);
        catat(`Baca kelompok ${tempat} dari ${menurun ? '9 ke 0' : '0 ke 9'} tanpa membalik isinya.`, 'gerak', urutan.slice());
      }
    }
  }

  function bucket() {
    const min = Math.min(...angka);
    const rentang = Math.max(...angka) - min + 1;
    const grup = sebar(angka.length, n => Math.floor((n - min) * angka.length / rentang),
      i => `B${i + 1}`, (n, label) => `Masukkan ${n} ke wadah ${label} berdasarkan rentang nilainya.`);
    if (riwayat) {
      tampilkanKelompok(grup);
      catat('Susun wadah sesuai arah pengurutan. Setiap wadah akan diurutkan dengan Insertion Sort.', 'gerak', urutan.slice());
    }
    let awal = 0;
    for (const item of grup) {
      for (let i = 1; i < item.ids.length; i++) {
        for (let j = i; j > 0; j--) {
          const p = awal + j;
          if (banding(p - 1, p, riwayat && `${item.label}: bandingkan ${nilai(p - 1)} dan ${nilai(p)}.`) <= 0) break;
          if (riwayat) {
            [item.ids[j - 1], item.ids[j]] = [item.ids[j], item.ids[j - 1]];
            tampilkanKelompok(grup, item);
          }
          tukar(p - 1, p, riwayat && `Sisipkan ${nilai(p)} lebih ke kiri di ${item.label}.`);
        }
      }
      awal += item.ids.length;
    }
  }

  const proses = { bubble, selection, insertion, merge, quick, heap, shell, cocktail, comb, counting, radix, bucket }[jenis];
  return input => {
    urutan = input;
    catat?.('Tekan Mulai atau maju satu langkah untuk melihat cara angka diurutkan.');
    proses(0, akhir);
    if (riwayat) {
      urutan.forEach((_, i) => tetap.add(i));
      catat(`Selesai! Semua angka sudah terurut dari ${menurun ? 'terbesar ke terkecil' : 'terkecil ke terbesar'}.`);
    }
  };
}
