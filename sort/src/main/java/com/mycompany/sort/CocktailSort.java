package com.mycompany.sort;

public class CocktailSort {
    public static void sort(int[] data) {
        sort(data, false);
    }

    private static void sort(int[] data, boolean trace) {
        int left = 0;
        int right = data.length - 1;
        while (left < right) {
            boolean swapped = false;
            for (int i = left; i < right; i++) {
                if (data[i] > data[i + 1]) {
                    Sort.swap(data, i, i + 1);
                    swapped = true;
                }
            }
            if (trace) {
                Sort.print("Sapuan ke kanan", data);
            }
            right--;
            if (!swapped || right == left) {
                break;
            }

            swapped = false;
            for (int i = right; i > left; i--) {
                if (data[i - 1] > data[i]) {
                    Sort.swap(data, i - 1, i);
                    swapped = true;
                }
            }
            if (trace) {
                Sort.print("Sapuan ke kiri", data);
            }
            if (!swapped) {
                break;
            }
            left++;
        }
    }

    public static void main(String[] args) {
        Sort.demo(args, data -> sort(data, true));
    }
}
