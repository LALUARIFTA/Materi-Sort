package com.mycompany.sort;

public class CombSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        int gap = data.length;
        boolean swapped;
        do {
            // Membagi dengan 1,3 tanpa pembulatan pecahan atau luapan int.
            gap = Math.max(1, (int) (gap * 10L / 13));
            swapped = false;
            for (int i = 0; i < data.length - gap; i++) {
                if (data[i] > data[i + gap]) {
                    Sort.swap(data, i, i + gap);
                    swapped = true;
                }
            }
            if (trace) {
                Sort.print("Jarak " + gap, data);
            }
        } while (gap > 1 || swapped);
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
