package com.mycompany.sort;

public class SelectionSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        for (int i = 0; i < data.length - 1; i++) {
            int min = i;
            for (int j = i + 1; j < data.length; j++) {
                if (data[j] < data[min]) {
                    min = j;
                }
            }
            // Tukar sekali saja setelah seluruh bagian yang tersisa diperiksa.
            if (min != i) {
                Sort.swap(data, i, min);
            }
            if (trace) {
                Sort.print("Minimum di indeks " + i, data);
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
