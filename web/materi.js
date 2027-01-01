const materi = {
  bubble: {
    nama: 'Bubble Sort', ikon: 'bubble', tingkat: 'Dasar', operasi: 'Pertukaran',
    ringkas: 'Bandingkan dua angka yang bersebelahan. Jika urutannya salah, tukar keduanya. Ulangi sampai semua angka terurut.',
    waktu: ['O(n)', 'O(n²)', 'O(n²)'], ruang: 'O(1)', stabil: true,
    langkah: [
      'Mulai dari kiri. Bandingkan angka pertama dengan tetangganya di kanan.',
      'Untuk urutan menaik, tukar jika angka kiri lebih besar. Geser perhatian satu posisi ke kanan.',
      'Di akhir putaran, angka terbesar di bagian aktif sudah di tempatnya. Jangan periksa lagi posisi tersebut.',
      'Jika satu putaran tidak menghasilkan pertukaran, berhenti lebih awal.'
    ],
    contoh: ['4  2  3  1', '2  4  3  1', '2  3  4  1', '2  3  1  4'],
    amati: 'Sesudah satu putaran, 4 sudah di ujung kanan, tetapi 1 belum di depan. Angka kecil hanya bisa bergerak satu posisi ke kiri per putaran.',
    alasan: 'Pada data terurut, cukup n − 1 perbandingan tanpa pertukaran. Pada data terbalik, jumlahnya (n − 1) + (n − 2) + … + 1. Dua angka yang sama tidak pernah ditukar satu sama lain.'
  },
  selection: {
    nama: 'Selection Sort', ikon: 'selection', tingkat: 'Dasar', operasi: 'Pertukaran',
    ringkas: 'Cari angka terkecil di bagian yang belum terurut, lalu pindahkan ke posisi paling kiri dari bagian itu.',
    waktu: ['O(n²)', 'O(n²)', 'O(n²)'], ruang: 'O(1)', stabil: false,
    langkah: [
      'Anggap elemen pertama di bagian yang belum terurut sebagai calon minimum.',
      'Periksa seluruh sisanya. Setiap menemukan angka yang lebih kecil, ingat posisinya.',
      'Tukar minimum dengan elemen pertama bagian aktif jika posisinya berbeda. Persempit bagian aktif dari kiri.'
    ],
    contoh: ['4  2  3  1', '1  2  3  4'],
    amati: 'Calon minimum berubah dari 4 ke 2 lalu ke 1. Setelah tiga perbandingan, cukup satu pertukaran antara 4 dan 1. Putaran berikutnya tetap diperlukan untuk memeriksa sisa data.',
    alasan: 'Selalu ada n(n − 1)/2 perbandingan, tetapi paling banyak n − 1 pertukaran. Pertukaran jarak jauh bisa membalik urutan nilai sama: [2A, 2B, 1] menjadi [1, 2B, 2A].'
  },
  insertion: {
    nama: 'Insertion Sort', ikon: 'insertion', tingkat: 'Dasar', operasi: 'Pergeseran',
    ringkas: 'Seperti menyusun kartu di tangan, ambil angka berikutnya lalu sisipkan di posisi yang tepat dalam bagian yang sudah rapi.',
    waktu: ['O(n)', 'O(n²)', 'O(n²)'], ruang: 'O(1)', stabil: true,
    langkah: [
      'Anggap angka pertama sudah terurut. Simpan angka kedua sebagai kunci.',
      'Bergerak ke kiri. Geser setiap angka yang lebih besar dari kunci satu tempat ke kanan.',
      'Sisipkan kunci setelah angka yang lebih kecil atau sama, atau di awal jika tidak ada. Ulangi untuk angka berikutnya.'
    ],
    contoh: ['4  2  3  1', '2  4  3  1', '2  3  4  1', '1  2  3  4'],
    amati: 'Untuk menyisipkan 3, geser 4 ke kanan. Untuk menyisipkan 1, geser 4, 3, dan 2. Bagian kiri selalu terurut, tetapi posisinya belum tentu final.',
    alasan: 'Cocok untuk data kecil atau hampir terurut karena sedikit angka perlu digeser. Data terbalik memerlukan n(n − 1)/2 pergeseran. Angka dengan nilai sama tidak dilewati oleh kunci.'
  },
  merge: {
    nama: 'Merge Sort', ikon: 'merge', tingkat: 'Lanjutan', operasi: 'Penggabungan',
    ringkas: 'Bagi data menjadi dua bagian hingga tersisa satu angka per bagian. Gabungkan kembali dua bagian terurut secara bertahap.',
    waktu: ['O(n log n)', 'O(n log n)', 'O(n log n)'], ruang: 'O(n)', stabil: true,
    langkah: [
      'Belah rentang di tengah. Ulangi pada tiap bagian sampai panjangnya satu.',
      'Bandingkan angka paling depan yang belum diambil dari kedua bagian. Salin yang lebih kecil ke penampung. Jika sama, ambil dari kiri.',
      'Saat satu bagian habis, salin sisa bagian lain. Tulis hasil gabungan ke rentang semula.'
    ],
    contoh: ['4  2  3  1', '2  4  3  1', '2  4  1  3', '1  2  3  4'],
    amati: 'Dua bagian [2, 4] dan [1, 3] sudah terurut. Ambil 1, lalu 2, lalu 3. Bagian kanan habis sehingga 4 bisa langsung disalin.',
    alasan: 'Ada sekitar log₂ n tingkat pembagian. Di tiap tingkat, total n elemen digabung. Versi ini memakai penampung berukuran n dan tetap menggabungkan bagian yang sudah terurut.'
  },
  quick: {
    nama: 'Quick Sort', ikon: 'quick', tingkat: 'Lanjutan', operasi: 'Pertukaran',
    ringkas: 'Pilih angka acuan atau pivot. Pisahkan angka yang lebih kecil dan lebih besar, lalu urutkan setiap sisi secara terpisah.',
    waktu: ['O(n log n)', 'O(n log n)', 'O(n²)'], ruang: 'O(log n)', stabil: false,
    langkah: [
      'Pilih elemen terakhir rentang aktif sebagai pivot. Mulai batas bagian kecil di kiri.',
      'Periksa elemen lain dari kiri. Jika lebih kecil daripada pivot, pindahkan ke batas lalu majukan batas.',
      'Tukar pivot dengan elemen di batas. Pivot sudah di posisi akhir. Ulangi untuk sisi kiri dan kanan tanpa menyertakan pivot.'
    ],
    contoh: ['4  2  3  1', '1  2  3  4'],
    amati: 'Pivot pertama adalah 1. Tidak ada nilai yang lebih kecil, jadi 1 bertukar dengan 4. Hanya posisi 1 yang sudah dijamin final. Sisi [2, 3, 4] masih harus dipartisi.',
    alasan: 'Partisi seimbang menghasilkan sekitar log₂ n tingkat. Pivot terakhir pada data terurut atau seragam bisa menyisakan n − 1 elemen setiap kali. Contoh Java hanya merekursikan sisi yang lebih kecil dan mengulang sisi yang lain, sehingga tumpukannya dibatasi O(log n).'
  },
  heap: {
    nama: 'Heap Sort', ikon: 'heap', tingkat: 'Lanjutan', operasi: 'Pertukaran',
    ringkas: 'Susun data sebagai pohon dengan angka terbesar di akar. Pindahkan akar ke ujung, perkecil pohon, lalu rapikan lagi.',
    waktu: ['O(n log n)', 'O(n log n)', 'O(n log n)'], ruang: 'O(1)', stabil: false,
    langkah: [
      'Bayangkan array sebagai pohon. Untuk indeks i mulai dari 0, anak kiri ada di 2i + 1 dan anak kanan di 2i + 2 jika masih dalam batas.',
      'Bangun max-heap dari induk terakhir ke akar. Turunkan setiap induk yang lebih kecil dari anak terbesarnya dengan menukar keduanya.',
      'Tukar akar dengan elemen terakhir bagian aktif. Keluarkan posisi itu dari heap, lalu turunkan akar baru. Ulangi hingga tersisa satu angka.'
    ],
    contoh: ['4  2  3  1', '3  2  1  4', '2  1  3  4', '1  2  3  4'],
    amati: 'Awalnya 4 adalah akar. Setelah bertukar dengan 1, bandingkan dua anaknya, 2 dan 3. Tukar 1 dengan 3 agar akar kembali menjadi nilai terbesar di bagian aktif.',
    alasan: 'Membangun heap butuh O(n). Setiap pengambilan akar bisa menurunkan satu elemen sepanjang tinggi pohon, O(log n). Batas waktu di tabel berlaku untuk kunci berbeda. Jika semua sama, penurunan langsung berhenti dan versi ini cukup O(n).'
  },
  shell: {
    nama: 'Shell Sort', ikon: 'shell', tingkat: 'Lanjutan', operasi: 'Pergeseran',
    ringkas: 'Sisipkan angka dalam kelompok yang dipisahkan jarak tertentu. Perkecil jarak sampai semua tetangga terurut.',
    waktu: ['O(n log n)', 'O(n²)*', 'O(n²)'], ruang: 'O(1)', stabil: false,
    langkah: [
      'Mulai dengan jarak setengah panjang data, dibulatkan ke bawah. Untuk empat angka, jaraknya 2.',
      'Sisipkan setiap angka ke kelompoknya seperti Insertion Sort, tetapi geser mundur sejauh jarak itu setiap kali.',
      'Bagi jarak dengan dua dan bulatkan ke bawah. Selesaikan putaran berjarak 1 sebelum berhenti.'
    ],
    contoh: ['4  2  3  1', '3  1  4  2', '1  2  3  4'],
    amati: 'Pada jarak 2, urutkan indeks 0 dan 2, lalu indeks 1 dan 3. Angka 1 langsung melompat dua posisi ke kiri. Putaran terakhir memakai jarak 1.',
    alasan: 'Biaya bergantung pada urutan jarak. Versi yang membagi dua jarak memeriksa sekitar log₂ n putaran, bahkan saat data sudah rapi. Pergeseran jauh bisa melewati elemen bernilai sama.'
  },
  cocktail: {
    nama: 'Cocktail Sort', ikon: 'cocktail', tingkat: 'Dasar', operasi: 'Pertukaran',
    ringkas: 'Gerakkan angka besar ke kanan dan angka kecil ke kiri secara bergantian. Variasi Bubble Sort ini juga disebut Cocktail Shaker Sort.',
    waktu: ['O(n)', 'O(n²)', 'O(n²)'], ruang: 'O(1)', stabil: true,
    langkah: [
      'Sapukan perbandingan dari kiri ke kanan. Tukar dua tetangga jika angka di kiri lebih besar.',
      'Keluarkan posisi paling kanan dari bagian aktif. Sekarang sapu dari kanan ke kiri, tetap dengan aturan pertukaran yang sama.',
      'Persempit batas kiri. Ulangi sampai batas bertemu atau satu sapuan tidak menghasilkan pertukaran.'
    ],
    contoh: ['4  2  3  1', '2  3  1  4', '1  2  3  4'],
    amati: 'Saat maju, 4 mencapai ujung kanan. Saat berbalik arah, 1 melewati 3 dan 2 hingga mencapai ujung kiri. Bandingkan dengan Bubble Sort pada data yang sama.',
    alasan: 'Sapuan balik membantu angka kecil yang tersangkut di ujung kanan. Data yang sudah terurut hanya perlu satu sapuan. Jika banyak pasangan terbalik, jumlah pertukaran tetap bisa kuadrat.'
  },
  comb: {
    nama: 'Comb Sort', ikon: 'comb', tingkat: 'Lanjutan', operasi: 'Pertukaran',
    ringkas: 'Bandingkan pasangan yang berjauhan dalam satu sapuan. Kecilkan jaraknya secara bertahap sampai yang diperiksa hanya tetangga.',
    waktu: ['O(n log n)', 'O(n²)*', 'O(n²)'], ruang: 'O(1)', stabil: false,
    langkah: [
      'Mulai dengan jarak sepanjang data. Sebelum setiap sapuan, bagi jarak dengan 1,3 dan bulatkan ke bawah, paling kecil 1.',
      'Periksa setiap pasangan pada jarak itu sekali dari kiri ke kanan. Tukar jika urutannya terbalik.',
      'Pada jarak 1, terus ulangi sapuan sampai tidak ada lagi pertukaran.'
    ],
    contoh: ['4  3  1  2', '2  3  1  4', '1  3  2  4', '1  2  3  4'],
    amati: 'Jarak 3 membawa 2 ke depan. Jarak 2 membawa 1 ke depan. Pada jarak 1, angka 3 dan 2 bertukar. Satu sapuan lagi memastikan tidak ada pasangan yang terbalik.',
    alasan: 'Berbeda dari Shell Sort, Comb Sort hanya melakukan satu sapuan per jarak di atas 1. Jarak menyusut secara geometris. Tahap terakhir dapat memerlukan banyak sapuan seperti Bubble Sort.'
  },
  counting: {
    nama: 'Counting Sort', ikon: 'counting', tingkat: 'Distribusi', operasi: 'Pencatatan',
    papan: 'Frekuensi', petunjuk: 'Nilai × jumlah kemunculan',
    ringkas: 'Hitung frekuensi tiap nilai. Gunakan jumlah itu untuk menentukan posisi setiap angka tanpa membandingkan pasangan.',
    waktu: ['O(n + k)', 'O(n + k)', 'O(n + k)'], ruang: 'O(n + k)', stabil: true,
    langkah: [
      'Cari nilai minimum dan maksimum. Buat k penghitung, dengan k = maksimum − minimum + 1. Nilai x memakai indeks x − minimum.',
      'Hitung kemunculan setiap angka. Jumlah semua frekuensi sebelum suatu nilai adalah indeks awal kelompoknya.',
      'Baca data awal dari kiri ke kanan. Tempatkan angka di posisi berikutnya dalam kelompoknya agar urutan nilai yang sama tetap terjaga.'
    ],
    contoh: ['4  2  4  1', '1  2  4  4'],
    amati: 'Tabel memuat 1 × 1, 2 × 1, dan 4 × 2. Karena ada dua angka lebih kecil dari 4, kedua angka 4 mulai mengisi indeks 2 dan 3.',
    alasan: 'Efisien jika rentang k kecil. Dua angka yang sangat berjauhan bisa membutuhkan tabel besar. Untuk rentang di atas satu juta, contoh Java menyimpan frekuensi dalam TreeMap dengan waktu O(n log(u + 1)) untuk u nilai unik, bukan tabel padat.'
  },
  radix: {
    nama: 'Radix Sort', ikon: 'radix', tingkat: 'Distribusi', operasi: 'Penempatan',
    papan: 'Kelompok digit', petunjuk: 'Digit 0–9 dan anggotanya',
    ringkas: 'Kelompokkan angka berdasarkan digit satuan, lalu puluhan, dan seterusnya. Pertahankan urutan di dalam setiap kelompok.',
    waktu: ['O(d·n)', 'O(d·n)', 'O(d·n)'], ruang: 'O(n)', stabil: true,
    langkah: [
      'Mulai dari satuan. Jika ada angka negatif, tambahkan lawan dari nilai minimum ke semua angka saat membaca digit. Nilai asli tetap ditampilkan.',
      'Masukkan tiap angka ke kelompok 0 sampai 9 sesuai digit yang dibaca. Ambil kembali dari kelompok 0 hingga 9 tanpa membalik isi satu kelompok pun.',
      'Ulangi dengan puluhan, ratusan, dan seterusnya sampai semua digit selesai diproses.'
    ],
    contoh: ['31  12  24  13', '31  12  13  24', '12  13  24  31'],
    amati: 'Setelah membaca satuan, 12 ada sebelum 13. Saat membaca puluhan, keduanya masuk kelompok 1. Menjaga urutan di kelompok itu membuat 12 tetap mendahului 13.',
    alasan: 'Untuk d digit desimal, setiap angka ditempatkan d kali. Basis 10 tetap sehingga waktu O(d·n). Saat mengurutkan menurun, baca kelompok dari 9 ke 0, tetapi pertahankan urutan anggota di tiap kelompok.'
  },
  bucket: {
    nama: 'Bucket Sort', ikon: 'bucket', tingkat: 'Distribusi', operasi: 'Pemindahan',
    papan: 'Isi wadah', petunjuk: 'B1 untuk rentang nilai terendah',
    ringkas: 'Bagi rentang nilai menjadi beberapa wadah. Urutkan isi setiap wadah secara terpisah lalu gabungkan hasilnya.',
    waktu: ['O(n)', 'O(n)', 'O(n²)'], ruang: 'O(n)', stabil: true,
    langkah: [
      'Siapkan n wadah. Untuk nilai x, nomor wadah adalah 1 + pembulatan ke bawah dari (x − minimum) × n / (maksimum − minimum + 1).',
      'Masukkan setiap angka sesuai rentangnya. Kumpulkan wadah dari nomor terkecil hingga terbesar.',
      'Urutkan setiap bagian dengan Insertion Sort. Karena rentang wadah tidak tumpang tindih, seluruh data kini terurut.'
    ],
    contoh: ['9  2  8  1', '2  1  9  8', '1  2  9  8', '1  2  8  9'],
    amati: 'B1 menerima 2 dan 1. B4 menerima 9 dan 8. B2 dan B3 kosong. Cukup urutkan dua pasangan itu tanpa membandingkan angka dari wadah yang berbeda.',
    alasan: 'Waktu rata-rata linear bila nilai tersebar merata dan jumlah wadah sebanding dengan n. Jika banyak nilai menumpuk di satu wadah dalam urutan terbalik, Insertion Sort bisa membutuhkan waktu kuadrat. Statistik menghitung penempatan awal dan pergeseran di dalam wadah.'
  }
};

const kuis = [
  {
    soal: 'Pada Bubble Sort menaik, bagaimana isi [4, 2, 3, 1] setelah satu putaran dari kiri ke kanan?',
    opsi: ['[1, 2, 3, 4]', '[2, 3, 1, 4]', '[2, 4, 3, 1]', '[4, 2, 1, 3]'], benar: 1,
    alasan: 'Angka 4 bertukar dengan 2, lalu 3, lalu 1. Satu putaran menempatkan angka terbesar di kanan.'
  },
  {
    soal: 'Berapa kali Selection Sort membandingkan nilai untuk mengurutkan lima angka yang sudah terurut?',
    opsi: ['0 kali', '4 kali', '10 kali', '25 kali'], benar: 2,
    alasan: 'Pencarian minimum tetap memeriksa sisa data. Jumlah perbandingannya 4 + 3 + 2 + 1 = 10, meski tidak ada pertukaran.'
  },
  {
    soal: 'Insertion Sort akan menyisipkan 5 ke bagian terurut [2, 4, 6, 8]. Angka mana yang harus digeser ke kanan?',
    opsi: ['8 dan 6', 'Hanya 8', '4 dan 2', '6, 4, dan 2'], benar: 0,
    alasan: 'Geser hanya nilai yang lebih besar dari 5. Berhenti pada 4, lalu letakkan 5 sesudahnya.'
  },
  {
    soal: 'Saat Merge Sort menggabungkan [2A, 5] dan [2B, 4], angka mana yang diambil pertama agar pengurutannya stabil?',
    opsi: ['2B dari kanan', '4 dari kanan', '5 dari kiri', '2A dari kiri'], benar: 3,
    alasan: 'Kedua angka bernilai 2. Mengambil 2A lebih dahulu mempertahankan urutan awal data dengan nilai yang sama.'
  },
  {
    soal: 'Mengapa Quick Sort dengan pivot terakhir bisa lambat untuk [1, 2, 3, 4, 5]?',
    opsi: ['Setiap partisi seimbang', 'Pivot selalu terbesar sehingga satu sisi kosong', 'Semua nilai sama', 'Harus memakai dua array bantu'], benar: 1,
    alasan: 'Ukuran masalah hanya berkurang satu setiap kali. Penjumlahan panjang pemindaian menghasilkan waktu O(n²).'
  },
  {
    soal: 'Di dalam max-heap, apakah yang pasti benar sebelum akar dipindahkan ke ujung array?',
    opsi: ['Semua anak kiri lebih kecil dari anak kanan', 'Array sudah terurut menaik', 'Akar memuat salah satu nilai terbesar', 'Akar memuat nilai terkecil'], benar: 2,
    alasan: 'Setiap induk bernilai setidaknya sebesar anaknya. Karena itu, tidak ada elemen dalam heap yang melebihi akar.'
  },
  {
    soal: 'Shell Sort memakai jarak awal n/2 yang selalu dibagi dua dan dibulatkan ke bawah. Untuk 10 angka, berapa urutan jaraknya?',
    opsi: ['10, 9, 8, 7', '5, 3, 1', '5, 2, 1', '2, 4, 8'], benar: 2,
    alasan: 'Setengah dari 10 adalah 5. Setelah pembulatan, jarak berikutnya 2 lalu 1. Tahap terakhir menyisipkan antartetangga.'
  },
  {
    soal: 'Setelah sapuan maju Cocktail Sort menghasilkan [2, 3, 1, 4], apa hasil sapuan balik untuk urutan menaik?',
    opsi: ['[1, 2, 3, 4]', '[2, 1, 3, 4]', '[4, 3, 2, 1]', '[2, 3, 1, 4]'], benar: 0,
    alasan: 'Angka 4 sudah final. Angka 1 bertukar dengan 3 lalu dengan 2 dalam satu sapuan dari kanan ke kiri.'
  },
  {
    soal: 'Kapan Comb Sort boleh berhenti?',
    opsi: ['Saat jarak pertama selesai', 'Saat jarak menjadi 2', 'Saat ada sapuan tanpa pertukaran pada jarak berapa pun', 'Saat jarak 1 dan satu sapuan tidak menukar apa pun'], benar: 3,
    alasan: 'Pada jarak di atas 1, masih mungkin ada pasangan bersebelahan yang terbalik.'
  },
  {
    soal: 'Untuk data [−2, 0, 2, −2], berapa banyak penghitung dalam tabel padat Counting Sort?',
    opsi: ['3', '5', '4', '2'], benar: 1,
    alasan: 'Rentang dari −2 sampai 2 mencakup lima nilai. Nilai −1 dan 1 memiliki frekuensi nol.'
  },
  {
    soal: 'Pada Radix Sort menaik, bagaimana urutan [31, 12, 24, 13] setelah hanya digit satuan diproses?',
    opsi: ['[12, 13, 24, 31]', '[13, 12, 31, 24]', '[31, 12, 13, 24]', '[31, 24, 13, 12]'], benar: 2,
    alasan: 'Baca kelompok satuan 1, 2, 3, lalu 4. Digit puluhan baru diperiksa pada tahap berikutnya.'
  },
  {
    soal: 'Kondisi apa yang dapat memperlambat Bucket Sort dengan Insertion Sort di tiap wadah?',
    opsi: ['Setiap wadah berisi satu angka', 'Banyak angka terbalik menumpuk dalam satu wadah', 'Semua wadah berisi data yang sudah terurut', 'Jumlah wadah sama dengan jumlah angka'], benar: 1,
    alasan: 'Wadah besar dengan urutan terbalik memerlukan banyak pergeseran saat disusun dengan Insertion Sort.'
  },
  {
    soal: 'Kamu perlu mempertahankan urutan peserta dengan nilai sama dan menjamin waktu terburuk O(n log n). Memori tambahan tersedia. Mana yang sesuai?',
    opsi: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Selection Sort'], benar: 0,
    alasan: 'Merge Sort stabil dan memiliki batas terburuk O(n log n). Heap Sort juga memiliki batas itu, tetapi pertukaran jarak jauhnya tidak stabil.'
  }
];
