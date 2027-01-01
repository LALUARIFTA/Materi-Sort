package com.mycompany.sort;

public class QuickSort {
    public static void sort(int[] data) {
        quickSort(data, 0, data.length - 1, false);
    }

    private static void quickSort(int[] data, int left, int right, boolean trace) {
        while (left < right) {
            int pivot = partition(data, left, right);
            if (trace) {
                Sort.print("Pivot " + data[pivot] + " di indeks " + pivot, data);
            }

            // Rekursi hanya pada sisi yang lebih pendek agar tumpukan tetap kecil.
            // Sisi lainnya diproses oleh perulangan berikutnya.
            if (pivot - left <= right - pivot) {
                quickSort(data, left, pivot - 1, trace);
                left = pivot + 1;
            } else {
                quickSort(data, pivot + 1, right, trace);
                right = pivot - 1;
            }
        }
    }

    private static int partition(int[] data, int left, int right) {
        int pivotValue = data[right];
        int boundary = left;
        for (int i = left; i < right; i++) {
            // Semua nilai sebelum boundary di rentang ini lebih kecil dari pivot.
            if (data[i] < pivotValue) {
                if (i != boundary) {
                    Sort.swap(data, i, boundary);
                }
                boundary++;
            }
        }
        if (boundary != right) {
            Sort.swap(data, boundary, right);
        }
        return boundary;
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> quickSort(data, 0, data.length - 1, true));
    }
}
