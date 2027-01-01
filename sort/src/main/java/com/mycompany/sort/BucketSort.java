package com.mycompany.sort;

import java.util.ArrayList;
import java.util.List;

public class BucketSort {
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
        List<List<Integer>> buckets = new ArrayList<>(data.length);
        for (int i = 0; i < data.length; i++) {
            buckets.add(new ArrayList<>());
        }
        for (int value : data) {
            int index = (int) (((long) value - min) * data.length / range);
            buckets.get(index).add(value);
        }

        int start = 0;
        for (int i = 0; i < buckets.size(); i++) {
            List<Integer> bucket = buckets.get(i);
            if (bucket.isEmpty()) {
                continue;
            }
            if (trace) {
                System.out.println("B" + (i + 1) + ": " + bucket);
            }
            // Sisipkan langsung di bagian array yang menjadi milik wadah ini.
            int end = start;
            for (int value : bucket) {
                int j = end;
                while (j > start && data[j - 1] > value) {
                    data[j] = data[j - 1];
                    j--;
                }
                data[j] = value;
                end++;
            }
            start = end;
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
