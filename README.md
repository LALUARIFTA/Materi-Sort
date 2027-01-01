# SortLab — Belajar algoritma pengurutan

[Buka website SortLab](https://laluarifta.github.io/Materi-Sort/) · [Materi dan perbandingan](https://laluarifta.github.io/Materi-Sort/#materi/bubble) · [Kuis](https://laluarifta.github.io/Materi-Sort/#kuis)

Mengapa Bubble Sort dan Selection Sort bisa menghasilkan deret yang sama dengan jumlah pertukaran berbeda? Jalankan keduanya dengan angka yang sama, lalu bandingkan langkahnya.

## Praktik pertama

1. Pilih **Bubble Sort → Ubah data**, masukkan `4, 2, 3, 1`, lalu tekan **Terapkan data**.
2. Pilih urutan **Menaik**. Tekan **Mulai**, atau maju satu langkah setiap kali untuk melihat angka yang diperiksa dan ditukar. Setelah putaran pertama hasilnya `[2, 3, 1, 4]`.
3. Pilih **Selection Sort**. Simulasi kembali menggunakan data awal. Coba tebak berapa pertukaran yang diperlukan untuk membawa `1` ke depan.
4. Di **Materi**, pelajari alasan di balik perbedaan tersebut dan bandingkan biaya waktu, memori, serta stabilitas. Kerjakan **Kuis** untuk mendapatkan pembahasan setiap jawaban.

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

Contoh Java mengurutkan `int[]` secara menaik. Setiap metode `sort` mengubah array yang diberikan, seperti pada [BubbleSortExample](sort/src/main/java/com/mycompany/sort/BubbleSortExample.java). [Sort](sort/src/main/java/com/mycompany/sort/Sort.java) membandingkan hasil keenam algoritma menggunakan salinan terpisah. Tanpa argumen, data awalnya `3 60 35 2 45 320 5`.

Dengan JDK 18 atau lebih baru, dari akar repositori di Bash atau Git Bash:

```sh
cd sort
javac -encoding UTF-8 -d out src/main/java/com/mycompany/sort/*.java
java -cp out com.mycompany.sort.Sort 4 2 3 1
java -cp out com.mycompany.sort.BubbleSort 4 2 3 1
```

Ganti `BubbleSort` dengan nama kelas algoritma lain untuk melihat langkahnya. Hasil akhir contoh di atas adalah `[1, 2, 3, 4]`.

Jika menggunakan Maven, jalankan `mvn clean test` dari folder `sort/`. [Pengujian JUnit](sort/src/test/java/com/mycompany/sort/SortTest.java) mencakup array kosong, elemen tunggal, urutan terbalik, nilai kembar, bilangan negatif, dan batas tipe `int`. Setelah kompilasi, gunakan `java -cp target/classes com.mycompany.sort.Sort`.
