package com.mycompany.sort;

public class MergeSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        if (data.length > 1) {
            // Satu array bantu dipakai ulang oleh semua pemanggilan rekursif.
            int[] buffer = new int[data.length];
            mergeSort(data, buffer, 0, data.length - 1, trace);
        }
    }

    private static void mergeSort(int[] data, int[] buffer, int left, int right, boolean trace) {
        if (left >= right) {
            return;
        }
        int mid = left + (right - left) / 2;
        mergeSort(data, buffer, left, mid, trace);
        mergeSort(data, buffer, mid + 1, right, trace);
        merge(data, buffer, left, mid, right);
        if (trace) {
            Sort.print("Gabung " + left + ".." + right, data);
        }
    }

    private static void merge(int[] data, int[] buffer, int left, int mid, int right) {
        System.arraycopy(data, left, buffer, left, right - left + 1);
        int i = left;
        int j = mid + 1;
        for (int k = left; k <= right; k++) {
            // Jika nilainya sama, ambil dari kiri lebih dahulu agar stabil.
            if (j > right || (i <= mid && buffer[i] <= buffer[j])) {
                data[k] = buffer[i++];
            } else {
                data[k] = buffer[j++];
            }
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
