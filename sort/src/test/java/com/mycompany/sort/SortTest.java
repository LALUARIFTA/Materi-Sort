package com.mycompany.sort;

import java.util.function.Consumer;
import java.util.stream.Stream;
import org.junit.jupiter.api.Named;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Named.named;

class SortTest {
    static Stream<Named<Consumer<int[]>>> algoritma() {
        return Stream.of(
                named("Bubble Sort", BubbleSort::sort),
                named("Selection Sort", SelectionSort::sort),
                named("Insertion Sort", InsertionSort::sort),
                named("Merge Sort", MergeSort::sort),
                named("Quick Sort", QuickSort::sort),
                named("Heap Sort", HeapSort::sort),
                named("Shell Sort", ShellSort::sort),
                named("Cocktail Sort", CocktailSort::sort),
                named("Comb Sort", CombSort::sort),
                named("Counting Sort", CountingSort::sort),
                named("Radix Sort", RadixSort::sort),
                named("Bucket Sort", BucketSort::sort));
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mengurutkanContohAwal(Consumer<int[]> urutkan) {
        int[] data = {3, 60, 35, 2, 45, 320, 5};
        urutkan.accept(data);
        assertArrayEquals(new int[]{2, 3, 5, 35, 45, 60, 320}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mempertahankanKeduaAngkaEmpat(Consumer<int[]> urutkan) {
        int[] data = {4, 2, 4, 1, 3};
        urutkan.accept(data);
        assertArrayEquals(new int[]{1, 2, 3, 4, 4}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void menerimaArrayKosong(Consumer<int[]> urutkan) {
        int[] data = {};
        urutkan.accept(data);
        assertArrayEquals(new int[]{}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mempertahankanElemenTunggal(Consumer<int[]> urutkan) {
        int[] data = {-7};
        urutkan.accept(data);
        assertArrayEquals(new int[]{-7}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void menukarDuaElemenTerbalik(Consumer<int[]> urutkan) {
        int[] data = {8, -5};
        urutkan.accept(data);
        assertArrayEquals(new int[]{-5, 8}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mempertahankanUrutanNaik(Consumer<int[]> urutkan) {
        int[] data = {-3, 0, 1, 5, 9};
        urutkan.accept(data);
        assertArrayEquals(new int[]{-3, 0, 1, 5, 9}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void membalikUrutanTurun(Consumer<int[]> urutkan) {
        int[] data = {6, 5, 4, 3, 2, 1};
        urutkan.accept(data);
        assertArrayEquals(new int[]{1, 2, 3, 4, 5, 6}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mempertahankanNilaiSeragam(Consumer<int[]> urutkan) {
        int[] data = {7, 7, 7, 7};
        urutkan.accept(data);
        assertArrayEquals(new int[]{7, 7, 7, 7}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mengurutkanBilanganNegatifBerulangDanNol(Consumer<int[]> urutkan) {
        int[] data = {0, -2, 5, -2, 0, -9};
        urutkan.accept(data);
        assertArrayEquals(new int[]{-9, -2, -2, 0, 0, 5}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void mengurutkanDigitBerulangDenganTandaBerbeda(Consumer<int[]> urutkan) {
        int[] data = {31, -12, 24, 13, 31, -31, 0, 12, -12};
        urutkan.accept(data);
        assertArrayEquals(new int[]{-31, -12, -12, 0, 12, 13, 24, 31, 31}, data);
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("algoritma")
    void membandingkanKeduaBatasInt(Consumer<int[]> urutkan) {
        int[] data = {Integer.MAX_VALUE, 0, Integer.MIN_VALUE, -1};
        urutkan.accept(data);
        assertArrayEquals(new int[]{Integer.MIN_VALUE, -1, 0, Integer.MAX_VALUE}, data);
    }
}
