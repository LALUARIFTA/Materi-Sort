package com.mycompany.sort;

import java.util.Arrays;
import java.util.function.Consumer;

/** Jalankan semua algoritma dengan masukan yang sama. */
public class Sort {
    public static void main(String[] args) {
        int[] data = input(args);
        print("Awal", data);
        compare("Bubble Sort", data, BubbleSort::sort);
        compare("Selection Sort", data, SelectionSort::sort);
        compare("Insertion Sort", data, InsertionSort::sort);
        compare("Merge Sort", data, MergeSort::sort);
        compare("Quick Sort", data, QuickSort::sort);
        compare("Heap Sort", data, HeapSort::sort);
        compare("Shell Sort", data, ShellSort::sort);
        compare("Cocktail Sort", data, CocktailSort::sort);
        compare("Comb Sort", data, CombSort::sort);
        compare("Counting Sort", data, CountingSort::sort);
        compare("Radix Sort", data, RadixSort::sort);
        compare("Bucket Sort", data, BucketSort::sort);
    }

    private static void compare(String name, int[] data, Consumer<int[]> algorithm) {
        // Setiap algoritma harus mulai dari data awal, bukan hasil algoritma sebelumnya.
        int[] copy = data.clone();
        algorithm.accept(copy);
        print(name, copy);
    }

    static void demo(String[] args, Consumer<int[]> algorithm) {
        int[] data = input(args);
        print("Awal", data);
        algorithm.accept(data);
        print("Hasil", data);
    }

    private static int[] input(String[] args) {
        if (args.length == 0) {
            return new int[]{3, 60, 35, 2, 45, 320, 5};
        }
        int[] data = new int[args.length];
        for (int i = 0; i < args.length; i++) {
            try {
                data[i] = Integer.parseInt(args[i]);
            } catch (NumberFormatException e) {
                System.err.println("Nilai '" + args[i] + "' bukan bilangan bulat dalam rentang int."
                        + " Pisahkan angka dengan spasi, misalnya: 4 -2 4 1 3");
                System.exit(2);
            }
        }
        return data;
    }

    static void print(String label, int[] data) {
        System.out.println(label + ": " + Arrays.toString(data));
    }

    static void swap(int[] data, int i, int j) {
        int temp = data[i];
        data[i] = data[j];
        data[j] = temp;
    }
}
