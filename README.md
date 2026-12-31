# Materi Sort — Pengurutan di Java

Bandingkan cara **bubble sort**, **selection sort**, dan **insertion sort** mengurutkan deret bilangan yang sama. Masing-masing kelas memiliki `main` dan array contoh sendiri, sehingga bisa dijalankan tanpa memasang JUnit.

## Menjalankan dari terminal

Gunakan JDK 18 atau lebih baru sesuai [pom.xml](sort/pom.xml). Dari direktori utama repo, jalankan perintah berikut di Bash atau Git Bash:

```sh
cd sort
javac -encoding UTF-8 -d out src/main/java/com/mycompany/sort/*.java
java -cp out com.mycompany.sort.BubbleSort
java -cp out com.mycompany.sort.SelectionSort
java -cp out com.mycompany.sort.InsertionSort
```

Jika menggunakan Maven, jalankan `mvn compile` dari `sort/`, lalu ganti `-cp out` dengan `-cp target/classes` pada perintah `java` di atas. Pilih nama kelas secara eksplisit karena `exec.mainClass` di POM menunjuk `Sort`, sedangkan kelas tersebut tidak tersedia di sumber saat ini.

## Membandingkan hasil

Masukan awal `3 60 35 2 45 320 5` menghasilkan urutan `2 3 5 35 45 60 320`.

| Contoh | Yang diamati |
| --- | --- |
| [BubbleSort](sort/src/main/java/com/mycompany/sort/BubbleSort.java) | Menampilkan array sebelum dan sesudah pengurutan dengan pertukaran elemen bersebelahan. |
| [BubbleSortExample](sort/src/main/java/com/mycompany/sort/BubbleSortExample.java) | Contoh bubble sort yang hanya menampilkan hasil akhir. |
| [SelectionSort](sort/src/main/java/com/mycompany/sort/SelectionSort.java) | Memilih elemen terkecil dari bagian yang belum terurut. |
| [InsertionSort](sort/src/main/java/com/mycompany/sort/InsertionSort.java) | Menggeser nilai yang lebih besar sebelum menyisipkan elemen berikutnya. |

Untuk membandingkan algoritma dengan data lain, ubah array pada `main` tiap contoh, lalu kompilasi ulang. Coba masukkan angka negatif dan nilai berulang.

## Status pengujian

[SortTest.java](sort/src/test/java/com/mycompany/sort/SortTest.java) masih memanggil kelas `Sort` yang tidak ada dan mendeklarasikan beberapa metode siklus hidup JUnit dua kali. Kompilasi sumber utama terpisah dari pengujian: keberhasilan `mvn compile` bukan berarti `mvn test` atau `mvn package` sudah lulus. Gunakan hasil kompilasi baru, bukan berkas lama di `target/`.
