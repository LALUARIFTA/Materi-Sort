# SortLab — Belajar algoritma pengurutan

[Buka website SortLab](https://laluarifta.github.io/Materi-Sort/) · [Bandingkan algoritma](https://laluarifta.github.io/Materi-Sort/#bandingkan) · [Materi](https://laluarifta.github.io/Materi-Sort/#materi/bubble) · [Kuis](https://laluarifta.github.io/Materi-Sort/#kuis)

Coba **12 algoritma pengurutan** dengan data yang sama, lalu kerjakan **13 soal** dengan pembahasan. Selain membandingkan atau menukar pasangan, beberapa algoritma mengelompokkan angka berdasarkan nilai atau digit.

## Bandingkan secara bersamaan

Di menu **Bandingkan**, pilih 2–12 algoritma. Gunakan **Ubah data** atau **Acak data** sekali untuk semua grafik, lalu tekan **Mulai**. Setiap ketukan memajukan satu langkah animasi di setiap grafik. Grafik yang selesai lebih dulu tetap menampilkan hasilnya. Jeda, langkah maju/mundur, garis waktu, kecepatan, dan arah pengurutan berlaku untuk semuanya.

Coba Bubble Sort dan Selection Sort pada `4, 2, 3, 1`. Perhatikan berapa kali masing-masing membandingkan dan menukar angka. Gunakan **Langsung ke hasil** untuk melihat tabel akhir tanpa menunggu. Jumlah langkah animasi bukan waktu eksekusi; satu langkah bisa berupa perbandingan, pemindahan, atau penjelasan.

## Waktu eksekusi

Di **Simulasi** dan **Bandingkan**, setiap grafik menampilkan estimasi waktu satu pengurutan JavaScript dalam mikrodetik (1 µs = 0,001 ms). Nilai yang sama muncul di tabel hasil. Klik **Ukur ulang** untuk mengulangi pengukuran tanpa mengubah posisi animasi.

Karena masukan hanya 2–12 angka, peramban mengukur beberapa pengurutan sekaligus dengan `performance.now()` setelah pemanasan. Setiap pengurutan dimulai dari urutan awal yang sama. Hasilnya adalah median dari lima rata-rata per pengurutan. Penyiapan salinan, pencatatan langkah, dan animasi tidak dihitung. Perangkat, peramban, dan beban sistem dapat memengaruhi hasil. Selisih kecil pada contoh ini tidak menentukan algoritma tercepat untuk data besar.

## Praktik pertama

1. Pilih **Bubble Sort → Ubah data**, masukkan `4, 2, 3, 1`, lalu tekan **Terapkan data**.
2. Pilih urutan **Menaik**. Tekan **Mulai**, atau maju satu langkah setiap kali untuk melihat angka yang diperiksa dan ditukar. Setelah putaran pertama hasilnya `[2, 3, 1, 4]`.
3. Pilih **Selection Sort**. Simulasi kembali menggunakan data awal. Coba tebak berapa pertukaran yang diperlukan untuk membawa `1` ke depan.
4. Di **Materi**, pelajari alasan di balik perbedaan tersebut dan bandingkan biaya waktu, memori, serta stabilitas. Kerjakan **Kuis** untuk mendapatkan pembahasan setiap jawaban.

**Coba pengurutan tanpa perbandingan pasangan.** Buka [Radix Sort](https://laluarifta.github.io/Materi-Sort/#materi/radix) dan pilih **Coba contoh ini**. Amati pengelompokan `31, 12, 24, 13` berdasarkan satuan, lalu puluhan. Bandingkan dengan [Counting Sort](https://laluarifta.github.io/Materi-Sort/#simulasi/counting) yang mencatat frekuensi. Pada [Bucket Sort](https://laluarifta.github.io/Materi-Sort/#simulasi/bucket), perbandingan baru diperlukan saat menyusun isi wadah.

Garis waktu bisa digeser maju dan mundur. Di komputer, gunakan **Spasi** untuk putar atau jeda, **←** dan **→** untuk berpindah langkah, serta **R** untuk kembali ke awal. Data masukan boleh berulang atau negatif, sebanyak 2–12 bilangan bulat dari −99 sampai 99. Indeks dimulai dari 0. Tinggi batang menunjukkan besar nilai secara relatif.

**Tanpa internet:** unduh dan ekstrak repositori, lalu buka [index.html](index.html) di peramban modern. Simpan folder `web/` di sampingnya. Simulasi, materi, dan kuis tidak memerlukan server, instalasi Java, atau paket npm.

## Referensi Java

| Algoritma | Hal yang perlu diamati |
| --- | --- |
| [Bubble Sort](sort/src/main/java/com/mycompany/sort/BubbleSort.java) | Putaran tanpa pertukaran menghentikan proses lebih awal. |
| [Selection Sort](sort/src/main/java/com/mycompany/sort/SelectionSort.java) | Cari minimum sampai tuntas sebelum menukar dua posisi. |
| [Insertion Sort](sort/src/main/java/com/mycompany/sort/InsertionSort.java) | Geser angka yang lebih besar, lalu sisipkan kunci. |
| [Merge Sort](sort/src/main/java/com/mycompany/sort/MergeSort.java) | Gabungkan dua bagian terurut. Saat nilainya sama, ambil dari kiri dahulu. |
| [Quick Sort](sort/src/main/java/com/mycompany/sort/QuickSort.java) | Amati dampak pivot terakhir ketika data sudah terurut. |
| [Heap Sort](sort/src/main/java/com/mycompany/sort/HeapSort.java) | Pulihkan max-heap setiap kali akar dipindah ke ujung. |
| [Shell Sort](sort/src/main/java/com/mycompany/sort/ShellSort.java) | Sisipkan elemen pada jarak yang makin kecil. |
| [Cocktail Sort](sort/src/main/java/com/mycompany/sort/CocktailSort.java) | Sapukan perbandingan maju dan mundur bergantian. |
| [Comb Sort](sort/src/main/java/com/mycompany/sort/CombSort.java) | Kecilkan jarak dengan faktor 1,3 dan selesaikan pada jarak satu. |
| [Counting Sort](sort/src/main/java/com/mycompany/sort/CountingSort.java) | Gunakan frekuensi untuk menentukan awal tiap kelompok nilai. |
| [Radix Sort](sort/src/main/java/com/mycompany/sort/RadixSort.java) | Kelompokkan angka mulai dari digit satuan secara stabil. |
| [Bucket Sort](sort/src/main/java/com/mycompany/sort/BucketSort.java) | Bagi rentang menjadi wadah, lalu urutkan tiap wadah. |

Contoh Java mengurutkan `int[]` secara menaik. Setiap metode `sort` mengubah array yang diberikan, seperti pada [BubbleSortExample](sort/src/main/java/com/mycompany/sort/BubbleSortExample.java). [Sort](sort/src/main/java/com/mycompany/sort/Sort.java) membandingkan hasil semua algoritma menggunakan salinan terpisah. Tanpa argumen, data awalnya `3 60 35 2 45 320 5`.

Dengan JDK 18 atau lebih baru, dari akar repositori di Bash atau Git Bash:

```sh
cd sort
javac -encoding UTF-8 -d out src/main/java/com/mycompany/sort/*.java
java -cp out com.mycompany.sort.Sort 4 2 3 1
java -cp out com.mycompany.sort.BubbleSort 4 2 3 1
```

Ganti `BubbleSort` dengan nama kelas algoritma lain untuk melihat langkahnya. Hasil akhir contoh di atas adalah `[1, 2, 3, 4]`.

Jika menggunakan Maven, jalankan `mvn clean test` dari folder `sort/`. [Pengujian JUnit](sort/src/test/java/com/mycompany/sort/SortTest.java) mencakup array kosong, elemen tunggal, urutan terbalik, nilai kembar, bilangan negatif, dan batas tipe `int`. Setelah kompilasi, gunakan `java -cp target/classes com.mycompany.sort.Sort`.
