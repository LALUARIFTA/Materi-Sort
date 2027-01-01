package com.mycompany.sort;

import java.util.Arrays;

/** Contoh pemakaian dari program lain tanpa menampilkan setiap putaran. */
public class BubbleSortExample {
    public static void main(String[] args) {
        int[] data = {3, 60, 35, 2, 45, 320, 5};
        BubbleSort.sort(data);
        System.out.println(Arrays.toString(data));
    }
}
