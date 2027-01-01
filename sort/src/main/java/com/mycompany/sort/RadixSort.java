package com.mycompany.sort;

import java.util.Arrays;

public class RadixSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        if (data.length < 2) {
            return;
        }
        long min = 0;
        long max = data[0];
        for (int value : data) {
            min = Math.min(min, value);
            max = Math.max(max, value);
        }
        // Hanya kunci pembacaan digit yang digeser. Nilai asli tetap disimpan.
        int[] result = new int[data.length];
        int[] counts = new int[10];
        for (long factor = 1; factor == 1 || factor <= max - min; factor *= 10) {
            Arrays.fill(counts, 0);
            for (int value : data) {
                int digit = (int) ((value - min) / factor % 10);
                counts[digit]++;
            }
            for (int i = 1; i < counts.length; i++) {
                counts[i] += counts[i - 1];
            }
            // Isi dari belakang agar dua angka dengan digit sama tidak terbalik.
            for (int i = data.length - 1; i >= 0; i--) {
                int digit = (int) ((data[i] - min) / factor % 10);
                result[--counts[digit]] = data[i];
            }
            System.arraycopy(result, 0, data, 0, data.length);
            if (trace) {
                Sort.print("Nilai tempat " + factor, data);
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
