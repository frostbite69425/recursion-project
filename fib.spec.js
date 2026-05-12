import { describe, test, expect } from "@jest/globals";
import { fib, fibRecursive } from "./fib.js";

describe.skip("fib", () => {
  test("returns [0] for n = 1", () => {
    expect(fib(1)).toEqual([0]);
  });

  test("returns [0, 1] for n = 2", () => {
    expect(fib(2)).toEqual([0, 1]);
  });

  test("returns first 5 fibonacci numbers", () => {
    expect(fib(5)).toEqual([0, 1, 1, 2, 3]);
  });

  test("returns first 8 fibonacci numbers", () => {
    expect(fib(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });

  test("handles n = 0", () => {
    expect(fib(0)).toEqual([]);
  });

  test("handles negative numbers", () => {
    expect(fib(-1)).toBeUndefined;
  });
});

describe("fibRecursive", () => {
  test("returns [0] for n = 1", () => {
    expect(fibRecursive(1)).toEqual([0]);
  });

  test("returns [0, 1] for n = 2", () => {
    expect(fibRecursive(2)).toEqual([0, 1]);
  });

  test("returns first 3 fibonacci numbers", () => {
    expect(fibRecursive(3)).toEqual([0, 1, 1]);
  });

  test("returns first 5 fibonacci numbers", () => {
    expect(fibRecursive(5)).toEqual([0, 1, 1, 2, 3]);
  });

  test("returns first 8 fibonacci numbers", () => {
    expect(fibRecursive(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });

  test("handles n = 0", () => {
    expect(fibRecursive(0)).toEqual([]);
  });

  test("handles negative numbers", () => {
    expect(fibRecursive(-1)).toBe(undefined);
  });
});
