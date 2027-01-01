package com.mycompany.sort;

public class HeapSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        // Bangun max-heap mulai dari orang tua terakhir hingga akar.
        for (int root = data.length / 2 - 1; root >= 0; root--) {
            siftDown(data, root, data.length);
        }
        if (trace) {
            Sort.print("Max-heap", data);
        }

        for (int end = data.length - 1; end > 0; end--) {
            Sort.swap(data, 0, end);
            // Indeks end sudah final, jadi ukuran heap kini tinggal end.
            siftDown(data, 0, end);
            if (trace) {
                Sort.print("Maksimum di indeks " + end, data);
            }
        }
    }

    private static void siftDown(int[] data, int root, int size) {
        while (root < size / 2) {
            int child = 2 * root + 1;
            if (child + 1 < size && data[child + 1] > data[child]) {
                child++;
            }
            if (data[root] >= data[child]) {
                return;
            }
            Sort.swap(data, root, child);
            root = child;
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
