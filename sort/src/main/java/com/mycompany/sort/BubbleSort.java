package com.mycompany.sort;

public class BubbleSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        for (int end = data.length - 1; end > 0; end--) {
            boolean swapped = false;
            for (int j = 0; j < end; j++) {
                if (data[j] > data[j + 1]) {
                    Sort.swap(data, j, j + 1);
                    swapped = true;
                }
            }
            // Nilai terbesar di bagian aktif sudah sampai di indeks end.
            if (trace) {
                Sort.print("Putaran " + (data.length - end), data);
            }
            if (!swapped) {
                break;
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
