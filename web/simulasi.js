// Setiap batang punya identitas tetap, termasuk saat dua nilainya sama.
// Simpan urutan identitas per langkah agar pemutaran bisa maju maupun mundur.
function simulasi(jenis, angka, menurun) {
  const urutan = angka.map((_, i) => i);
  const nilai = i => angka[urutan[i]];
  const akhir = urutan.length - 1;
  const tetap = new Set();
  const riwayat = [];
  let perbandingan = 0;
  let operasi = 0;

  function catat(pesan, aksi = '', aktif = []) {
    riwayat.push({ urutan: urutan.slice(), tetap: [...tetap], aktif, aksi, pesan, perbandingan, operasi });
  }

  function banding(i, j, pesan) {
    perbandingan++;
    catat(pesan || `Bandingkan ${nilai(i)} dan ${nilai(j)}.`, 'banding', [i, j]);
    return menurun ? nilai(j) - nilai(i) : nilai(i) - nilai(j);
  }

  function tukar(i, j, pesan) {
    if (i === j) return;
    pesan ||= `Tukar posisi ${nilai(i)} dan ${nilai(j)}.`;
    [urutan[i], urutan[j]] = [urutan[j], urutan[i]];
    operasi++;
    catat(pesan, 'gerak', [i, j]);
  }

  function kunci(i) {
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
        catat('Tidak ada pertukaran dalam satu putaran. Pengurutan bisa berhenti lebih awal.');
        return;
      }
      kunci(batas);
    }
  }

  function selection() {
    for (let i = 0; i < akhir; i++) {
      let calon = i;
      for (let j = i + 1; j <= akhir; j++) {
        const tanya = `Apakah ${nilai(j)} lebih ${menurun ? 'besar' : 'kecil'} dari kandidat ${nilai(calon)}?`;
        if (banding(j, calon, tanya) < 0) calon = j;
      }
      tukar(i, calon);
      kunci(i);
    }
  }

  function insertion() {
    for (let i = 1; i <= akhir; i++) {
      let j = i;
      while (j > 0 && banding(j - 1, j, `Bandingkan kunci ${nilai(j)} dengan ${nilai(j - 1)} di kirinya.`) > 0) {
        tukar(j - 1, j, `Geser ${nilai(j - 1)} ke kanan agar ${nilai(j)} bisa disisipkan.`);
        j--;
      }
      catat(`${nilai(j)} disisipkan di indeks ${j}. Bagian 0 sampai ${i} kini terurut.`);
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
      const pesan = `Bandingkan ${nilai(i)} dari bagian kiri dan ${nilai(j)} dari bagian kanan.`;
      hasil.push(banding(i, j, pesan) <= 0 ? urutan[i++] : urutan[j++]);
    }
    while (i <= tengah) hasil.push(urutan[i++]);
    while (j <= kanan) hasil.push(urutan[j++]);
    urutan.splice(kiri, hasil.length, ...hasil);
    operasi++;
    catat(`Gabungkan kedua bagian dari indeks ${kiri} sampai ${kanan}.`, 'gerak', hasil.map((_, k) => kiri + k));
  }

  function quick(kiri, kanan) {
    if (kiri > kanan) return;
    if (kiri === kanan) {
      kunci(kiri);
      return;
    }
    const pivot = nilai(kanan);
    catat(`Pilih ${pivot}, angka terakhir di bagian aktif, sebagai pivot.`, 'banding', [kanan]);
    let batas = kiri;
    for (let i = kiri; i < kanan; i++) {
      if (banding(i, kanan, `Bandingkan ${nilai(i)} dengan pivot ${pivot}.`) < 0) {
        tukar(batas, i, `Pindahkan ${nilai(i)} ke kelompok di kiri pivot.`);
        batas++;
      }
    }
    tukar(batas, kanan, `Tempatkan pivot ${pivot} di antara kedua kelompok.`);
    kunci(batas);
    quick(kiri, batas - 1);
    quick(batas + 1, kanan);
  }

  function turunkan(induk, ukuran) {
    while (2 * induk + 1 < ukuran) {
      let anak = 2 * induk + 1;
      if (anak + 1 < ukuran && banding(anak, anak + 1) < 0) anak++;
      if (banding(induk, anak, `Bandingkan induk ${nilai(induk)} dengan anak ${nilai(anak)}.`) >= 0) return;
      tukar(induk, anak);
      induk = anak;
    }
  }

  function heap() {
    for (let i = Math.floor(urutan.length / 2) - 1; i >= 0; i--) turunkan(i, urutan.length);
    catat(`${menurun ? 'Min' : 'Max'}-heap terbentuk. Akar pohon berada di indeks 0.`);
    for (let i = akhir; i > 0; i--) {
      tukar(0, i, `Pindahkan akar ${nilai(0)} ke ujung bagian aktif.`);
      kunci(i);
      turunkan(0, i);
    }
  }

  catat('Tekan Mulai atau maju satu langkah untuk melihat cara angka diurutkan.');
  const algoritma = { bubble, selection, insertion, merge, quick, heap };
  algoritma[jenis](0, akhir);
  urutan.forEach((_, i) => tetap.add(i));
  catat(`Selesai! Semua angka sudah terurut dari ${menurun ? 'terbesar ke terkecil' : 'terkecil ke terbesar'}.`);
  return riwayat;
}
