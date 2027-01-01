package com.mycompany.sort;

public class ShellSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        for (int gap = data.length / 2; gap > 0; gap /= 2) {
            // Sisipkan seperti Insertion Sort, tetapi tetangganya berjarak gap.
            for (int i = gap; i < data.length; i++) {
                int key = data[i];
                int j = i;
                while (j >= gap && data[j - gap] > key) {
                    data[j] = data[j - gap];
                    j -= gap;
                }
                data[j] = key;
            }
            if (trace) {
                Sort.print("Jarak " + gap, data);
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
