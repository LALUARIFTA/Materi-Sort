package com.mycompany.sort;

import java.util.TreeMap;

public class CountingSort {
    // Batasi tabel padat agar dua angka berjauhan tidak meminta memori gigabita.
    private static final int MAX_RANGE = 1_000_000;

    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        if (data.length < 2) {
            return;
        }
        int min = data[0];
        int max = data[0];
        for (int value : data) {
            min = Math.min(min, value);
            max = Math.max(max, value);
        }
        long range = (long) max - min + 1;
        if (range > MAX_RANGE) {
            sortSparse(data, trace);
            return;
        }
        int[] counts = new int[(int) range];
        for (int value : data) {
            counts[value - min]++;
        }
        // Ubah frekuensi menjadi posisi pertama setiap kelompok.
        int start = 0;
        for (int i = 0; i < counts.length; i++) {
            int count = counts[i];
            if (trace && count > 0) {
                System.out.println((i + min) + " muncul " + count + " kali");
            }
            counts[i] = start;
            start += count;
        }
        int[] result = new int[data.length];
        for (int value : data) {
            result[counts[value - min]++] = value;
        }
        System.arraycopy(result, 0, data, 0, data.length);
    }

    private static void sortSparse(int[] data, boolean trace) {
        // Untuk rentang lebar, simpan hanya kunci yang muncul, dalam urutan nilai.
        var counts = new TreeMap<Integer, Integer>();
        for (int value : data) {
            counts.merge(value, 1, Integer::sum);
        }
        int i = 0;
        for (var entry : counts.entrySet()) {
            if (trace) {
                System.out.println(entry.getKey() + " muncul " + entry.getValue() + " kali");
            }
            for (int j = 0; j < entry.getValue(); j++) {
                data[i++] = entry.getKey();
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
