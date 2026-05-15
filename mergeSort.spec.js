import { describe, test, expect } from "@jest/globals";
import mergeSort from "./mergeSort.js";

describe("Merge Sort", () => {
  test("Merge Sort of an empty array returns the same array.", () =>
    expect(mergeSort([])).toEqual([]));

  test("Merge Sort of an array with only one element returns the same array.", () =>
    expect(mergeSort([1])).toEqual([1]));

  test("Merge Sort of an array with two elements returns the sorted array.", () =>
    expect(mergeSort([2, 1])).toEqual([1, 2]));

  test("Merge Sort of an array with three elements returns the sorted array.", () =>
    expect(mergeSort([2, 3, 1])).toEqual([1, 2, 3]));

  test("Merge Sort of an array with three sorted elements returns the same array.", () =>
    expect(mergeSort([1, 2, 3])).toEqual([1, 2, 3]));

  test("Merge Sort of an array with four elements returns the sorted array.", () =>
    expect(mergeSort([2, 3, 1, 4])).toEqual([1, 2, 3, 4]));

  test("Merge Sort of a sorted array returns the same array.", () =>
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]));

  test("Merge Sort of an unsorted array returns the sorted array.", () =>
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
      0, 1, 1, 2, 3, 5, 8, 13,
    ]));

  test("Merge Sort can sort an array with odd number of elements.", () =>
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1, 4])).toEqual([
      0, 1, 1, 2, 3, 4, 5, 8, 13,
    ]));

  test("Merge Sort can sort larger numbers.", () =>
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]));
});
