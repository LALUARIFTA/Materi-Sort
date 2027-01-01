package com.mycompany.sort;

public class InsertionSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        for (int i = 1; i < data.length; i++) {
            int key = data[i];
            int j = i - 1;
            // Geser hanya nilai yang lebih besar agar urutan nilai yang sama tetap.
            while (j >= 0 && data[j] > key) {
                data[j + 1] = data[j];
                j--;
            }
            data[j + 1] = key;
            if (trace) {
                Sort.print("Sisipkan " + key, data);
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
